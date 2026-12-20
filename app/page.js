/* =====================================================================
   page.js (HOME PAGE)  --  Website ka pehla page
   Upar se neeche ka kram:
     1. Video
     2. New In products
     3. Best Seller products
     4. Left se right chalta banner
     5. 3 Founders
   (Navbar aur Footer layout.js se apne aap aate hain)
   ===================================================================== */

import HeroVideo from "../components/HeroVideo";
import ProductCard from "../components/ProductCard";
import Marquee from "../components/Marquee";
import Founders from "../components/Founders";
import Link from "next/link";
import { newInProducts, bestSellerProducts } from "../data/products";

export default function HomePage() {
  return (
    <>
      {/* ---------- 1. VIDEO ---------- */}
      <HeroVideo />

      {/* ---------- 2. NEW IN ---------- */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">New In</h2>
          <p className="section-sub">Is hafte ke naye bartan</p>
          <div className="product-grid">
            {newInProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 3. BEST SELLERS ---------- */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Best Utensils</h2>
          <p className="section-sub">Sabse zyada pasand kiye gaye bartan</p>
          <div className="product-grid">
            {bestSellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="section-cta">
            <Link href="/products" className="btn btn-solid">Sabhi Products Dekhein</Link>
          </div>
        </div>
      </section>

      {/* ---------- 4. SCROLLING BANNER ---------- */}
      <Marquee />

      {/* ---------- 5. FOUNDERS ---------- */}
      <Founders />
    </>
  );
}