/* =====================================================================
   login/page.js  --  Login aur Sign Up ka page  (address: /login)
   Asli form components/AuthForm.js mein hai.
   ===================================================================== */

import AuthForm from "../../components/AuthForm";

export const metadata = { title: "Login / Sign Up" };

export default function LoginPage() {
  return (
    <section className="section auth-section">
      <div className="container">
        <AuthForm />
      </div>
    </section>
  );
}
