// Admin: product badalna / hatana  (PATCH / DELETE  /api/admin/products/123)
import { NextResponse } from "next/server";
import { db, check } from "../../../../../lib/db";
import { adminUser } from "../../../../../lib/admin";
import { readProduct } from "../../../../../lib/productInput";
import { fromRow } from "../../../../../lib/catalog";

export const dynamic = "force-dynamic";
const reply = (message, status = 200, extra = {}) => NextResponse.json({ message, ...extra }, { status });

export async function PATCH(request, { params }) {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const { id } = await params;
    const input = readProduct(await request.json().catch(() => ({})));
    if (input.error) return reply(input.error, 400);
    const row = check(await db().from("products").update(input.value).eq("id", Number(id)).select("*").maybeSingle());
    if (!row) return reply("Product not found", 404);
    return reply("Product updated", 200, { product: fromRow(row) });
  } catch (error) {
    console.error("admin products PATCH:", error.message);
    return reply("Something went wrong.", 500);
  }
}

export async function DELETE(_request, { params }) {
  try {
    if (!(await adminUser())) return reply("Not allowed", 403);
    const { id } = await params;
    check(await db().from("products").delete().eq("id", Number(id)));
    return reply("Product deleted");
  } catch (error) {
    console.error("admin products DELETE:", error.message);
    return reply("Something went wrong.", 500);
  }
}
