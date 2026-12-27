/* =====================================================================
   search/page.js  --  Search ka natija  (address: /search?q=steel)
   Navbar ke search box se yahan aate hain.
   Product ke naam, category ya description mein khojta hai.
   ===================================================================== */

import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { getCategory } from "../../data/products";
import { getProducts } from "../../lib/catalog";

export const metadata = { title: "Search" };
export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const q = (params.q || "").toString().trim();
  const needle = q.toLowerCase();
  const products = await getProducts();

  // Product ke naam, category ya description mein match ho to dikhao
  const results = needle
    ? products.filter((p) =>
        `${p.name} ${getCategory(p.category)?.name || ""} ${p.description || ""}`.toLowerCase().includes(needle)
      )
    : [];

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">
          {q ? `Results for "${q}"` : "Search"}
        </h1>

        {results.length > 0 ? (
          <div className="product-grid">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              {q
                ? "No utensils found with that name. Please try another word."
                : "Type the name of a utensil in the search box above."}
            </p>
            <Link href="/" className="btn btn-solid">Back to Home</Link>
          </div>
        )}
      </div>
    </section>
  );
}
