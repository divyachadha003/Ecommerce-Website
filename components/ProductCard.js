"use client";

/* =====================================================================
   ProductCard.js  --  Ek product ka dabba (photo, naam, daam, buttons)
   Home, Products aur Search page, teeno isi ko use karte hain.
   Wishlist aur Cart ke buttons agle step mein asli kaam karenge.
   ===================================================================== */

import { formatPrice } from "../data/siteData";
import { getCategory } from "../data/products";
import { HeartIcon } from "./Icons";

export default function ProductCard({ product }) {
  // Photo ke upar jo chhota label dikhta hai
  const tag = product.isNew ? "New" : product.isBestSeller ? "Best Seller" : null;
  const categoryName = getCategory(product.category)?.name || "";

  function comingSoon() {
    alert("Ye button agle step mein kaam karega (Cart / Wishlist).");
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {tag && <span className="product-tag">{tag}</span>}
        <button type="button" className="product-heart" onClick={comingSoon} aria-label="Wishlist mein jodein">
          <HeartIcon />
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{categoryName}</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </p>
        <button type="button" className="btn btn-outline" onClick={comingSoon}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}