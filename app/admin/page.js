/* =====================================================================
   admin/page.js  --  Admin Panel  (address: /admin)
   Sirf admin dekh sakta hai. Baaki logon ko "Access denied" dikhta hai.
   Asli kaam components/AdminPanel.js mein hai.
   ===================================================================== */

import Link from "next/link";
import { redirect } from "next/navigation";
import AdminPanel from "../../components/AdminPanel";
import { currentUser } from "../../lib/auth";
import { adminUser } from "../../lib/admin";

export const metadata = { title: "Admin Panel" };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await currentUser();
  if (!user) redirect("/login");

  const admin = await adminUser();
  if (!admin) {
    return (
      <section className="section">
        <div className="container empty-state">
          <h1 className="section-title">Access Denied</h1>
          <p>This page is only for the shop owner.</p>
          <Link href="/" className="btn btn-solid">Back to Home</Link>
        </div>
      </section>
    );
  }

  return <AdminPanel adminName={admin.username} />;
}
