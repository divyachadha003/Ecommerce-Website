// Validation ke rules. Form (browser) aur server dono yahi use karte hain.
export function checkUsername(v) {
  if (!v) return "Username likhiye";
  if (v.length < 3 || v.length > 20) return "Username 3 se 20 characters ka ho";
  if (!/^[a-z]/i.test(v)) return "Username akshar (a-z) se shuru ho";
  if (!/^[a-z0-9._]+$/i.test(v)) return "Sirf a-z, 0-9, dot (.) aur underscore (_) chalega";
  if (/[._]{2}/.test(v) || /[._]$/.test(v)) return "Dot ya underscore lagatar ya aakhir mein nahi";
  return "";
}

export function checkEmail(v) {
  if (!v) return "Email likhiye";
  if (v.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Sahi email likhiye";
  return "";
}

export const passwordRules = [
  { label: "8+ characters", test: (v) => v.length >= 8 },
  { label: "1 bada akshar (A-Z)", test: (v) => /[A-Z]/.test(v) },
  { label: "1 chhota akshar (a-z)", test: (v) => /[a-z]/.test(v) },
  { label: "1 number (0-9)", test: (v) => /\d/.test(v) },
  { label: "1 symbol (@ # $ ! ...)", test: (v) => /[^A-Za-z0-9\s]/.test(v) },
];

export function checkPassword(v) {
  if (!v) return "Password likhiye";
  if (/\s/.test(v)) return "Password mein space nahi chalega";
  if (new TextEncoder().encode(v).length > 72) return "Password bahut lamba hai";
  if (passwordRules.some((r) => !r.test(v))) return "Password ke saare rules poore kijiye";
  return "";
}