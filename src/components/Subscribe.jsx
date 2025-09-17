// Subscribe.jsx
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  // Price IDs must be created in Stripe Dashboard: price_monthly, price_yearly
  const priceMonthly = process.env.REACT_APP_STRIPE_PRICE_MONTHLY; // e.g. price_...
  const priceYearly = process.env.REACT_APP_STRIPE_PRICE_YEARLY;

  const createSession = async (priceId) => {
    if (!email) return alert("Enter email");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/payments/create-subscription-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId,
          customer_email: email,
          success_url: window.location.origin + "/success",
          cancel_url: window.location.origin + "/cancel"
        })
      });
      const { sessionId } = await res.json();
      const stripe = await stripePromise;
      await stripe.redirectToCheckout({ sessionId });
    } catch (err) {
      console.error(err);
      alert("Failed to create subscription session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Subscribe</h3>
      <input placeholder="your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
      <div style={{ marginTop: 8 }}>
        <button onClick={()=>createSession(priceMonthly)} disabled={loading || !priceMonthly}>Subscribe Monthly</button>
        <button onClick={()=>createSession(priceYearly)} disabled={loading || !priceYearly}>Subscribe Yearly</button>
      </div>
    </div>
  );
}
