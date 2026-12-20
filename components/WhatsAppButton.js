/* =====================================================================
   WhatsAppButton.js  --  Neeche kone mein tairta hua WhatsApp icon
   - Scroll karne par bhi screen par wahin rehta hai
   - Halka sa upar-neeche hilta rehta hai
   - Click karte hi seedha WhatsApp chat khulti hai
   ===================================================================== */

import { whatsappLink } from "../data/siteData";
import { WhatsAppIcon } from "./Icons";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp par chat karein"
      title="WhatsApp par chat karein"
    >
      <WhatsAppIcon size={34} />
    </a>
  );
}
