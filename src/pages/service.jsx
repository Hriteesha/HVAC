import React, { useEffect, useState } from "react";

const BASE_URL = "http://127.0.0.1:8000"; // Your backend URL

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

useEffect(() => {
  async function fetchServices() {
    try {
      const res = await fetch(`${BASE_URL}/service/getall`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const json = await res.json();
      setServices(json.data || []);
    } catch (err) {
      console.error(err);
    }
  }
  fetchServices();
}, []);


  return (
    <div className="max-w-6xl mx-auto px-6 py-10 bg-gradient-to-tr from-indigo-50 via-white to-purple-50 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-indigo-700 drop-shadow-md">
        Our Services
      </h1>

      {loading && (
        <div className="text-center text-indigo-600 font-semibold animate-pulse">
          Loading...
        </div>
      )}

      {error && (
        <div className="text-center text-red-600 font-semibold">{error}</div>
      )}

      {!loading && !error && services.length === 0 && (
        <div className="text-center text-gray-600">No services available.</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service._id || service.id}
            className="bg-white rounded-xl shadow-md p-6 cursor-pointer transform transition duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
          >
            <h2 className="text-2xl font-semibold text-indigo-800 mb-3">
              {service.name || service.title}
            </h2>
            <p className="text-gray-700 mb-5">{service.description}</p>
            <div className="text-indigo-700 font-bold text-lg">
              ₹{service.price?.toFixed(2) || "N/A"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
