/* =====================================================================
   search/page.js  --  Search ka natija  (address: /search?q=steel)
   Navbar ke search box se yahan aate hain.
   Abhi sample products mein khojta hai. Baad mein database se judega.
   ===================================================================== */

import Link from "next/link";
import ProductCard from "../../components/ProductCard";
import { products, getCategory } from "../../data/products";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const q = (params.q || "").toString().trim();
  const needle = q.toLowerCase();

  // Product ke naam ya category ke naam mein match ho to dikhao
  const results = needle
    ? products.filter((p) =>
        `${p.name} ${getCategory(p.category)?.name || ""}`.toLowerCase().includes(needle)
      )
    : [];

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">
          {q ? `"${q}" ke natije` : "Kuch khojiye"}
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
                ? "Is naam ka koi bartan nahi mila. Koi aur shabd try karein."
                : "Upar search box mein bartan ka naam likhein."}
            </p>
            <Link href="/" className="btn btn-solid">Home Par Wapas Jayein</Link>
          </div>
        )}
      </div>
    </section>
  );
}