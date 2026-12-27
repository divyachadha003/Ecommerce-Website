/* =====================================================================
   layout.js  --  Har page ka common dhaancha
   Navbar sabse upar, Footer sabse neeche, WhatsApp icon tairta hua.
   Beech mein har page ka apna content ("children") aata hai.
   ===================================================================== */

import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { ShopProvider } from "../components/ShopProvider";
import { siteData } from "../data/siteData";

// Browser tab mein dikhne wala naam aur Google ke liye description
export const metadata = {
  title: {
    default: `${siteData.shopName} | Steel, Brass and Copper Utensils`,
    template: `%s | ${siteData.shopName}`,
  },
  description: `${siteData.shopName} - a wide range of steel, brass, copper and non-stick utensils at fair prices.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        {/* Website ke fonts (Google Fonts) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>
        {/* ShopProvider: cart aur wishlist sabhi pages mein share karta hai */}
        <ShopProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </ShopProvider>
      </body>
    </html>
  );
}
