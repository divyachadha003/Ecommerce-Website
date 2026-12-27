// Public API: /api/products  -> cart aur wishlist ko products ki list deta hai
import { NextResponse } from "next/server";
import { getProducts } from "../../../lib/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json({ products }, { headers: { "Cache-Control": "no-store" } });
}
12