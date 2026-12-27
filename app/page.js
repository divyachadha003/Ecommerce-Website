/* =====================================================================
   page.js (HOME PAGE)  --  Website ka pehla page
   Upar se neeche ka kram:
     1. Video
     2. New In products
     3. Best Seller products
     4. Right se left chalta banner
     5. 3 Founders
   Products ab database se aate hain (Admin Panel se jodein).
   (Navbar aur Footer layout.js se apne aap aate hain)
   ===================================================================== */

import HeroVideo from "../components/HeroVideo";
import ProductCard from "../components/ProductCard";
import Marquee from "../components/Marquee";
import Founders from "../components/Founders";
import Link from "next/link";
import { getProducts } from "../lib/catalog";

// Har baar taaza products dikhane ke liye
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();
  const newInProducts = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellerProducts = products.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <>
      {/* ---------- 1. VIDEO ---------- */}
      <HeroVideo />

      {/* ---------- 2. NEW IN ---------- */}
      {newInProducts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">New In</h2>
            <p className="section-sub">Fresh arrivals this week</p>
            <div className="product-grid">
              {newInProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- 3. BEST SELLERS ---------- */}
      {bestSellerProducts.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">Best Utensils</h2>
            <p className="section-sub">Our most loved utensils</p>
            <div className="product-grid">
              {bestSellerProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="section-cta">
              <Link href="/products" className="btn btn-solid">View All Products</Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 4. SCROLLING BANNER ---------- */}
      <Marquee />

      {/* ---------- 5. FOUNDERS ---------- */}
      <Founders />
    </>
  );
}
