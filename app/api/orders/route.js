// Customer ki APIs:  POST /api/orders (order karna)  |  GET /api/orders (apne orders dekhna)
import { NextResponse } from "next/server";
import { db, check } from "../../../lib/db";
import { currentUser } from "../../../lib/auth";
import { getProducts } from "../../../lib/catalog";
import { sendOrderMails } from "../../../lib/mail";

export const dynamic = "force-dynamic";

const reply = (message, status = 200, extra = {}) => NextResponse.json({ message, ...extra }, { status });
const text = (v) => (typeof v === "string" ? v.trim() : "");

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user) return reply("Please login to place an order.", 401);

    const body = await request.json().catch(() => ({}));
    const name = text(body.name);
    const phone = text(body.phone).replace(/[\s-]/g, "").replace(/^(\+91|91)(?=\d{10}$)/, "");
    const address = text(body.address);
    const note = text(body.note).slice(0, 300);

    if (name.length < 2 || name.length > 60) return reply("Please enter your full name.", 400);
    if (!/^[6-9]\d{9}$/.test(phone)) return reply("Please enter a valid 10-digit mobile number.", 400);
    if (address.length < 10 || address.length > 300) return reply("Please enter your complete delivery address.", 400);

    const cart = Array.isArray(body.items) ? body.items : [];
    if (cart.length < 1 || cart.length > 30) return reply("Your cart is empty.", 400);

    // Daam hamesha server par database se nikalte hain (browser par bharosa nahi)
    const catalog = await getProducts();
    const items = [];
    for (const line of cart) {
      const qty = Number(line.qty);
      const product = catalog.find((p) => String(p.id) === String(line.id));
      if (!product || !Number.isInteger(qty) || qty < 1 || qty > 20) return reply("Some items in your cart are no longer available.", 400);
      if (product.inStock === false) return reply(`"${product.name}" is out of stock.`, 400);
      items.push({ id: product.id, name: product.name, price: product.price, qty, image: product.image });
    }
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    const order = check(await db().from("orders").insert({
      user_id: user.id, customer_name: name, phone, address, note: note || null,
      items, total, payment_method: "cod",
    }).select("id, total").single());

    // Mail fail ho to bhi order nahi rukna chahiye
    try {
      const u = check(await db().from("users").select("email, username").eq("id", user.id).maybeSingle());
      await sendOrderMails({ id: order.id, name, phone, address, items, total, email: u?.email });
    } catch (error) {
      console.error("Order mail fail:", error.message);
    }

    return reply("Order placed", 200, { orderId: order.id, total: order.total });
  } catch (error) {
    console.error("orders POST:", error.message);
    return reply("Something went wrong. Please try again in a moment.", 500);
  }
}

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return reply("Please login to see your orders.", 401, { orders: [] });
    const orders = check(await db().from("orders")
      .select("id, items, total, payment_method, payment_status, order_status, tracking_note, created_at, updated_at")
      .eq("user_id", user.id).order("created_at", { ascending: false }).limit(100));
    return reply("ok", 200, { orders });
  } catch (error) {
    console.error("orders GET:", error.message);
    return reply("Something went wrong.", 500, { orders: [] });
  }
}
