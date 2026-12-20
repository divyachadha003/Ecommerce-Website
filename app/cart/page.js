/* =====================================================================
   cart/page.js  --  Cart ka page  (address: /cart)
   Abhi khali dikhta hai. Agle step mein Add to Cart aur payment judenge.
   ===================================================================== */

import Link from "next/link";

export const metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <section className="section">
      <div className="container empty-state">
        <h1 className="section-title">Mera Cart</h1>
        <p>Aapka cart abhi khali hai.</p>
        <Link href="/" className="btn btn-solid">Shopping Shuru Karein</Link>
      </div>
    </section>
  );
}
