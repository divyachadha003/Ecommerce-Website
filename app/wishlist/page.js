"use client";

/* =====================================================================
   wishlist/page.js  --  Pasandida products ka page  (address: /wishlist)
   ===================================================================== */

import Link from "next/link";
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import { useShop } from "../../components/ShopProvider";

export default function WishlistPage() {
  const { wishlist, ready } = useShop();
  const items = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title" style={{ textAlign: "center" }}>Meri Wishlist</h1>

        {!ready ? null : items.length === 0 ? (
          <div className="empty-state">
            <p>Aapki wishlist abhi khali hai. Jo bartan pasand aayein, unke ♡ par dabayein.</p>
            <Link href="/products" className="btn btn-solid">Shopping Shuru Karein</Link>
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