/* =====================================================================
   OrderTracker.js  --  Order kaha tak pahuncha, uski patti
   Customer ke "My Orders" aur Admin Panel, dono mein use hota hai.
   ===================================================================== */

export const STATUS_LABELS = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export const PAYMENT_LABELS = {
  pending: "Payment Pending",
  paid: "Paid",
  failed: "Payment Failed",
  refunded: "Refunded",
};

const STEPS = ["placed", "confirmed", "packed", "shipped", "out_for_delivery", "delivered"];

export default function OrderTracker({ status }) {
  if (status === "cancelled") {
    return <p className="track-cancelled">This order was cancelled.</p>;
  }
  const current = STEPS.indexOf(status);
  return (
    <ol className="track" aria-label="Order progress">
      {STEPS.map((step, i) => (
        <li key={step} className={i < current ? "done" : i === current ? "now" : ""}>
          <span className="track-dot">{i <= current ? "✓" : ""}</span>
          <span className="track-label">{STATUS_LABELS[step]}</span>
        </li>
      ))}
    </ol>
  );
}
