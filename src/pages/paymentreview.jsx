import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function PaymentReview() {
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    axios.get(`${BASE_URL}/booking/paymentReview`).then(res => setPayment(res.data));
  }, []);

  if (!payment) return <p>Loading payment details...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Payment Review</h1>
      <div className="bg-white p-4 rounded shadow space-y-2">
        <p><strong>Service Charges:</strong> ₹{payment.serviceCharges}</p>
        <p><strong>Discount:</strong> ₹{payment.discount}</p>
        <p><strong>Total:</strong> ₹{payment.totalAmount}</p>
      </div>
      <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
        Proceed to Payment
      </button>
    </div>
  );
}
