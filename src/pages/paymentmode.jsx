import React, { useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function PaymentMode() {
  const [mode, setMode] = useState("");

  const handlePayment = () => {
    if (!mode) return alert("Please select a payment mode");
    axios.post(`${BASE_URL}/booking/payment`, { mode })
      .then(res => alert("Payment successful!"));
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Select Payment Mode</h1>
      <div className="space-y-3">
        {["UPI", "Credit Card", "Debit Card", "Cash on Service"].map(m => (
          <label key={m} className="flex items-center space-x-2">
            <input type="radio" name="payment" value={m} onChange={(e) => setMode(e.target.value)} />
            <span>{m}</span>
          </label>
        ))}
      </div>
      <button onClick={handlePayment} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
        Pay Now
      </button>
    </div>
  );
}
