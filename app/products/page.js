/* =====================================================================
   products/page.js  --  Saare products ka page  (address: /products)
   Category chunne par:  /products?category=plates
   Categories aur products data/products.js se aate hain.
   ===================================================================== */

import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { categories, products, getCategory } from "../../data/products";

export const metadata = { title: "Products" };

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const active = getCategory((params.category || "").toString()); // chuni hui category (ya khali)

  // Category chuni hai to sirf wahi products, warna sabhi
  const list = active ? products.filter((p) => p.category === active.slug) : products;

  return (
    <>
      {/* ---------- 1. PAGE KA HEADING ---------- */}
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">{active ? "Category" : "Humara Collection"}</p>
          <h1>{active ? active.name : "Sabhi Products"}</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ---------- 2. CATEGORY KE BUTTON ---------- */}
          <div className="chips" aria-label="Categories">
            <Link href="/products" className={`chip ${!active ? "active" : ""}`}>
              Sabhi ({products.length})
            </Link>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  className={`chip ${active?.slug === cat.slug ? "active" : ""}`}
                >
                  {cat.name} ({count})
                </Link>
              );
            })}
          </div>

          {/* ---------- 3. PRODUCTS ---------- */}
          {list.length > 0 ? (
            <div className="product-grid">
              {list.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Is category mein abhi koi product nahi hai. Jaldi hi naye bartan aayenge.</p>
              <Link href="/products" className="btn btn-solid">Sabhi Products Dekhein</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}