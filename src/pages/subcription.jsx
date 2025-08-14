// src/pages/Subscriptions.jsx
import React, { useState, useEffect } from "react";

const dummySubscriptions = [
  {
    id: "sub1",
    name: "Basic Plan",
    price: 299,
    duration: "1 Month",
    features: ["2 Service Requests", "Email Support"],
  },
  {
    id: "sub2",
    name: "Standard Plan",
    price: 799,
    duration: "3 Months",
    features: ["5 Service Requests", "Priority Support", "Free Consultation"],
  },
  {
    id: "sub3",
    name: "Premium Plan",
    price: 2499,
    duration: "12 Months",
    features: [
      "Unlimited Service Requests",
      "24/7 Support",
      "Free Annual Maintenance",
      "Discount on Parts",
    ],
  },
];

export default function Subscriptions() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    // Simulate fetching subscription plans (replace with real API call)
    setTimeout(() => setSubscriptions(dummySubscriptions), 800);
  }, []);

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  return (
    <div className="max-w-5xl mx-auto mt-16 p-6 bg-white rounded-lg shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center">
        Choose Your Subscription
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {subscriptions.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">Loading plans...</p>
        ) : (
          subscriptions.map((plan) => {
            const selected = selectedId === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => handleSelect(plan.id)}
                className={`cursor-pointer rounded-xl border p-6 flex flex-col justify-between
                  transition-transform duration-300
                  ${selected ? "border-indigo-600 bg-indigo-50 shadow-lg scale-105" : "border-gray-300 hover:shadow-md hover:scale-105"}
                `}
              >
                <div>
                  <h3 className="text-xl font-semibold text-indigo-800 mb-2">{plan.name}</h3>
                  <p className="text-indigo-700 text-3xl font-bold mb-4">
                    ₹{plan.price}
                    <span className="text-base font-normal text-gray-600"> / {plan.duration}</span>
                  </p>
                  <ul className="mb-4 space-y-1 text-gray-700 list-disc list-inside">
                    {plan.features.map((f, idx) => (
                      <li key={idx}>{f}</li>
                    ))}
                  </ul>
                </div>
                <button
                  className={`w-full py-2 rounded-md font-semibold transition
                    ${selected ? "bg-indigo-700 text-white" : "bg-indigo-200 text-indigo-700 hover:bg-indigo-300"}
                  `}
                >
                  {selected ? "Selected" : "Select Plan"}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
