/* =====================================================================
   products.js  --  CATEGORIES AUR PRODUCTS, DONO YAHIN SE BADLENGE
   ---------------------------------------------------------------------
   A) NAYI CATEGORY JODNI HAI?
      Neeche "categories" list mein ek line copy karke naya slug aur naam likh dein.
      Navbar ki dropdown aur Products page ke buttons apne aap badal jayenge.

   B) NAYA PRODUCT JODNA HAI?
      Neeche "products" list mein koi ek { ... }, wala block copy karke
      neeche paste karein aur uski detail badal dein.
      Dhyan rakhein: "category" mein upar wale categories ka "slug" hi likhna hai.

   C) PRODUCT KI PHOTO KAISE LAGAYEIN?
      1) Photo ko public/images/ folder mein daalein (jaise kadhai.jpg)
      2) Product mein image: "/images/kadhai.jpg" likh dein.

   D) HOME PAGE PAR KAUN SA PRODUCT DIKHE?
      isNew: true         -> "New In" mein dikhega (pehle 4)
      isBestSeller: true  -> "Best Utensils" mein dikhega (pehle 4)
   ===================================================================== */

/* ---------- 1. CATEGORIES ----------
   slug : chhota naam (sirf english chhote akshar aur '-'), isi se link banta hai
   name : jo naam website par dikhega
   hot  : true likhne par naam ke aage "HOT" ka nishaan lagega            */
export const categories = [
  { slug: "pressure-cooker", name: "Pressure Cooker", hot: true },
  { slug: "plates", name: "Plates & Thali", hot: true },
  { slug: "spoons-cutlery", name: "Spoons & Cutlery", hot: true },
  { slug: "glasses-jugs", name: "Glasses & Jugs" },
  { slug: "dinner-sets", name: "Dinner Sets" },
  { slug: "cookware", name: "Cookware (Kadhai, Handi & Tawa)" },
  { slug: "bottles", name: "Water Bottles" },
  { slug: "tiffin", name: "Tiffin & Lunch Box" },
  { slug: "storage", name: "Storage Containers" },
  { slug: "pooja", name: "Pooja Items" },
];

/* ---------- 2. PRODUCTS (sirf sample hain. Asli products ab Admin Panel se judte hain; jab pehla asli product judega, ye sample apne aap hat jayenge) ---------- */
export const products = [
  { id: 1, name: "Steel Dinner Set (24 Pcs)", category: "dinner-sets", price: 2499, oldPrice: 3199, image: "/images/product-1.svg", isNew: true },
  { id: 2, name: "Copper Water Bottle 1 Litre", category: "bottles", price: 899, oldPrice: 1199, image: "/images/product-2.svg", isNew: true },
  { id: 3, name: "Non-Stick Kadhai 3 Litre", category: "cookware", price: 1299, oldPrice: 1699, image: "/images/product-3.svg", isNew: true },
  { id: 4, name: "Brass Pooja Thali Set", category: "pooja", price: 1599, oldPrice: 1999, image: "/images/product-4.svg", isNew: true },

  { id: 5, name: "Pressure Cooker 5 Litre", category: "pressure-cooker", price: 1899, oldPrice: 2399, image: "/images/product-5.svg", isBestSeller: true },
  { id: 6, name: "Steel Tiffin 3 Containers", category: "tiffin", price: 749, oldPrice: 999, image: "/images/product-6.svg", isBestSeller: true },
  { id: 7, name: "Cutlery Set (24 Pcs)", category: "spoons-cutlery", price: 999, oldPrice: 1299, image: "/images/product-7.svg", isBestSeller: true },
  { id: 8, name: "Brass Handi 2 Litre", category: "cookware", price: 1749, oldPrice: 2099, image: "/images/product-8.svg", isBestSeller: true },

  { id: 9, name: "Pressure Cooker 3 Litre", category: "pressure-cooker", price: 1499, oldPrice: 1899, image: "/images/product-5.svg" },
  { id: 10, name: "Steel Thali Set (6 Pcs)", category: "plates", price: 899, oldPrice: 1199, image: "/images/product-1.svg", isBestSeller: true },
  { id: 11, name: "Steel Quarter Plate (12 Pcs)", category: "plates", price: 649, oldPrice: 849, image: "/images/product-1.svg" },
  { id: 12, name: "Steel Spoon Set (12 Pcs)", category: "spoons-cutlery", price: 349, oldPrice: 499, image: "/images/product-7.svg" },
  { id: 13, name: "Steel Glass Set (6 Pcs)", category: "glasses-jugs", price: 549, oldPrice: 749, image: "/images/product-2.svg" },
  { id: 14, name: "Copper Jug 2 Litre", category: "glasses-jugs", price: 1199, oldPrice: 1499, image: "/images/product-2.svg", isNew: true },
  { id: 15, name: "Steel Container Set (5 Pcs)", category: "storage", price: 799, oldPrice: 1049, image: "/images/product-6.svg" },
  { id: 16, name: "Steel Water Bottle 1 Litre", category: "bottles", price: 399, oldPrice: 549, image: "/images/product-2.svg" },
];

/* ---------- 3. KAAM KE CHHOTE FUNCTIONS (inhe chhedna nahi hai) ---------- */

// Slug se category ka poora detail nikalta hai (jaise "plates" -> { name: "Plates & Thali" ... })
export function getCategory(slug) {
  return categories.find((c) => c.slug === slug);
}

// Home page ke liye
export const newInProducts = products.filter((p) => p.isNew).slice(0, 4);
export const bestSellerProducts = products.filter((p) => p.isBestSeller).slice(0, 4);
