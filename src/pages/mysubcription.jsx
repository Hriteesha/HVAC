// src/pages/MySubscription.jsx
import React, { useEffect, useState } from "react";

const dummyActiveSubscription = {
  id: "sub2",
  name: "Standard Plan",
  price: 799,
  duration: "3 Months",
  features: [
    "5 Service Requests",
    "Priority Support",
    "Free Consultation",
  ],
  startDate: "2024-05-01T00:00:00Z",
  expiryDate: "2024-08-01T00:00:00Z",
  status: "active", // could be active, expired, cancelled
};

export default function MySubscription() {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching active subscription info
    setTimeout(() => {
      setSubscription(dummyActiveSubscription);
      setLoading(false);
    }, 800);
  }, []);

  const handleCancel = () => {
    alert("Subscription cancelled! (Simulated)");
    setSubscription({ ...subscription, status: "cancelled" });
  };

  const handleRenew = () => {
    alert("Subscription renewed! (Simulated)");
    setSubscription({ ...subscription, status: "active" });
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading subscription details...</p>
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500 text-lg">No active subscription found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6 text-center">
        My Subscription
      </h1>

      <div className="mb-6 p-6 border rounded-lg bg-indigo-50">
        <h2 className="text-2xl font-semibold text-indigo-900 mb-2">{subscription.name}</h2>
        <p className="text-indigo-800 text-xl font-bold mb-4">
          ₹{subscription.price} / {subscription.duration}
        </p>
        <ul className="list-disc list-inside text-indigo-700 mb-4">
          {subscription.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>

        <div className="text-indigo-700 text-sm font-medium">
          <p>
            <span className="font-semibold">Start Date:</span>{" "}
            {formatDate(subscription.startDate)}
          </p>
          <p>
            <span className="font-semibold">Expiry Date:</span>{" "}
            {formatDate(subscription.expiryDate)}
          </p>
          <p>
            <span className="font-semibold">Status:</span>{" "}
            <span
              className={`px-2 py-1 rounded-full font-semibold ${
                subscription.status === "active"
                  ? "bg-green-200 text-green-800"
                  : subscription.status === "cancelled"
                  ? "bg-red-200 text-red-800"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
            </span>
          </p>
        </div>
      </div>

      <div className="flex justify-center gap-6">
        {subscription.status === "active" && (
          <button
            onClick={handleCancel}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Cancel Subscription
          </button>
        )}
        {(subscription.status === "cancelled" || subscription.status === "expired") && (
          <button
            onClick={handleRenew}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Renew Subscription
          </button>
        )}
      </div>
    </div>
  );
}
