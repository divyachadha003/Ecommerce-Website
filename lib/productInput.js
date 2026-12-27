// Admin se aaye product ki jaanch (validation). Sirf server par chalti hai.
import { categories } from "../data/products";

const text = (v) => (typeof v === "string" ? v.trim() : "");
const whole = (v) => (v === "" || v === null || v === undefined ? NaN : Number(v));

// Sahi ho to { value } milta hai, galat ho to { error } milta hai
export function readProduct(body) {
  const name = text(body.name);
  const category = text(body.category);
  const description = text(body.description);
  const image = text(body.image);
  const price = whole(body.price);
  const oldPrice = body.oldPrice === "" || body.oldPrice == null ? null : whole(body.oldPrice);

  if (name.length < 2 || name.length > 120) return { error: "Product name must be 2 to 120 characters." };
  if (!categories.some((c) => c.slug === category)) return { error: "Please choose a category." };
  if (!Number.isInteger(price) || price < 1 || price > 10000000) return { error: "Please enter a valid price." };
  if (oldPrice !== null && (!Number.isInteger(oldPrice) || oldPrice < price || oldPrice > 10000000))
    return { error: "Old price must be a number higher than the price." };
  if (description.length > 2000) return { error: "Description is too long (max 2000 characters)." };

  // Photo sirf humare Supabase storage ki ya website ki apni /images/ ki ho sakti hai
  const storage = `${process.env.SUPABASE_URL}/storage/v1/object/public/product-images/`;
  if (!image || !(image.startsWith(storage) || image.startsWith("/images/"))) return { error: "Please upload a product photo." };

  return {
    value: {
      name, category, price, old_price: oldPrice, description, image,
      is_new: body.isNew === true, is_best_seller: body.isBestSeller === true, in_stock: body.inStock !== false,
    },
  };
}

