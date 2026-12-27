/* =====================================================================
   Footer.js  --  Sabse neeche wali patti (har page par dikhti hai)
   Saari detail data/siteData.js se aati hai.
   ===================================================================== */

import Link from "next/link";
import { siteData, whatsappLink } from "../data/siteData";
import { PhoneIcon, MailIcon, PinIcon, ClockIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* ---------- 1. DUKAAN KA NAAM ---------- */}
        <div>
          <h3 className="footer-title">{siteData.shopName}</h3>
          <p className="footer-text">{siteData.tagline}</p>
          <div className="footer-social">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon size={20} />
            </a>
            <a href={siteData.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
          </div>
        </div>

        {/* ---------- 2. QUICK LINKS ---------- */}
        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Contact Us</a>
            </li>
            <li><Link href="/login">Login / Sign Up</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
            <li><Link href="/cart">Cart</Link></li>
            <li><Link href="/orders">My Orders</Link></li>
          </ul>
        </div>

        {/* ---------- 3. CONTACT DETAIL ---------- */}
        <div>
          <h4 className="footer-heading">Contact Us</h4>
          <ul className="footer-list with-icons">
            <li>
              <PinIcon />
              <span>
                {siteData.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </span>
            </li>
            <li>
              <PhoneIcon />
              <a href={`tel:+${siteData.countryCode}${siteData.phone}`}>+{siteData.countryCode} {siteData.phone}</a>
            </li>
            <li>
              <WhatsAppIcon size={18} />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
            </li>
            <li>
              <InstagramIcon />
              <a href={siteData.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
            </li>
            <li>
              <ClockIcon />
              <span>{siteData.timings}</span>
            </li>
          </ul>
        </div>

        {/* ---------- 4. PAYMENT KE TAREEKE ---------- */}
        <div>
          <h4 className="footer-heading">We Accept</h4>
          <div className="pay-badges">
            {siteData.paymentMethods.map((method) => (
              <span key={method} className="pay-badge">{method}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- 5. COPYRIGHT ---------- */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} {siteData.shopName}. All rights reserved.
      </div>
    </footer>
  );
}
