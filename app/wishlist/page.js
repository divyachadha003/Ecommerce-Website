/* =====================================================================
   wishlist/page.js  --  Pasandida products ka page  (address: /wishlist)
   Abhi khali dikhta hai. Agle step mein asli products judenge.
   ===================================================================== */

import Link from "next/link";

export const metadata = { title: "Wishlist" };

export default function WishlistPage() {
  return (
    <section className="section">
      <div className="container empty-state">
        <h1 className="section-title">Meri Wishlist</h1>
        <p>Aapki wishlist abhi khali hai. Jo bartan pasand aayein, unhe yahan jodein.</p>
        <Link href="/" className="btn btn-solid">Shopping Shuru Karein</Link>
      </div>
    </section>
  );
}
