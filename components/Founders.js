/* =====================================================================
   Founders.js  --  3 founders ki gol photo
   Home page aur About Us page, dono par yahi dikhta hai.
   Photo aur naam data/siteData.js ke "founders" mein badlein.
   ===================================================================== */

import { siteData } from "../data/siteData";

export default function Founders() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Humare Founders</h2>
        <p className="section-sub">Jinki mehnat se ye dukaan bani</p>

        <div className="founders">
          {siteData.founders.map((person) => (
            <div key={person.name} className="founder">
              <div className="founder-photo">
                <img src={person.photo} alt={person.name} loading="lazy" />
              </div>
              <h3>{person.name}</h3>
              <p>{person.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
