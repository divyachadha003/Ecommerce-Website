// JWT tokens aur cookies. Sirf server par chalti hai.
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { createHmac, randomUUID } from "crypto";
import { db, check } from "./db";

const ACCESS_SECONDS = 15 * 60; // session token: 15 minute
const REFRESH_SECONDS = 7 * 24 * 60 * 60; // refresh token: 7 din

function secret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET kam se kam 32 characters ka rakhiye");
  return new TextEncoder().encode(s);
}

// Verification code ko database mein seedha nahi, hash karke rakhte hain
export function hashCode(code) {
  return createHmac("sha256", secret()).update(code).digest("hex");
}

function sign(payload, seconds) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + seconds)
    .sign(secret());
}

async function read(token, type) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    return payload.type === type ? payload : null;
  } catch {
    return null;
  }
}

// httpOnly cookie ko browser ka JavaScript padh nahi sakta
function options(maxAge) {
  return { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge };
}

async function setAccess(jar, user) {
  const token = await sign({ type: "access", sub: user.id, username: user.username }, ACCESS_SECONDS);
  jar.set("access_token", token, options(ACCESS_SECONDS));
}

export async function startSession(user) {
  const sid = randomUUID();
  const expires_at = new Date(Date.now() + REFRESH_SECONDS * 1000).toISOString();
  check(await db().from("sessions").insert({ id: sid, user_id: user.id, expires_at }));

  const jar = await cookies();
  await setAccess(jar, user);
  jar.set("refresh_token", await sign({ type: "refresh", sub: user.id, sid }, REFRESH_SECONDS), options(REFRESH_SECONDS));
}

// Abhi kaun login hai. Session token khatam ho to refresh token se naya banata hai.
export async function currentUser() {
  const jar = await cookies();
  const access = await read(jar.get("access_token")?.value, "access");
  const refresh = await read(jar.get("refresh_token")?.value, "refresh");
  if (!refresh) return null;

  const session = check(await db().from("sessions").select("id").eq("id", refresh.sid).maybeSingle());
  if (!session) return null; // logout ya password reset ho chuka hai
  if (access) return { id: access.sub, username: access.username };

  const user = check(await db().from("users").select("id, username").eq("id", refresh.sub).maybeSingle());
  if (user) await setAccess(jar, user);
  return user;
}

export async function endSession() {
  const jar = await cookies();
  const refresh = await read(jar.get("refresh_token")?.value, "refresh");
  if (refresh) check(await db().from("sessions").delete().eq("id", refresh.sid));
  jar.delete("access_token");
  jar.delete("refresh_token");
}