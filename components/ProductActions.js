"use client";

/* =====================================================================
   ProductActions.js  --  Product page ke "Add to Cart" aur "Wishlist" buttons
   ===================================================================== */

import Link from "next/link";
import { useShop } from "./ShopProvider";
import { HeartIcon } from "./Icons";

export default function ProductActions({ productId, inStock }) {
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const liked = inWishlist(productId);

  return (
    <div className="pd-actions">
      <button type="button" className="btn btn-solid" disabled={!inStock} onClick={() => addToCart(productId)}>
        {inStock ? "Add to Cart" : "Out of Stock"}
      </button>
      <button type="button" className={`btn btn-outline pd-wish ${liked ? "liked" : ""}`} onClick={() => toggleWishlist(productId)}>
        <HeartIcon /> {liked ? "In Wishlist" : "Add to Wishlist"}
      </button>
      <Link href="/cart" className="pd-cartlink">Go to Cart &rarr;</Link>
    </div>
  );
}
