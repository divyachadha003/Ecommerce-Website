/* =====================================================================
   Marquee.js  --  Left se right apne aap chalne wala banner
   Shabd data/siteData.js ke "marqueeWords" se aate hain.
   ===================================================================== */

import { siteData } from "../data/siteData";

export default function Marquee() {
  // Shabdon ko do baar likha hai taaki banner beech mein khali na dikhe
  const words = [...siteData.marqueeWords, ...siteData.marqueeWords];

  return (
    <section className="marquee" aria-label="Humari khaasiyat">
      <div className="marquee-track">
        {words.map((word, index) => (
          <span key={index} className="marquee-item">
            {word}
            <span className="marquee-dot" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
