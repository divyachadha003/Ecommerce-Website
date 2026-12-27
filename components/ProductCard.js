"use client";

/* =====================================================================
   ProductCard.js  --  Ek product ka dabba (photo, naam, daam, buttons)
   Home, Products aur Search page, teeno isi ko use karte hain.
   Photo ya naam dabane par product ka poora page (/product/ID) khulta hai.
   Heart = Wishlist, Add to Cart = Cart (components/ShopProvider.js se).
   ===================================================================== */

import Link from "next/link";
import { formatPrice } from "../data/siteData";
import { getCategory } from "../data/products";
import { HeartIcon } from "./Icons";
import { useShop } from "./ShopProvider";

export default function ProductCard({ product }) {
  // Photo ke upar jo chhota label dikhta hai
  const tag = product.inStock === false ? "Out of Stock" : product.isNew ? "New" : product.isBestSeller ? "Best Seller" : null;
  const categoryName = getCategory(product.category)?.name || "";

  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const liked = inWishlist(product.id);
  const soldOut = product.inStock === false;

  return (
    <article className="product-card">
      <div className="product-image">
        <Link href={`/product/${product.id}`} aria-label={product.name}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {tag && <span className="product-tag">{tag}</span>}
        <button
          type="button"
          className={`product-heart ${liked ? "liked" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label="Add or remove from wishlist"
          aria-pressed={liked}
        >
          <HeartIcon />
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">{categoryName}</p>
        <h3 className="product-name"><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
        <p className="product-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
        </p>
        <button type="button" className="btn btn-outline" disabled={soldOut} onClick={() => addToCart(product.id)}>
          {soldOut ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
