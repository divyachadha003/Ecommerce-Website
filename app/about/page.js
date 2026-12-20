/* =====================================================================
   about/page.js  --  "About Us" page  (address: /about)
   Text data/siteData.js ke "about" se aata hai.
   ===================================================================== */

import Founders from "../../components/Founders";
import { siteData, whatsappLink } from "../../data/siteData";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  const { heading, paragraphs, values } = siteData.about;

  return (
    <>
      {/* ---------- 1. PAGE KA HEADING ---------- */}
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">{siteData.shopName}</p>
          <h1>{heading}</h1>
        </div>
      </section>

      {/* ---------- 2. DUKAAN KE BARE MEIN ---------- */}
      <section className="section">
        <div className="container narrow">
          {paragraphs.map((text, index) => (
            <p key={index} className="about-text">{text}</p>
          ))}
        </div>
      </section>

      {/* ---------- 3. HUMARI KHAASIYAT ---------- */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Hum Kyun Khaas Hain</h2>
          <div className="values">
            {values.map((item) => (
              <div key={item.title} className="value-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 4. FOUNDERS (home jaisa hi) ---------- */}
      <Founders />

      {/* ---------- 5. WHATSAPP BUTTON ---------- */}
      <section className="section cta">
        <div className="container">
          <h2 className="section-title">Kuch poochhna hai?</h2>
          <a className="btn btn-solid" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp par baat karein
          </a>
        </div>
      </section>
    </>
  );
}
