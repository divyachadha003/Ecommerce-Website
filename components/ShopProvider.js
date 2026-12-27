"use client";

/* =====================================================================
   ShopProvider.js  --  Cart aur Wishlist ka "dimaag"
   - Cart aur Wishlist browser mein save hote hain (localStorage),
     isliye page refresh karne ya band karke kholne par bhi bane rehte hain.
   - Login ke bina bhi kaam karta hai.
   - Hum sirf product ki id aur quantity save karte hain; naam/daam
     hamesha data/products.js se aate hain (daam badle toh cart mein bhi badal jaye).
   - Products ki list /api/products se aati hai (Admin Panel wale products).
   ===================================================================== */

import { createContext, useContext, useEffect, useState } from "react";

const ShopContext = createContext(null);

const CART_KEY = "cbs_cart";
const WISH_KEY = "cbs_wishlist";

// Browser ke storage se safely padhna
function load(key) {
  try {
    const raw = localStorage.getItem(key);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);         // [{ id, qty }]
  const [wishlist, setWishlist] = useState([]); // [id, id, ...]
  const [ready, setReady] = useState(false);    // storage aur products dono aa gaye ya nahi
  const [storageReady, setStorageReady] = useState(false); // storage se padh liya ya nahi
  const [products, setProducts] = useState([]); // website ke saare products
  const [toast, setToast] = useState("");       // neeche chhota sa message

  // Page khulte hi purana cart/wishlist wapas laao
  useEffect(() => {
    setCart(load(CART_KEY));
    setWishlist(load(WISH_KEY));
    setStorageReady(true);
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products || []))
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  // Jab bhi badle, save kar do (padhne ke baad hi, warna purana data mit jata)
  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [cart, wishlist, storageReady]);

  // Chhota message 2 second ke liye
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // ---------- CART ----------
  function addToCart(id) {
    setCart((old) => {
      const found = old.find((i) => i.id === id);
      if (found) return old.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + 1, 20) } : i));
      return [...old, { id, qty: 1 }];
    });
    setToast("Added to cart ✓");
  }
  function setQty(id, qty) {
    if (qty < 1) return removeFromCart(id);
    setCart((old) => old.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 20) } : i)));
  }
  function removeFromCart(id) {
    setCart((old) => old.filter((i) => i.id !== id));
  }
  function clearCart() {
    setCart([]);
  }
  function getProduct(id) {
    return products.find((p) => p.id === id);
  }

  // ---------- WISHLIST ----------
  function toggleWishlist(id) {
    const has = wishlist.includes(id);
    setWishlist((old) => (has ? old.filter((x) => x !== id) : [...old, id]));
    setToast(has ? "Removed from wishlist" : "Added to wishlist ♥");
  }
  function inWishlist(id) {
    return wishlist.includes(id);
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const value = {
    ready, products, cart, cartCount, addToCart, setQty, removeFromCart, clearCart, getProduct,
    wishlist, wishlistCount: wishlist.length, toggleWishlist, inWishlist,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
