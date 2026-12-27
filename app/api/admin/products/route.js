// Admin: products ki list aur naya product  (GET / POST  /api/admin/products)
import { NextResponse } from "next/server";
import { db, check } from "../../../../lib/db";
import { adminUser } from "../../../../lib/admin";
import { readProduct } from "../../../../lib/productInput";
import { fromRow } from "../../../../lib/catalog";

export const dynamic = "force-dynamic";
const reply = (message, status = 200, extra = {}) => NextResponse.json({ message, ...extra }, { status });

export async function GET() {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const rows = check(await db().from("products").select("*").order("created_at", { ascending: false }));
    return reply("ok", 200, { products: rows.map(fromRow) });
  } catch (error) {
    console.error("admin products GET:", error.message);
    return reply("Something went wrong.", 500);
  }
}

export async function POST(request) {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const input = readProduct(await request.json().catch(() => ({})));
    if (input.error) return reply(input.error, 400);
    const row = check(await db().from("products").insert(input.value).select("*").single());
    return reply("Product added", 200, { product: fromRow(row) });
  } catch (error) {
    console.error("admin products POST:", error.message);
    return reply("Something went wrong. Did you run the new SQL in Supabase?", 500);
  }
}
