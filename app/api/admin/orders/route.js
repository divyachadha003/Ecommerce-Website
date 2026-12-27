// Admin: orders dekhna aur unka status badalna  (GET / PATCH  /api/admin/orders)
import { NextResponse } from "next/server";
import { db, check } from "../../../../lib/db";
import { adminUser, ORDER_STATUSES, PAYMENT_STATUSES } from "../../../../lib/admin";

export const dynamic = "force-dynamic";
const reply = (message, status = 200, extra = {}) => NextResponse.json({ message, ...extra }, { status });

export async function GET() {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const orders = check(await db().from("orders")
      .select("*, users(username, email)")
      .order("created_at", { ascending: false }).limit(500));
    return reply("ok", 200, { orders });
  } catch (error) {
    console.error("admin orders GET:", error.message);
    return reply("Something went wrong. Did you run the new SQL in Supabase?", 500);
  }
}

export async function PATCH(request) {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const body = await request.json().catch(() => ({}));
    const id = Number(body.id);
    if (!Number.isInteger(id)) return reply("Invalid order", 400);

    const changes = { updated_at: new Date().toISOString() };
    if (body.order_status !== undefined) {
      if (!ORDER_STATUSES.includes(body.order_status)) return reply("Invalid order status", 400);
      changes.order_status = body.order_status;
    }
    if (body.payment_status !== undefined) {
      if (!PAYMENT_STATUSES.includes(body.payment_status)) return reply("Invalid payment status", 400);
      changes.payment_status = body.payment_status;
    }
    if (body.tracking_note !== undefined) changes.tracking_note = String(body.tracking_note).trim().slice(0, 300) || null;

    const row = check(await db().from("orders").update(changes).eq("id", id).select("*, users(username, email)").maybeSingle());
    if (!row) return reply("Order not found", 404);
    return reply("Saved", 200, { order: row });
  } catch (error) {
    console.error("admin orders PATCH:", error.message);
    return reply("Something went wrong.", 500);
  }
}
