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
    layout(`Hello ${user.username}!`, "<p>You have logged in successfully. Welcome to our store.</p><p>If this was not you, please change your password immediately.</p>"));
}

export function sendCodeMail(user, code) {
  return send(user.email, "Password reset code",
    layout("Password reset", `<p>Your verification code:</p><p style="font-size:32px;letter-spacing:8px;font-weight:bold">${code}</p><p>This code is valid for 10 minutes. Do not share it with anyone. If you did not request it, please ignore this email.</p>`));
}

// Order hone par: customer ko confirmation aur dukaan ke malik ko alert
export async function sendOrderMails(order) {
  const rows = order.items
    .map((i) => `<tr><td style="padding:4px 0">${esc(i.name)} x ${i.qty}</td><td style="text-align:right">&#8377;${(i.price * i.qty).toLocaleString("en-IN")}</td></tr>`)
    .join("");
  const table = `<table style="width:100%;border-collapse:collapse">${rows}<tr><td style="border-top:1px solid #e8e0d3;padding-top:8px"><b>Total</b></td><td style="border-top:1px solid #e8e0d3;padding-top:8px;text-align:right"><b>&#8377;${order.total.toLocaleString("en-IN")}</b></td></tr></table>`;
  const details = `<p style="margin-top:16px">Name: ${esc(order.name)}<br>Phone: ${esc(order.phone)}<br>Address: ${esc(order.address)}<br>Payment: Cash on Delivery</p>`;

  const jobs = [];
  if (order.email)
    jobs.push(send(order.email, `Order #${order.id} received - Chimanlal Bartan Store`,
      layout(`Thank you for your order!`, `<p>Your order <b>#${order.id}</b> has been placed. We will contact you soon to confirm it.</p>${table}${details}`)));
  if (process.env.GMAIL_USER)
    jobs.push(send(process.env.GMAIL_USER, `New order #${order.id}`,
      layout(`New order #${order.id}`, `${table}${details}`)));
  await Promise.allSettled(jobs);
}

// Mail mein user ka likha text safe dikhane ke liye
function esc(v) {
  return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
