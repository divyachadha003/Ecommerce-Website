/* =====================================================================
   product/[id]/page.js  --  Ek product ka poora page  (address: /product/1001)
   Badi photo, naam, daam, description, buttons aur milte-julte products.
   ===================================================================== */

import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "../../../components/ProductCard";
import ProductActions from "../../../components/ProductActions";
import { getProduct, getProducts } from "../../../lib/catalog";
import { getCategory } from "../../../data/products";
import { formatPrice, siteData, whatsappLink } from "../../../data/siteData";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product ? product.name : "Product" };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const category = getCategory(product.category);
  const all = await getProducts();
  const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <>
      <section className="section">
        <div className="container">
          {/* ---------- Raasta (breadcrumb) ---------- */}
          <p className="pd-crumbs">
            <Link href="/">Home</Link> / <Link href="/products">Products</Link>
            {category && <> / <Link href={`/products?category=${category.slug}`}>{category.name}</Link></>}
          </p>

          <div className="pd-layout">
            {/* ---------- Photo ---------- */}
            <div className="pd-photo">
              <img src={product.image} alt={product.name} />
            </div>

            {/* ---------- Detail ---------- */}
            <div className="pd-info">
              {category && <p className="product-category">{category.name}</p>}
              <h1 className="pd-title">{product.name}</h1>
              <p className="pd-price">
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
                {discount > 0 && <span className="pd-off">{discount}% OFF</span>}
              </p>
              <p className={`pd-stock ${product.inStock === false ? "out" : ""}`}>
                {product.inStock === false ? "Currently out of stock" : "In stock"}
              </p>

              {product.description && (
                <div className="pd-desc">
                  <h2>Description</h2>
                  <p>{product.description}</p>
                </div>
              )}

              <ProductActions productId={product.id} inStock={product.inStock !== false} />

              <a
                className="pd-enquire"
                href={whatsappLink(`Hello ${siteData.shopName}, I want to know more about: ${product.name}`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask about this product on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">You May Also Like</h2>
            <div className="product-grid">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
