/* =====================================================================
   siteData.js  --  WEBSITE KA SARA CONTENT YAHIN SE BADLEGA
   ---------------------------------------------------------------------
   Naam, phone number, address, Instagram, video, photos, products,
   founders ... sab kuch sirf isi file mein badalna hai.
   Baaki files ko chhedne ki zaroorat nahi.
   ===================================================================== */

export const siteData = {
  /* ---------- 1. DUKAAN KI BASIC DETAIL ---------- */
  shopName: "Chimanlal Bartan Store",
  shortName: "CBS", // logo ke circle mein jo bada likha dikhta hai
  tagline: "Ghar ke har kone ke liye bartan",

  /* ---------- 2. CONTACT DETAIL ---------- */
  phone: "7009285426", // 10 digit number
  countryCode: "91", // India ka code
  whatsappMessage: "Namaste! Mujhe Chimanlal Bartan Store se jaankari chahiye.",
  instagram: "https://www.instagram.com/YOUR_INSTAGRAM_ID", // <-- apni ID dalein
  email: "yourshop@example.com", // <-- apna email dalein
  address: [
    "Dukaan No. __, Main Bazaar", // <-- apna poora address dalein
    "Aapka Shehar, Rajya - PIN Code",
  ],
  timings: "Subah 10:00 baje se Raat 8:00 baje tak (Somvar - Ravivar)",

  /* ---------- 3. HOME PAGE KA VIDEO ----------
     Option A: apni video file "public/videos/" folder mein daalein
               aur yahan likhein  "/videos/hero.mp4"
     Option B: YouTube ka link yahan paste kar dein
               (jaise "https://www.youtube.com/watch?v=XXXXXXXXXXX")
     Khali ("") chhodne par "Video yahan aayega" ka dabba dikhega.   */
  heroVideo: {
    src: "",
    poster: "", // (optional) video load hone se pehle ki photo, jaise "/images/video-poster.jpg"
  },

  /* ---------- 4. SCROLLING BANNER KE SHABD ----------
     Ye shabd left se right chalte rahenge.                         */
  marqueeWords: [
    "Steel Ke Bartan",
    "Pital Ki Handi",
    "Tambe Ki Bottle",
    "Non-Stick Cookware",
    "Pooja Thali Sets",
    "Dinner Sets",
    "Pressure Cooker",
    "Wedding Gift Sets",
    "Tiffin & Lunch Box",
    "Best Price Guarantee",
  ],

  /* ---------- 5. DUKAAN KE BARE MEIN (About Us page) ---------- */
  about: {
    heading: "Humari Kahani",
    paragraphs: [
      "Chimanlal Bartan Store ek parivaar ki dukaan hai jo kai saalon se ghar-ghar tak achhe aur tikaau bartan pahunchati aa rahi hai. Humara maqsad hai ki aapki rasoi ke liye sahi bartan, sahi daam par mile.",
      "Hamare yahan steel, pital, tamba, aluminium aur non-stick ke bartanon ki badi range hai. Roz ke istemaal se lekar shaadi-byaah ke gift sets tak, sab kuch ek hi chhat ke neeche.",
      "Hum quality par bharosa karte hain, isliye har bartan ko achhi tarah jaanch kar hi aapko dete hain. Aapka vishwas hi humari sabse badi kamaai hai.",
    ],
    values: [
      { title: "Pakki Quality", text: "Har bartan jaanch-parakh kar diya jaata hai." },
      { title: "Sahi Daam", text: "Seedha dukaan se, bina fazool ke kharche ke." },
      { title: "Bharosemand Seva", text: "Pasand na aaye to hum madad ke liye hamesha taiyaar hain." },
    ],
  },

  /* ---------- 6. FOUNDERS (Home aur About dono page par dikhte hain) ----------
     Photo lagane ka tareeka:
     1) Photo ko "public/images/" folder mein daalein (jaise founder1.jpg)
     2) Neeche photo: "/images/founder1.jpg" likh dein                   */
  founders: [
    { name: "Founder Ka Naam 1", role: "Sansthapak", photo: "/images/founder-1.svg" },
    { name: "Founder Ka Naam 2", role: "Sansthapak", photo: "/images/founder-2.svg" },
    { name: "Founder Ka Naam 3", role: "Sansthapak", photo: "/images/founder-3.svg" },
  ],

  /* ---------- 7. PAYMENT KE TAREEKE (Footer mein dikhte hain) ---------- */
  paymentMethods: ["UPI", "Visa", "Mastercard", "RuPay", "Cash on Delivery"],
};

/* ---------- 8. PRODUCTS (abhi sample hain) ----------
   Aage hum inhe database (Supabase) se jodenge. Tab tak yahin se chalenge.
   tag: "New" ya "Best Seller"                                           */
export const newInProducts = [
  { id: 1, name: "Steel Dinner Set (24 Pcs)", category: "Dinner Set", price: 2499, oldPrice: 3199, image: "/images/product-1.svg", tag: "New" },
  { id: 2, name: "Tamba Water Bottle 1 Litre", category: "Bottle", price: 899, oldPrice: 1199, image: "/images/product-2.svg", tag: "New" },
  { id: 3, name: "Non-Stick Kadhai 3 Litre", category: "Cookware", price: 1299, oldPrice: 1699, image: "/images/product-3.svg", tag: "New" },
  { id: 4, name: "Pital Pooja Thali Set", category: "Pooja", price: 1599, oldPrice: 1999, image: "/images/product-4.svg", tag: "New" },
];

export const bestSellerProducts = [
  { id: 5, name: "Pressure Cooker 5 Litre", category: "Cookware", price: 1899, oldPrice: 2399, image: "/images/product-5.svg", tag: "Best Seller" },
  { id: 6, name: "Steel Tiffin 3 Dabba", category: "Tiffin", price: 749, oldPrice: 999, image: "/images/product-6.svg", tag: "Best Seller" },
  { id: 7, name: "Cutlery Set (24 Pcs)", category: "Cutlery", price: 999, oldPrice: 1299, image: "/images/product-7.svg", tag: "Best Seller" },
  { id: 8, name: "Pital Handi 2 Litre", category: "Cookware", price: 1749, oldPrice: 2099, image: "/images/product-8.svg", tag: "Best Seller" },
];

export const allProducts = [...newInProducts, ...bestSellerProducts];

/* ---------- 9. KAAM KE CHHOTE FUNCTIONS (inhe chhedna nahi hai) ---------- */

// WhatsApp ka seedha link banata hai
export function whatsappLink(message = siteData.whatsappMessage) {
  return `https://wa.me/${siteData.countryCode}${siteData.phone}?text=${encodeURIComponent(message)}`;
}

// 2499 ko "₹2,499" bana deta hai
export function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
