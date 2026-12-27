// Products ko database se laane ka kaam. Sirf server par chalti hai.
// Agar database mein abhi ek bhi product nahi hai, to sample products (data/products.js) dikhte hain.
import { db } from "./db";
import { products as sampleProducts } from "../data/products";

// Database ki row ko website ke product format mein badalna
export function fromRow(r) {
  return {
    id: r.id,
    name: r.name,
    category: r.category,
    price: r.price,
    oldPrice: r.old_price || null,
    description: r.description || "",
    image: r.image,
    isNew: r.is_new,
    isBestSeller: r.is_best_seller,
    inStock: r.in_stock,
  };
}

export async function getProducts() {
  try {
    const { data, error } = await db().from("products").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    if (data.length > 0) return data.map(fromRow);
  } catch (error) {
    console.error("getProducts:", error.message);
  }
  return sampleProducts.map((p) => ({ inStock: true, description: "", ...p }));
}

export async function getProduct(id) {
  const all = await getProducts();
  return all.find((p) => String(p.id) === String(id)) || null;
}