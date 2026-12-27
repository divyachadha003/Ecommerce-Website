"use client";

/* =====================================================================
   cart/page.js  --  Cart aur Checkout ka page  (address: /cart)
   1. Quantity badhao/ghatao, hatao, total dekho.
   2. Login ke baad: naam, phone, address bharo aur "Place Order" dabao.
   3. Order database mein jata hai; Admin Panel mein dikhta hai.
   Online payment (Razorpay) agle step mein judega.
   ===================================================================== */

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteData, whatsappLink, formatPrice } from "../../data/siteData";
import { useShop } from "../../components/ShopProvider";

export default function CartPage() {
  const { cart, ready, getProduct, setQty, removeFromCart, clearCart } = useShop();
  const [user, setUser] = useState(undefined); // undefined = abhi check ho raha hai, null = login nahi
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null); // order ho gaya to { orderId, total }

  // Login hai ya nahi
  useEffect(() => {
    fetch("/api/auth/me").then((r) => r.json()).then((d) => setUser(d.user || null)).catch(() => setUser(null));
  }, []);

  // Cart ki id se asli product nikaalo
  const lines = cart
    .map((i) => ({ product: getProduct(i.id), qty: i.qty }))
    .filter((l) => l.product);

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const saved = lines.reduce((sum, l) => sum + ((l.product.oldPrice || l.product.price) - l.product.price) * l.qty, 0);

  // WhatsApp par bhejne ke liye order ka message
  const orderText =
    `Hello ${siteData.shopName}, I would like to order:\n` +
    lines.map((l) => `- ${l.product.name} x ${l.qty} = ${formatPrice(l.product.price * l.qty)}`).join("\n") +
    `\nTotal: ${formatPrice(total)}`;

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  async function placeOrder(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, items: cart.map((i) => ({ id: i.id, qty: i.qty })) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Could not place the order.");
        return;
      }
      clearCart();
      setDone({ orderId: data.orderId, total: data.total });
    } catch {
      setError("Please check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  // ---------- Order ho gaya ----------
  if (done) {
    return (
      <section className="section">
        <div className="container empty-state">
          <div className="done-tick">✓</div>
          <h1 className="section-title">Order Placed!</h1>
          <p>
            Thank you! Your order number is <strong>#{done.orderId}</strong> (total {formatPrice(done.total)}).
            We will contact you soon to confirm it. Payment is Cash on Delivery.
          </p>
          <div className="done-buttons">
            <Link href="/orders" className="btn btn-solid">Track My Order</Link>
            <Link href="/products" className="btn btn-outline">Continue Shopping</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title" style={{ textAlign: "center" }}>My Cart</h1>

        {!ready ? null : lines.length === 0 ? (
          <div className="empty-state">
            <p>Your cart is empty.</p>
            <Link href="/products" className="btn btn-solid">Start Shopping</Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* ---------- Left: products ki list ---------- */}
            <div className="cart-list">
              {lines.map(({ product, qty }) => (
                <div className="cart-row" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div className="cart-info">
                    <h3><Link href={`/product/${product.id}`}>{product.name}</Link></h3>
                    <p className="cart-price">{formatPrice(product.price)}</p>
                    <div className="qty">
                      <button type="button" onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease quantity">−</button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => setQty(product.id, qty + 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <div className="cart-side">
                    <strong>{formatPrice(product.price * qty)}</strong>
                    <button type="button" className="link-btn" onClick={() => removeFromCart(product.id)}>Remove</button>
                  </div>
                </div>
              ))}
              <button type="button" className="link-btn" onClick={clearCart}>Clear cart</button>
            </div>

            {/* ---------- Right: total aur order ---------- */}
            <aside className="cart-summary">
              <h2>Order Summary</h2>
              <div className="sum-row"><span>Items</span><span>{lines.reduce((s, l) => s + l.qty, 0)}</span></div>
              {saved > 0 && <div className="sum-row save"><span>You save</span><span>{formatPrice(saved)}</span></div>}
              <div className="sum-row total"><span>Total</span><span>{formatPrice(total)}</span></div>

              {user === undefined ? null : user === null ? (
                <Link href="/login" className="btn btn-solid">Login to Place Order</Link>
              ) : (
                <form className="checkout" onSubmit={placeOrder}>
                  <h3>Delivery Details</h3>
                  <input name="name" placeholder="Full name" value={form.name} onChange={change} required maxLength={60} autoComplete="name" />
                  <input name="phone" placeholder="Mobile number (10 digits)" value={form.phone} onChange={change} required inputMode="numeric" maxLength={14} autoComplete="tel" />
                  <textarea name="address" placeholder="Full delivery address with PIN code" value={form.address} onChange={change} required rows={3} maxLength={300} autoComplete="street-address" />
                  <input name="note" placeholder="Note for us (optional)" value={form.note} onChange={change} maxLength={300} />

                  <div className="pay-options">
                    <label className="pay-option active">
                      <input type="radio" checked readOnly /> Cash on Delivery
                    </label>
                    <label className="pay-option disabled">
                      <input type="radio" disabled /> Pay Online (UPI / Card) <em>coming soon</em>
                    </label>
                  </div>

                  {error && <p className="co-error" role="alert">{error}</p>}
                  <button type="submit" className="btn btn-solid" disabled={busy}>
                    {busy ? "Placing order..." : `Place Order (${formatPrice(total)})`}
                  </button>
                </form>
              )}

              <a className="btn btn-outline" href={whatsappLink(orderText)} target="_blank" rel="noopener noreferrer">
                Order on WhatsApp instead
              </a>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
