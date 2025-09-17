// ProductCheckout.jsx
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm({ currency }) {
  const stripe = useStripe();
  const elements = useElements();
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(19.99);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return alert("Enter email");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/payments/create-payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, currency, customerEmail: email })
      });
      const data = await res.json();
      const clientSecret = data.clientSecret;
      const cardElement = elements.getElement(CardElement);
      const confirm = await stripe.confirmCardPayment(clientSecret, { payment_method: { card: cardElement, billing_details: { email } } });

      if (confirm.error) {
        alert(confirm.error.message);
      } else if (confirm.paymentIntent?.status === "succeeded") {
        alert("Payment succeeded!");
      } else {
        alert("Payment processing: " + confirm.paymentIntent?.status);
      }
    } catch (err) {
      console.error(err);
      alert("Payment error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Email<input value={email} onChange={(e)=>setEmail(e.target.value)} /></label>
      <label>Amount ({currency.toUpperCase()})
        <input type="number" step="0.01" value={amount} onChange={(e)=>setAmount(e.target.value)} />
      </label>
      <div style={{ marginTop: 10 }}>
        <CardElement />
      </div>
      <button type="submit" disabled={!stripe || loading}>{loading ? "Processing..." : `Pay ${amount} ${currency.toUpperCase()}`}</button>
    </form>
  );
}

export default function ProductCheckout() {
  const [currency, setCurrency] = useState("usd");
  return (
    <Elements stripe={stripePromise}>
      <div>
        <h3>Buy Product</h3>
        <select value={currency} onChange={(e)=>setCurrency(e.target.value)}>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
          <option value="gbp">GBP</option>
          <option value="pkr">PKR</option>
        </select>
        <CheckoutForm currency={currency} />
      </div>
    </Elements>
  );
}
