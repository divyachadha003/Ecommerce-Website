"use client";

/* =====================================================================
   AuthForm.js  --  Login aur Sign Up, ek hi dabbe (UI) mein
   Upar ke do tab se Login / Sign Up badalta hai.
   Abhi sirf design hai. Asli login agle step mein Supabase se judega.
   ===================================================================== */

import { useState } from "react";

export default function AuthForm() {
  const [mode, setMode] = useState("login"); // "login" ya "signup"
  const [message, setMessage] = useState("");

  const isSignup = mode === "signup";

  function switchMode(newMode) {
    setMode(newMode);
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    // TODO (agla step): yahan Supabase ka login/signup code aayega
    setMessage("Design taiyaar hai. Asli login agle step mein judega.");
  }

  return (
    <div className="auth-card">
      {/* ---------- 1. DO TAB: LOGIN | SIGN UP ---------- */}
      <div className="auth-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={!isSignup}
          className={!isSignup ? "active" : ""}
          onClick={() => switchMode("login")}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isSignup}
          className={isSignup ? "active" : ""}
          onClick={() => switchMode("signup")}
        >
          Sign Up
        </button>
      </div>

      <h1 className="auth-title">{isSignup ? "Naya Account Banayein" : "Wapas Swagat Hai"}</h1>
      <p className="auth-sub">
        {isSignup ? "Kuch hi second mein account taiyaar" : "Apne account mein login karein"}
      </p>

      {/* ---------- 2. FORM ---------- */}
      <form onSubmit={handleSubmit} className="auth-form">
        {isSignup && (
          <label>
            Poora Naam
            <input type="text" name="name" placeholder="Aapka naam" required />
          </label>
        )}

        <label>
          Email
          <input type="email" name="email" placeholder="aap@example.com" required />
        </label>

        {isSignup && (
          <label>
            Mobile Number
            <input type="tel" name="phone" placeholder="10 digit number" pattern="[0-9]{10}" required />
          </label>
        )}

        <label>
          Password
          <input type="password" name="password" placeholder="Password" minLength={6} required />
        </label>

        {isSignup && (
          <label>
            Password Dobara Likhein
            <input type="password" name="confirm" placeholder="Wahi password dobara" minLength={6} required />
          </label>
        )}

        {!isSignup && <a className="auth-forgot" href="#">Password bhool gaye?</a>}

        <button type="submit" className="btn btn-solid">
          {isSignup ? "Account Banayein" : "Login Karein"}
        </button>

        {message && <p className="auth-message">{message}</p>}
      </form>

      {/* ---------- 3. NEECHE KA SWITCH LINK ---------- */}
      <p className="auth-switch">
        {isSignup ? "Pehle se account hai?" : "Naye hain?"}{" "}
        <button type="button" onClick={() => switchMode(isSignup ? "login" : "signup")}>
          {isSignup ? "Login karein" : "Sign Up karein"}
        </button>
      </p>
    </div>
  );
}
