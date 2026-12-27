// Validation ke rules. Form (browser) aur server dono yahi use karte hain.
export function checkUsername(v) {
  if (!v) return "Please enter a username";
  if (v.length < 3 || v.length > 20) return "Username must be 3 to 20 characters";
  if (!/^[a-z]/i.test(v)) return "Username must start with a letter (a-z)";
  if (!/^[a-z0-9._]+$/i.test(v)) return "Only a-z, 0-9, dot (.) and underscore (_) are allowed";
  if (/[._]{2}/.test(v) || /[._]$/.test(v)) return "Dot or underscore cannot repeat or come at the end";
  return "";
}

export function checkEmail(v) {
  if (!v) return "Please enter your email";
  if (v.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Please enter a valid email";
  return "";
}

export const passwordRules = [
  { label: "8+ characters", test: (v) => v.length >= 8 },
  { label: "1 capital letter (A-Z)", test: (v) => /[A-Z]/.test(v) },
  { label: "1 small letter (a-z)", test: (v) => /[a-z]/.test(v) },
  { label: "1 number (0-9)", test: (v) => /\d/.test(v) },
  { label: "1 symbol (@ # $ ! ...)", test: (v) => /[^A-Za-z0-9\s]/.test(v) },
];

export function checkPassword(v) {
  if (!v) return "Please enter a password";
  if (/\s/.test(v)) return "Password cannot contain spaces";
  if (new TextEncoder().encode(v).length > 72) return "Password is too long";
  if (passwordRules.some((r) => !r.test(v))) return "Please follow all the password rules";
  return "";
}
