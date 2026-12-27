// Admin ki pehchaan. Sirf server par chalti hai.
// Sirf wahi user admin hai jiske users table mein is_admin = true hai.
import { db, check } from "./db";
import { currentUser } from "./auth";

export async function adminUser() {
  const user = await currentUser();
  if (!user) return null;
  const row = check(await db().from("users").select("id, username, is_admin").eq("id", user.id).maybeSingle());
  return row && row.is_admin ? row : null;
}

// Order ke status ki list (pehle se aakhir tak)
export const ORDER_STATUSES = ["placed", "confirmed", "packed", "shipped", "out_for_delivery", "delivered", "cancelled"];
export const PAYMENT_STATUSES = ["pending", "paid", "failed", "refunded"];

