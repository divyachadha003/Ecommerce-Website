// Saari auth APIs: /api/auth/signup, login, forgot, reset, logout, me
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { randomInt } from "crypto";
import { db, check } from "../../../../lib/db";
import { startSession, endSession, currentUser, hashCode } from "../../../../lib/auth";
import { sendWelcomeMail, sendCodeMail } from "../../../../lib/mail";
import { checkUsername, checkEmail, checkPassword } from "../../../../lib/validate";

const reply = (message, status = 200, extra = {}) => NextResponse.json({ message, ...extra }, { status });
const text = (v) => (typeof v === "string" ? v : "");
const SENT = "If this email is registered, a code has been sent. Please check your Inbox and Spam folder.";

// Mail fail ho to bhi login nahi rukna chahiye
async function welcome(user) {
  try {
    await sendWelcomeMail(user);
  } catch (error) {
    console.error("Welcome mail fail:", error.message);
  }
}

async function signup(body) {
  const username = text(body.username).trim().toLowerCase();
  const email = text(body.email).trim().toLowerCase();
  const password = text(body.password);
  const problem = checkUsername(username) || checkEmail(email) || checkPassword(password);
  if (problem) return reply(problem, 400);

  const password_hash = await bcrypt.hash(password, 12);
  const { data: user, error } = await db().from("users")
    .insert({ username, email, password_hash }).select("id, username, email").single();
  if (error?.code === "23505") return reply("This username or email is already registered", 409);
  if (error) throw error;

  await startSession(user);
  await welcome(user);
  return reply("Account created");
}

async function login(body) {
  const id = text(body.identifier).trim().toLowerCase();
  const password = text(body.password);
  const column = id.includes("@") ? "email" : "username";
  const wrong = () => reply("Email/username or password is incorrect", 401);
  if (!id || !password) return reply("Please fill in both boxes", 400);

  const user = check(await db().from("users").select("*").eq(column, id).maybeSingle());
  if (!user) return wrong();
  if (user.locked_until && new Date(user.locked_until) > new Date())
    return reply("Too many wrong attempts. Please try again after 15 minutes.", 429);

  // 5 galat password par account 15 minute ke liye lock
  const tries = user.failed_count + 1;
  const claimed = check(await db().from("users")
    .update({
      failed_count: tries >= 5 ? 0 : tries,
      locked_until: tries >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null,
    })
    .eq("id", user.id).eq("failed_count", user.failed_count).select("id"));
  if (!claimed.length) return reply("Please try again", 429);

  if (!(await bcrypt.compare(password, user.password_hash))) return wrong();

  check(await db().from("users").update({ failed_count: 0, locked_until: null }).eq("id", user.id));
  await startSession(user);
  await welcome(user);
  return reply("Logged in");
}

async function forgot(body) {
  const email = text(body.email).trim().toLowerCase();
  if (checkEmail(email)) return reply(checkEmail(email), 400);

  const user = check(await db().from("users").select("id, email").eq("email", email).maybeSingle());
  if (!user) return reply(SENT);

  const old = check(await db().from("reset_codes").select("*").eq("user_id", user.id).maybeSingle());
  const now = Date.now();
  const sameHour = old && now - new Date(old.window_start).getTime() < 60 * 60 * 1000;
  // 1 minute mein 1 code, aur 1 ghante mein zyada se zyada 5
  if (old && (now - new Date(old.sent_at).getTime() < 60 * 1000 || (sameHour && old.sent_count >= 5)))
    return reply(SENT);

  const code = String(randomInt(100000, 1000000));
  check(await db().from("reset_codes").upsert({
    user_id: user.id,
    code_hash: hashCode(code),
    expires_at: new Date(now + 10 * 60 * 1000).toISOString(),
    attempts: 0,
    sent_at: new Date(now).toISOString(),
    window_start: sameHour ? old.window_start : new Date(now).toISOString(),
    sent_count: sameHour ? old.sent_count + 1 : 1,
  }));

  try {
    await sendCodeMail(user, code);
  } catch (error) {
    console.error("Code mail fail:", error.message);
    return reply("Could not send the email. Please try again later.", 500);
  }
  return reply(SENT);
}

async function reset(body) {
  const email = text(body.email).trim().toLowerCase();
  const code = text(body.code).trim();
  const password = text(body.password);
  const bad = () => reply("The code is wrong or has expired", 400);
  if (checkPassword(password)) return reply(checkPassword(password), 400);
  if (!/^\d{6}$/.test(code)) return reply("Please enter the 6-digit code", 400);

  const user = check(await db().from("users").select("id").eq("email", email).maybeSingle());
  if (!user) return bad();
  const row = check(await db().from("reset_codes").select("*").eq("user_id", user.id).maybeSingle());
  if (!row || new Date(row.expires_at) < new Date() || row.attempts >= 5) return bad();

  // Har koshish gino, taaki code guess na kiya ja sake
  const claimed = check(await db().from("reset_codes").update({ attempts: row.attempts + 1 })
    .eq("user_id", user.id).eq("attempts", row.attempts).select("user_id"));
  if (!claimed.length || hashCode(code) !== row.code_hash) return bad();

  const password_hash = await bcrypt.hash(password, 12);
  check(await db().from("users").update({ password_hash, failed_count: 0, locked_until: null }).eq("id", user.id));
  check(await db().from("reset_codes").update({ expires_at: new Date(0).toISOString() }).eq("user_id", user.id));
  check(await db().from("sessions").delete().eq("user_id", user.id)); // sab devices se logout
  return reply("Password changed. Please login now.");
}

async function logout() {
  await endSession();
  return reply("Logged out");
}

const actions = { signup, login, forgot, reset, logout };

export async function POST(request, { params }) {
  const { action } = await params;
  if (!Object.hasOwn(actions, action)) return reply("Not found", 404);
  try {
    const body = await request.json().catch(() => ({}));
    return await actions[action](body || {});
  } catch (error) {
    console.error(`auth/${action}:`, error.message);
    return reply("Something went wrong on the server. Please try again later.", 500);
  }
}

export async function GET(request, { params }) {
  const { action } = await params;
  if (action !== "me") return reply("Not found", 404);
  try {
    const user = await currentUser();
    if (!user) return reply("ok", 200, { user: null });
    // Admin hai ya nahi (taaki "Admin Panel" ka link dikhe)
    const row = check(await db().from("users").select("is_admin").eq("id", user.id).maybeSingle());
    return reply("ok", 200, { user: { ...user, isAdmin: row?.is_admin === true } });
  } catch (error) {
    console.error("auth/me:", error.message);
    return reply("Server error", 500, { user: null });
  }
}
