"use client";

/* =====================================================================
   AdminPanel.js  --  Dukaan ke malik ka control panel  (address: /admin)
   Do hisse:
     1. ORDERS   : kisne order kiya, kaha tak pahuncha, payment hua ya nahi
     2. PRODUCTS : naya product jodna (photo, description, daam), badalna, hatana
   Har cheez server par admin check ke baad hi chalti hai (app/api/admin/...).
   ===================================================================== */

import { useCallback, useEffect, useMemo, useState } from "react";
import { categories, getCategory } from "../data/products";
import { formatPrice, siteData } from "../data/siteData";
import OrderTracker, { STATUS_LABELS, PAYMENT_LABELS } from "./OrderTracker";

const emptyForm = {
  id: null, name: "", category: "", price: "", oldPrice: "", description: "",
  image: "", isNew: false, isBestSeller: false, inStock: true,
};

// Photo ko chhota karna (badi photo upload na ho, aur site tez rahe)
async function shrinkPhoto(file) {
  const img = await new Promise((resolve, reject) => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = reject;
    i.src = URL.createObjectURL(file);
  });
  const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
}

export default function AdminPanel({ adminName }) {
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState(null);
  const [products, setProducts] = useState(null);
  const [notice, setNotice] = useState(null); // { text, ok }

  function say(text, ok = true) {
    setNotice({ text, ok });
    setTimeout(() => setNotice(null), 3500);
  }

  const loadOrders = useCallback(async () => {
    const res = await fetch("/api/admin/orders");
    const data = await res.json();
    if (!res.ok) return say(data.message || "Could not load orders", false);
    setOrders(data.orders);
  }, []);

  const loadProducts = useCallback(async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    if (!res.ok) return say(data.message || "Could not load products", false);
    setProducts(data.products);
  }, []);

  useEffect(() => {
    loadOrders();
    loadProducts();
  }, [loadOrders, loadProducts]);

  // ---------- Upar ke numbers ----------
  const stats = useMemo(() => {
    const list = orders || [];
    return {
      total: list.length,
      fresh: list.filter((o) => o.order_status === "placed").length,
      unpaid: list.filter((o) => o.payment_status === "pending" && o.order_status !== "cancelled").length,
      revenue: list.filter((o) => o.payment_status === "paid").reduce((s, o) => s + o.total, 0),
    };
  }, [orders]);

  return (
    <section className="section admin">
      <div className="container">
        <div className="admin-head">
          <div>
            <p className="eyebrow">Admin Panel</p>
            <h1>Welcome, {adminName}</h1>
          </div>
          <button type="button" className="btn btn-outline" onClick={() => { loadOrders(); loadProducts(); }}>Refresh</button>
        </div>

        <div className="admin-stats">
          <div><strong>{stats.total}</strong><span>Total Orders</span></div>
          <div><strong>{stats.fresh}</strong><span>New Orders</span></div>
          <div><strong>{stats.unpaid}</strong><span>Payment Pending</span></div>
          <div><strong>{formatPrice(stats.revenue)}</strong><span>Money Received</span></div>
        </div>

        <div className="admin-tabs" role="tablist">
          <button type="button" className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>
            Orders {stats.fresh > 0 && <em>{stats.fresh}</em>}
          </button>
          <button type="button" className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>
            Products {products ? `(${products.length})` : ""}
          </button>
        </div>

        {notice && <p className={`admin-notice ${notice.ok ? "ok" : "bad"}`} role="status">{notice.text}</p>}

        {tab === "orders" ? (
          <OrdersTab orders={orders} setOrders={setOrders} say={say} />
        ) : (
          <ProductsTab products={products} reload={loadProducts} say={say} />
        )}
      </div>
    </section>
  );
}

/* =====================================================================
   1. ORDERS
   ===================================================================== */
function OrdersTab({ orders, setOrders, say }) {
  const [status, setStatus] = useState("all");
  const [payment, setPayment] = useState("all");
  const [search, setSearch] = useState("");

  if (orders === null) return <p className="admin-empty">Loading orders...</p>;

  const needle = search.trim().toLowerCase();
  const shown = orders.filter((o) => {
    if (status !== "all" && o.order_status !== status) return false;
    if (payment !== "all" && o.payment_status !== payment) return false;
    if (needle && !`${o.id} ${o.customer_name} ${o.phone}`.toLowerCase().includes(needle)) return false;
    return true;
  });

  // Order mein badlav save karna
  async function save(id, changes) {
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...changes }),
    });
    const data = await res.json();
    if (!res.ok) return say(data.message || "Could not save", false);
    setOrders((list) => list.map((o) => (o.id === id ? data.order : o)));
    say(`Order #${id} saved`);
  }

  return (
    <>
      <div className="admin-filters">
        <input placeholder="Search by order no., name or phone" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by order status">
          <option value="all">All order statuses</option>
          {Object.entries(STATUS_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
        <select value={payment} onChange={(e) => setPayment(e.target.value)} aria-label="Filter by payment status">
          <option value="all">All payments</option>
          {Object.entries(PAYMENT_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>

      {shown.length === 0 ? (
        <p className="admin-empty">{orders.length === 0 ? "No orders yet. They will appear here as soon as a customer orders." : "No orders match these filters."}</p>
      ) : (
        <div className="admin-orders">
          {shown.map((o) => <OrderCard key={o.id} order={o} save={save} />)}
        </div>
      )}
    </>
  );
}

function OrderCard({ order: o, save }) {
  const [note, setNote] = useState(o.tracking_note || "");
  const phone = `91${o.phone}`;

  return (
    <article className="admin-order">
      <header>
        <div>
          <h2>Order #{o.id}</h2>
          <p className="muted">{new Date(o.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
        </div>
        <div className="pill-row">
          <span className={`pill st-${o.order_status}`}>{STATUS_LABELS[o.order_status]}</span>
          <span className={`pill pay-${o.payment_status}`}>{PAYMENT_LABELS[o.payment_status]}</span>
        </div>
      </header>

      <div className="admin-order-grid">
        {/* ---------- Kisne order kiya ---------- */}
        <div>
          <h3>Customer</h3>
          <p><strong>{o.customer_name}</strong></p>
          <p>
            <a href={`tel:+${phone}`}>{o.phone}</a> ·{" "}
            <a href={`https://wa.me/${phone}?text=${encodeURIComponent(`Hello ${o.customer_name}, regarding your order #${o.id} at ${siteData.shopName}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>
          {o.users && <p className="muted">Account: {o.users.username} ({o.users.email})</p>}
          <p className="admin-address">{o.address}</p>
          {o.note && <p className="muted">Customer note: {o.note}</p>}
        </div>

        {/* ---------- Kya mangaya ---------- */}
        <div>
          <h3>Items</h3>
          <ul className="admin-items">
            {o.items.map((i) => (
              <li key={i.id}>
                <img src={i.image} alt="" />
                <span>{i.name} × {i.qty}</span>
                <strong>{formatPrice(i.price * i.qty)}</strong>
              </li>
            ))}
          </ul>
          <p className="order-total">Total: <strong>{formatPrice(o.total)}</strong> · Cash on Delivery</p>
        </div>
      </div>

      {/* ---------- Order kaha tak pahuncha ---------- */}
      <OrderTracker status={o.order_status} />

      {/* ---------- Status badalna ---------- */}
      <div className="admin-controls">
        <label>
          Order status
          <select value={o.order_status} onChange={(e) => save(o.id, { order_status: e.target.value })}>
            {Object.entries(STATUS_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <label>
          Payment status
          <select value={o.payment_status} onChange={(e) => save(o.id, { payment_status: e.target.value })}>
            {Object.entries(PAYMENT_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <label className="grow">
          Update for customer (shown in My Orders)
          <span className="note-row">
            <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder="e.g. Courier: BlueDart, tracking no. 12345" />
            <button type="button" className="btn btn-outline" onClick={() => save(o.id, { tracking_note: note })}>Save</button>
          </span>
        </label>
      </div>
    </article>
  );
}

/* =====================================================================
   2. PRODUCTS
   ===================================================================== */
function ProductsTab({ products, reload, say }) {
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  if (products === null) return <p className="admin-empty">Loading products...</p>;

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  // Photo chunte hi upload ho jati hai
  async function pickPhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const blob = await shrinkPhoto(file);
      const body = new FormData();
      body.append("file", blob, "photo.jpg");
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) return say(data.message || "Upload failed", false);
      setForm((f) => ({ ...f, image: data.url }));
      say("Photo uploaded");
    } catch {
      say("Could not read this photo. Please try another one.", false);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.image) return say("Please upload a product photo first.", false);
    setSaving(true);
    try {
      const editing = form.id !== null;
      const res = await fetch(editing ? `/api/admin/products/${form.id}` : "/api/admin/products", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return say(data.message || "Could not save", false);
      say(editing ? "Product updated" : "Product added. It is now live on the website.");
      setForm(emptyForm);
      await reload();
    } finally {
      setSaving(false);
    }
  }

  function edit(p) {
    setForm({
      id: p.id, name: p.name, category: p.category, price: String(p.price),
      oldPrice: p.oldPrice ? String(p.oldPrice) : "", description: p.description || "",
      image: p.image, isNew: !!p.isNew, isBestSeller: !!p.isBestSeller, inStock: p.inStock !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function remove(p) {
    if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) return say(data.message || "Could not delete", false);
    say("Product deleted");
    if (form.id === p.id) setForm(emptyForm);
    reload();
  }

  return (
    <>
      {products.length === 0 && (
        <p className="admin-hint">
          Your website is currently showing sample products. As soon as you add your first product here, the samples
          disappear and only your own products are shown.
        </p>
      )}

      {/* ---------- Naya product / badlav ka form ---------- */}
      <form className="admin-form" onSubmit={submit}>
        <h2>{form.id !== null ? `Edit Product #${form.id}` : "Add New Product"}</h2>

        <div className="admin-form-grid">
          <div className="photo-box">
            {form.image ? <img src={form.image} alt="Product preview" /> : <span>No photo yet</span>}
            <label className="btn btn-outline">
              {uploading ? "Uploading..." : form.image ? "Change Photo" : "Upload Photo"}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pickPhoto} hidden disabled={uploading} />
            </label>
            <small>A square photo works best.</small>
          </div>

          <div className="fields">
            <label>Product name
              <input name="name" value={form.name} onChange={change} required maxLength={120} placeholder="e.g. Steel Pressure Cooker 5 Litre" />
            </label>
            <label>Category
              <select name="category" value={form.category} onChange={change} required>
                <option value="">Choose a category</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </label>
            <div className="two">
              <label>Price (₹)
                <input name="price" type="number" min="1" step="1" value={form.price} onChange={change} required placeholder="1899" />
              </label>
              <label>Old price (₹) <small>optional</small>
                <input name="oldPrice" type="number" min="1" step="1" value={form.oldPrice} onChange={change} placeholder="2399" />
              </label>
            </div>
            <label>Description
              <textarea name="description" value={form.description} onChange={change} rows={4} maxLength={2000} placeholder="Material, size, features, warranty..." />
            </label>
            <div className="checks">
              <label><input type="checkbox" name="isNew" checked={form.isNew} onChange={change} /> Show in "New In"</label>
              <label><input type="checkbox" name="isBestSeller" checked={form.isBestSeller} onChange={change} /> Show in "Best Utensils"</label>
              <label><input type="checkbox" name="inStock" checked={form.inStock} onChange={change} /> In stock</label>
            </div>
          </div>
        </div>

        <div className="admin-form-buttons">
          <button type="submit" className="btn btn-solid" disabled={saving || uploading}>
            {saving ? "Saving..." : form.id !== null ? "Save Changes" : "Add Product"}
          </button>
          {form.id !== null && <button type="button" className="btn btn-outline" onClick={() => setForm(emptyForm)}>Cancel</button>}
        </div>
      </form>

      {/* ---------- Maujooda products ---------- */}
      <h2 className="admin-sub">Your Products</h2>
      {products.length === 0 ? (
        <p className="admin-empty">No products added yet.</p>
      ) : (
        <div className="admin-products">
          {products.map((p) => (
            <article key={p.id} className="admin-product">
              <img src={p.image} alt={p.name} />
              <div>
                <h3>{p.name}</h3>
                <p className="muted">{getCategory(p.category)?.name} · {formatPrice(p.price)}{p.oldPrice ? ` (was ${formatPrice(p.oldPrice)})` : ""}</p>
                <p className="flags">
                  {p.isNew && <span className="pill">New In</span>}
                  {p.isBestSeller && <span className="pill">Best Seller</span>}
                  {!p.inStock && <span className="pill pay-failed">Out of stock</span>}
                </p>
              </div>
              <div className="row-buttons">
                <button type="button" className="btn btn-outline" onClick={() => edit(p)}>Edit</button>
                <button type="button" className="btn btn-outline danger" onClick={() => remove(p)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
