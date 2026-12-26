"use client";

/* =====================================================================
   Navbar.js  --  Sabse upar wali patti (har page par dikhti hai)
   Isme hai: Logo | Home | Products (dropdown) | About Us | Contact Us
             | Search | Login | Wishlist | Cart
   Products ki dropdown list data/products.js ke "categories" se banti hai.
   ===================================================================== */

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { siteData, whatsappLink } from "../data/siteData";
import { categories } from "../data/products";
import { useShop } from "./ShopProvider";
import { SearchIcon, UserIcon, HeartIcon, BagIcon, MenuIcon, CloseIcon } from "./Icons";

export default function Navbar() {
  const router = useRouter();
  const { cartCount, wishlistCount } = useShop(); // icon par number dikhane ke liye
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu khula hai ya band
  const [productsOpen, setProductsOpen] = useState(false); // Products ki list khuli hai ya band
  const [query, setQuery] = useState(""); // search box mein jo likha hai

  // Search box mein Enter dabane par /search page khulta hai
  function handleSearch(event) {
    event.preventDefault();
    const text = query.trim();
    if (!text) return;
    closeMenu();
    router.push(`/search?q=${encodeURIComponent(text)}`);
  }

  // Koi link dabane par menu aur dropdown dono band
  function closeMenu() {
    setMenuOpen(false);
    setProductsOpen(false);
  }

  return (
    <header className="header">
      <div className="header-inner container">
        {/* ---------- 1. LOGO (circle mein CBS + chhota naam) ---------- */}
        <Link href="/" className="brand" onClick={closeMenu} aria-label={siteData.shopName}>
          <span className="logo-circle">
            <span className="logo-big">{siteData.shortName}</span>
            <span className="logo-small">{siteData.shopName}</span>
          </span>
          <span className="brand-name">{siteData.shopName}</span>
        </Link>

        {/* ---------- 2. MENU LINKS ---------- */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Main menu">
          <Link href="/" onClick={closeMenu}>Home</Link>

          {/* Products: click par /products page, hover par category ki list */}
          <div
            className={`has-dropdown ${productsOpen ? "open" : ""}`}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <Link href="/products" onClick={closeMenu}>Products</Link>
            <button
              type="button"
              className="dropdown-toggle"
              aria-expanded={productsOpen}
              aria-label="Categories dikhayein"
              onClick={() => setProductsOpen(!productsOpen)}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m2 4 4 4 4-4" />
              </svg>
            </button>

            <div className="dropdown">
              <div className="container">
                <p className="dropdown-title">Categories</p>
                <div className="dropdown-grid">
                  {categories.map((cat) => (
                    <Link key={cat.slug} href={`/products?category=${cat.slug}`} onClick={closeMenu}>
                      {cat.name}
                      {cat.hot && <span className="hot-badge">Hot</span>}
                    </Link>
                  ))}
                </div>
                <Link href="/products" className="dropdown-all" onClick={closeMenu}>
                  Sabhi Products Dekhein &rarr;
                </Link>
              </div>
            </div>
          </div>

          <Link href="/about" onClick={closeMenu}>About Us</Link>

          {/* Contact Us seedha WhatsApp kholta hai */}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
            Contact Us
          </a>
        </nav>

        {/* ---------- 3. SEARCH BAR ---------- */}
        <form className="search" onSubmit={handleSearch} role="search">
          <input
            type="search"
            placeholder="Bartan khojein..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
          <button type="submit" aria-label="Search">
            <SearchIcon />
          </button>
        </form>

        {/* ---------- 4. LOGIN / WISHLIST / CART ---------- */}
        <div className="nav-icons">
          <Link href="/login" aria-label="Login ya Sign Up" title="Login / Sign Up" onClick={closeMenu}>
            <UserIcon />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" title="Wishlist" onClick={closeMenu}>
            <HeartIcon />
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </Link>
          <Link href="/cart" aria-label="Cart" title="Cart" onClick={closeMenu}>
            <BagIcon />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu kholein ya band karein"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}