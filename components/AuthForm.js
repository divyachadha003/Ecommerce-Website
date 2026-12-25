"use client";

// Login, Sign Up, Forgot Password: sab isi ek card mein
import { useEffect, useState } from "react";
import { checkUsername, checkEmail, checkPassword, passwordRules } from "../lib/validate";

const titles = {
  login: ["Welcome Back", "Apne account mein login karein"],
  signup: ["Account Banayein", "Kuch hi second lagenge"],
  forgot: ["Password Bhool Gaye?", "Apna registered email likhiye"],
  reset: ["Naya Password", "Email par aaya code aur naya password likhiye"],
};

const empty = { identifier: "", username: "", email: "", code: "", password: "", confirm: "" };

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null); // { text, ok }
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [user, setUser] = useState(null); // pehle se login hai to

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
      if (!form.identifier.trim()) found.identifier = "Email ya username likhiye";
      if (!form.password) found.password = "Password likhiye";
    }
    if (mode === "signup") found.username = checkUsername(form.username.trim());
    if (mode === "signup" || mode === "forgot") found.email = checkEmail(form.email.trim());
    if (mode === "reset" && !/^\d{6}$/.test(form.code.trim())) found.code = "6 number ka code likhiye";
    if (mode === "signup" || mode === "reset") {
      found.password = checkPassword(form.password);
      if (form.confirm !== form.password) found.confirm = "Dono password same nahi hain";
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
      setMessage({ text: "Internet check kijiye aur dobara try kijiye", ok: false });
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
        <h1>Namaste, {user.username}</h1>
        <p className="ax-sub">Aap login hain</p>
        <a href="/" className="ax-submit">Shopping Karein</a>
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
        {mode === "login" && field("identifier", "Email ya Username", "text", { autoComplete: "username" })}
        {mode === "signup" && field("username", "Username", "text", { autoComplete: "username", maxLength: 20 })}
        {(mode === "signup" || mode === "forgot") && field("email", "Email", "email", { autoComplete: "email" })}
        {mode === "reset" && field("code", "Verification Code", "text", { inputMode: "numeric", maxLength: 6, autoComplete: "one-time-code" })}
        {mode !== "forgot" &&
          field("password", mode === "reset" ? "Naya Password" : "Password", "password", {
            autoComplete: mode === "login" ? "current-password" : "new-password",
          })}
        {(mode === "signup" || mode === "reset") && (
          <>
            {field("confirm", "Password Dobara", "password", { autoComplete: "new-password" })}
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
          {busy ? "Ruk jaiye..." : { login: "Login", signup: "Sign Up", forgot: "Code Bhejein", reset: "Password Badlein" }[mode]}
        </button>
      </form>

      {(mode === "forgot" || mode === "reset") && (
        <div className="ax-center">
          {mode === "reset" && (
            <button type="button" className="ax-link" onClick={() => go("forgot")}>Code dobara bhejein</button>
          )}
          <button type="button" className="ax-link" onClick={() => go("login")}>Login par wapas</button>
        </div>
      )}
    </div>
  );
}