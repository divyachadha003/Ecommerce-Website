/* =====================================================================
   siteData.js  --  WEBSITE KA SARA CONTENT YAHIN SE BADLEGA
   ---------------------------------------------------------------------
   Naam, phone number, address, Instagram, video, banner, founders ...
   sab kuch sirf isi file mein badalna hai.
   (Products aur categories alag file mein hain: data/products.js)
   Baaki files ko chhedne ki zaroorat nahi.
   ===================================================================== */

export const siteData = {
  /* ---------- 1. DUKAAN KI BASIC DETAIL ---------- */
  shopName: "Chimanlal Bartan Store",
  shortName: "CBS", // logo ke circle mein jo bada likha dikhta hai
  tagline: "Quality utensils for every corner of your home",

  /* ---------- 2. CONTACT DETAIL ---------- */
  phone: "7009285426", // 10 digit number
  countryCode: "91", // India ka code
  whatsappMessage: "Hello! I would like some information from Chimanlal Bartan Store.",
  instagram: "https://www.instagram.com/YOUR_INSTAGRAM_ID", // <-- apni ID dalein
  email: "yourshop@example.com", // <-- apna email dalein
  address: [
    "Shop No. __, Main Bazaar", // <-- apna poora address dalein
    "Your City, State - PIN Code",
  ],
  timings: "10:00 AM to 8:00 PM (Monday - Sunday)",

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
     Ye shabd right se left chalte rahenge.                         */
  marqueeWords: [
    "Steel Utensils",
    "Brass Cookware",
    "Copper Bottles",
    "Non-Stick Cookware",
    "Pooja Thali Sets",
    "Dinner Sets",
    "Pressure Cookers",
    "Wedding Gift Sets",
    "Tiffin & Lunch Boxes",
    "Best Price Guarantee",
  ],

  /* ---------- 5. DUKAAN KE BARE MEIN (About Us page) ---------- */
  about: {
    heading: "Our Story",
    paragraphs: [
      "Chimanlal Bartan Store is a family-run shop that has been bringing good, long-lasting utensils to homes for many years. Our goal is simple: the right utensils for your kitchen, at the right price.",
      "We offer a wide range of steel, brass, copper, aluminium and non-stick utensils. From everyday use to wedding gift sets, you will find everything under one roof.",
      "We believe in quality, so every utensil is carefully checked before it reaches you. Your trust is our biggest earning.",
    ],
    values: [
      { title: "Assured Quality", text: "Every utensil is carefully checked before it is sold." },
      { title: "Fair Prices", text: "Straight from the shop, with no unnecessary extra costs." },
      { title: "Trusted Service", text: "If you are not happy, we are always ready to help." },
    ],
  },

  /* ---------- 6. FOUNDERS (Home aur About dono page par dikhte hain) ----------
     Photo lagane ka tareeka:
     1) Photo ko "public/images/" folder mein daalein (jaise founder1.jpg)
     2) Neeche photo: "/images/founder1.jpg" likh dein                   */
  founders: [
    { name: "Founder Name 1", role: "Founder", photo: "/images/founder-1.svg" },
    { name: "Founder Name 2", role: "Founder", photo: "/images/founder-2.svg" },
    { name: "Founder Name 3", role: "Founder", photo: "/images/founder-3.svg" },
  ],

  /* ---------- 7. PAYMENT KE TAREEKE (Footer mein dikhte hain) ---------- */
  paymentMethods: ["UPI", "Visa", "Mastercard", "RuPay", "Cash on Delivery"],
};

/* ---------- 8. KAAM KE CHHOTE FUNCTIONS (inhe chhedna nahi hai) ---------- */

// WhatsApp ka seedha link banata hai
export function whatsappLink(message = siteData.whatsappMessage) {
  return `https://wa.me/${siteData.countryCode}${siteData.phone}?text=${encodeURIComponent(message)}`;
}

// 2499 ko "₹2,499" bana deta hai
export function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
