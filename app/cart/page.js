"use client";

/* =====================================================================
   cart/page.js  --  Cart ka page  (address: /cart)
   Quantity badhao/ghatao, hatao, total dekho.
   Abhi "Order WhatsApp par karein" hai; Razorpay payment agle step mein.
   ===================================================================== */

import Link from "next/link";
import { products } from "../../data/products";
import { siteData, whatsappLink, formatPrice } from "../../data/siteData";
import { useShop } from "../../components/ShopProvider";

export default function CartPage() {
  const { cart, ready, setQty, removeFromCart, clearCart } = useShop();

  // Cart ki id se asli product nikaalo
  const lines = cart
    .map((i) => ({ product: products.find((p) => p.id === i.id), qty: i.qty }))
    .filter((l) => l.product);

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const saved = lines.reduce((sum, l) => sum + ((l.product.oldPrice || l.product.price) - l.product.price) * l.qty, 0);

  // WhatsApp par bhejne ke liye order ka message
  const orderText =
    `Namaste ${siteData.shopName}, mujhe ye order karna hai:\n` +
    lines.map((l) => `- ${l.product.name} x ${l.qty} = ${formatPrice(l.product.price * l.qty)}`).join("\n") +
    `\nTotal: ${formatPrice(total)}`;

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title" style={{ textAlign: "center" }}>Mera Cart</h1>

        {!ready ? null : lines.length === 0 ? (
          <div className="empty-state">
            <p>Aapka cart abhi khali hai.</p>
            <Link href="/products" className="btn btn-solid">Shopping Shuru Karein</Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* ---------- Left: products ki list ---------- */}
            <div className="cart-list">
              {lines.map(({ product, qty }) => (
                <div className="cart-row" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="cart-info">
                    <h3>{product.name}</h3>
                    <p className="cart-price">{formatPrice(product.price)}</p>
                    <div className="qty">
                      <button type="button" onClick={() => setQty(product.id, qty - 1)} aria-label="Kam karein">−</button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => setQty(product.id, qty + 1)} aria-label="Badhayein">+</button>
                    </div>
                  </div>
                  <div className="cart-side">
                    <strong>{formatPrice(product.price * qty)}</strong>
                    <button type="button" className="link-btn" onClick={() => removeFromCart(product.id)}>Hatayein</button>
                  </div>
                </div>
              ))}
              <button type="button" className="link-btn" onClick={clearCart}>Poora cart khali karein</button>
            </div>

            {/* ---------- Right: total ---------- */}
            <aside className="cart-summary">
              <h2>Order Summary</h2>
              <div className="sum-row"><span>Items</span><span>{lines.reduce((s, l) => s + l.qty, 0)}</span></div>
              {saved > 0 && <div className="sum-row save"><span>Aapki bachat</span><span>{formatPrice(saved)}</span></div>}
              <div className="sum-row total"><span>Total</span><span>{formatPrice(total)}</span></div>
              <a className="btn btn-solid" href={whatsappLink(orderText)} target="_blank" rel="noopener noreferrer">
                WhatsApp par Order Karein
              </a>
              <p className="sum-note">Online payment (UPI / Card) jald aa raha hai.</p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}