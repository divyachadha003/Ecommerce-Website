"use client";

/* =====================================================================
   wishlist/page.js  --  Pasandida products ka page  (address: /wishlist)
   ===================================================================== */

import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { useShop } from "../../components/ShopProvider";

export default function WishlistPage() {
  const { wishlist, ready, getProduct } = useShop();
  const items = wishlist.map((id) => getProduct(id)).filter(Boolean);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title" style={{ textAlign: "center" }}>My Wishlist</h1>

        {!ready ? null : items.length === 0 ? (
          <div className="empty-state">
            <p>Your wishlist is empty. Tap the ♡ on any utensil you like.</p>
            <Link href="/products" className="btn btn-solid">Start Shopping</Link>
          </div>
        ) : (
          <div className="product-grid" style={{ marginTop: 28 }}>
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </section>
  );
}
