"use client";

/* =====================================================================
   orders/page.js  --  Customer ke apne orders aur tracking  (address: /orders)
   ===================================================================== */

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "../../data/siteData";
import OrderTracker, { PAYMENT_LABELS } from "../../components/OrderTracker";

export default function OrdersPage() {
  const [orders, setOrders] = useState(null); // null = load ho raha hai
  const [needLogin, setNeedLogin] = useState(false);

  useEffect(() => {
    fetch("/api/orders")
      .then(async (r) => {
        if (r.status === 401) setNeedLogin(true);
        const d = await r.json();
        setOrders(d.orders || []);
      })
      .catch(() => setOrders([]));
  }, []);

  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="section-title">My Orders</h1>

        {orders === null ? (
          <p className="empty-state">Loading...</p>
        ) : needLogin ? (
          <div className="empty-state">
            <p>Please login to see your orders.</p>
            <Link href="/login" className="btn btn-solid">Login</Link>
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <p>You have not placed any orders yet.</p>
            <Link href="/products" className="btn btn-solid">Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((o) => (
              <article className="order-card" key={o.id}>
                <header>
                  <div>
                    <h2>Order #{o.id}</h2>
                    <p className="muted">{new Date(o.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
                  </div>
                  <span className={`pill pay-${o.payment_status}`}>{PAYMENT_LABELS[o.payment_status]}</span>
                </header>

                <OrderTracker status={o.order_status} />
                {o.tracking_note && <p className="track-note"><strong>Update:</strong> {o.tracking_note}</p>}

                <ul className="order-items">
                  {o.items.map((i) => (
                    <li key={i.id}>
                      <img src={i.image} alt="" />
                      <span>{i.name} × {i.qty}</span>
                      <strong>{formatPrice(i.price * i.qty)}</strong>
                    </li>
                  ))}
                </ul>
                <p className="order-total">Total: <strong>{formatPrice(o.total)}</strong> · Cash on Delivery</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

