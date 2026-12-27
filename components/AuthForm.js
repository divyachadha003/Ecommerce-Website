"use client";

// Login, Sign Up, Forgot Password: sab isi ek card mein
import { useEffect, useState } from "react";
import { checkUsername, checkEmail, checkPassword, passwordRules } from "../lib/validate";

const titles = {
  login: ["Welcome Back", "Login to your account"],
  signup: ["Create Account", "It takes only a few seconds"],
  forgot: ["Forgot Password?", "Enter your registered email"],
  reset: ["New Password", "Enter the code from your email and a new password"],
};

const empty = { identifier: "", username: "", email: "", code: "", password: "", confirm: "" };

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null); // { text, ok }
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [user, setUser] = useState(null); // already logged in ho to

  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setUser(d.user || null)).catch(() => {});
  }, []);

  function go(next) {
    setMode(next);
    setErrors({});
    setMessage(null);
    setShow(false);
    setForm((f) => ({ ...empty, email: f.email }));
  }

  function change(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function validate() {
    const found = {};
    if (mode === "login") {
      if (!form.identifier.trim()) found.identifier = "Please enter your email or username";
      if (!form.password) found.password = "Please enter your password";
    }
    if (mode === "signup") found.username = checkUsername(form.username.trim());
    if (mode === "signup" || mode === "forgot") found.email = checkEmail(form.email.trim());
    if (mode === "reset" && !/^\d{6}$/.test(form.code.trim())) found.code = "Please enter the 6-digit code";
    if (mode === "signup" || mode === "reset") {
      found.password = checkPassword(form.password);
      if (form.confirm !== form.password) found.confirm = "Both passwords do not match";
    }
    setErrors(found);
    return !Object.values(found).some(Boolean);
  }

  async function call(action, body) {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/auth/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setMessage({ text: data.message, ok: res.ok });
      return res.ok ? data : null;
    } catch {
      setMessage({ text: "Please check your internet and try again", ok: false });
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    const data = await call(mode, form);
    if (!data) return;

    if (mode === "login" || mode === "signup") window.location.assign("/"); // home page
    if (mode === "forgot") {
      setMode("reset");
      setMessage({ text: data.message, ok: true });
    }
    if (mode === "reset") {
      go("login");
      setMessage({ text: data.message, ok: true });
    }
  }

  async function logout() {
    if (await call("logout", {})) {
      setUser(null);
      go("login");
    }
  }

  function field(name, label, type = "text", extra = {}) {
    const isPassword = type === "password";
    return (
      <div className="ax-field">
        <label htmlFor={name}>{label}</label>
        <div className={`ax-box ${errors[name] ? "bad" : ""}`}>
          <input id={name} name={name} type={isPassword && show ? "text" : type} value={form[name]} onChange={change} {...extra} />
          {isPassword && (
            <button type="button" className="ax-eye" onClick={() => setShow(!show)}>
              {show ? "Hide" : "Show"}
            </button>
          )}
        </div>
        {errors[name] && <small className="ax-error">{errors[name]}</small>}
      </div>
    );
  }

  if (user) {
    return (
      <div className="ax-card ax-center">
        <div className="ax-avatar">{user.username[0].toUpperCase()}</div>
        <h1>Hello, {user.username}</h1>
        <p className="ax-sub">You are logged in</p>
        <a href="/" className="ax-submit">Continue Shopping</a>
        <a href="/orders" className="ax-link">My Orders</a>
        {user.isAdmin && <a href="/admin" className="ax-link">Admin Panel</a>}
        <button type="button" className="ax-link" onClick={logout} disabled={busy}>Logout</button>
      </div>
    );
  }

  const [title, sub] = titles[mode];

  return (
    <div className="ax-card">
      {(mode === "login" || mode === "signup") && (
        <div className="ax-tabs">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => go("login")}>Login</button>
          <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => go("signup")}>Sign Up</button>
        </div>
      )}

      <h1>{title}</h1>
      <p className="ax-sub">{sub}</p>

      <form onSubmit={submit} noValidate>
        {mode === "login" && field("identifier", "Email or Username", "text", { autoComplete: "username" })}
        {mode === "signup" && field("username", "Username", "text", { autoComplete: "username", maxLength: 20 })}
        {(mode === "signup" || mode === "forgot") && field("email", "Email", "email", { autoComplete: "email" })}
        {mode === "reset" && field("code", "Verification Code", "text", { inputMode: "numeric", maxLength: 6, autoComplete: "one-time-code" })}
        {mode !== "forgot" &&
          field("password", mode === "reset" ? "New Password" : "Password", "password", {
            autoComplete: mode === "login" ? "current-password" : "new-password",
          })}
        {(mode === "signup" || mode === "reset") && (
          <>
            {field("confirm", "Confirm Password", "password", { autoComplete: "new-password" })}
            <ul className="ax-rules">
              {passwordRules.map((r) => (
                <li key={r.label} className={r.test(form.password) ? "ok" : ""}>{r.label}</li>
              ))}
            </ul>
          </>
        )}

        {mode === "login" && (
          <button type="button" className="ax-link ax-right" onClick={() => go("forgot")}>Forgot Password?</button>
        )}

        {message && <p className={`ax-message ${message.ok ? "ok" : "bad"}`} role="alert">{message.text}</p>}

        <button type="submit" className="ax-submit" disabled={busy}>
          {busy ? "Please wait..." : { login: "Login", signup: "Sign Up", forgot: "Send Code", reset: "Change Password" }[mode]}
        </button>
      </form>

      {(mode === "forgot" || mode === "reset") && (
        <div className="ax-center">
          {mode === "reset" && (
            <button type="button" className="ax-link" onClick={() => go("forgot")}>Send code again</button>
          )}
          <button type="button" className="ax-link" onClick={() => go("login")}>Back to Login</button>
        </div>
      )}
    </div>
  );
}
