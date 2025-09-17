import React, { useState } from "react";

export default function InvoiceHistory() {
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    if (!email) return alert("Enter email");
    const res = await fetch(`${process.env.REACT_APP_API_URL}/api/orders/by-email/${encodeURIComponent(email)}`);
    const data = await res.json();
    setOrders(data.orders || []);
  };

  return (
    <div>
      <h3>Invoice / Orders</h3>
      <input placeholder="your email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button onClick={loadOrders}>Load</button>
      <ul>
        {orders.map(o => (
          <li key={o._id}>
            {new Date(o.createdAt).toLocaleString()} — {o.amount} {o.currency} — {o.status}
            {/* If you want to download invoice, you can add an API that returns PDF buffer by order id */}
          </li>
        ))}
      </ul>
    </div>
  );
}
