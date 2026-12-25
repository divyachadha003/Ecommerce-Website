// Gmail se mail bhejna (Nodemailer). Sirf server par chalti hai.
import nodemailer from "nodemailer";

function send(to, subject, html) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
    connectionTimeout: 5000,
    socketTimeout: 8000,
  });
  return transporter.sendMail({ from: `"Chimanlal Bartan Store" <${process.env.GMAIL_USER}>`, to, subject, html });
}

function layout(title, body) {
  return `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;border:1px solid #e8e0d3">
    <div style="background:#1f1b16;color:#b08d57;padding:22px;text-align:center;font-size:22px">Chimanlal Bartan Store</div>
    <div style="padding:26px;color:#2b2620;line-height:1.6"><h2 style="margin-top:0">${title}</h2>${body}</div>
  </div>`;
}

export function sendWelcomeMail(user) {
  return send(user.email, "Welcome to Chimanlal Bartan Store",
    layout(`Namaste ${user.username}!`, "<p>Aap successfully login ho gaye hain. Humari dukaan mein aapka swagat hai.</p><p>Agar ye login aapne nahi kiya, to turant password badal dijiye.</p>"));
}

export function sendCodeMail(user, code) {
  return send(user.email, "Password reset code",
    layout("Password reset", `<p>Aapka verification code:</p><p style="font-size:32px;letter-spacing:8px;font-weight:bold">${code}</p><p>Ye code 10 minute tak chalega. Kisi ko mat bataiye. Agar aapne request nahi ki, to is mail ko chhod dijiye.</p>`));
}