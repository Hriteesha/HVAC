import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function CouponList() {
  const [coupons, setCoupons] = useState([]);
  const [message, setMessage] = useState(null);

  // Fetch all coupons on page load
  useEffect(() => {
    axios
      .get(`${BASE_URL}/cupon/getall`)
      .then((res) => {
        if (res.data.success) {
          setCoupons(res.data.data);
        }
      })
      .catch((err) => {
        console.error("Error fetching coupons:", err);
      });
  }, []);

  // Apply coupon handler
  const applyCoupon = async (code) => {
    try {
      const res = await axios.post(`${BASE_URL}/cupon/validate`, { code });
      if (res.data.success) {
        setMessage(`✅ Coupon Applied: ${res.data.data.code}`);
      } else {
        setMessage(`❌ ${res.data.message}`);
      }
    } catch (err) {
      setMessage(`❌ Invalid coupon`);
    }
    // Hide message after 3s
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-indigo-700">
        🎟 Available Coupons
      </h1>

      {message && (
        <div className="mb-4 p-3 rounded bg-yellow-100 text-yellow-800">
          {message}
        </div>
      )}

      {coupons.length === 0 ? (
        <p className="text-gray-500">No coupons available.</p>
      ) : (
        <ul className="space-y-3">
          {coupons.map((c) => (
            <li
              key={c._id}
              className="p-4 border rounded-lg bg-white shadow-sm flex justify-between items-center"
            >
              <div>
                <span className="font-semibold text-gray-800">{c.code}</span>{" "}
                <span className="text-sm text-gray-500">
                  {c.discountType === "percentage"
                    ? `${c.discountValue}% off`
                    : `₹${c.discountValue} off`}
                </span>
                {c.expiryDate && (
                  <div className="text-xs text-gray-400">
                    Expires on: {new Date(c.expiryDate).toLocaleDateString()}
                  </div>
                )}
              </div>
              <button
                onClick={() => applyCoupon(c.code)}
                className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
              >
                Apply
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
