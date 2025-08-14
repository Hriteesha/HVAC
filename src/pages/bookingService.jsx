// src/pages/BookingService.jsx
import React, { useState } from "react";

const BASE_URL = "http://127.0.0.1:8000";

export default function BookingService() {
  const [form, setForm] = useState({
    service_type: "",
    date: "",
    time_slot: "",
    address: "",
    technician_id: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const updateField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    // Basic validation
    if (
      !form.service_type.trim() ||
      !form.date ||
      !form.time_slot.trim() ||
      !form.address.trim() ||
      !form.technician_id.trim()
    ) {
      setErrorMsg("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      // Prepare payload
      // You may need to add user_id if backend requires it
      const payload = {
        service_type: form.service_type,
        date: form.date, // "YYYY-MM-DD" format
        time_slot: form.time_slot,
        address: form.address,
        technician_id: form.technician_id,
      };

      const res = await fetch(`${BASE_URL}/appointment/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to book service");
      }

    //   const data = await res.json();
      setSuccessMsg("Booking created successfully!");
      setForm({
        service_type: "",
        date: "",
        time_slot: "",
        address: "",
        technician_id: "",
      });
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-16 p-8 bg-white rounded-xl shadow border border-gray-200">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
        Book a Service
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-semibold mb-1 text-gray-700">
            Service Type <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Floor,kitchen deep cleaning"
            value={form.service_type}
            onChange={(e) => updateField("service_type", e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-700">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-700">
            Time Slot <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. 2:00 am - 3:00 am"
            value={form.time_slot}
            onChange={(e) => updateField("time_slot", e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-700">
            Address <span className="text-red-500">*</span>
          </label>
          <textarea
            placeholder="Enter address"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
            rows={3}
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1 text-gray-700">
            Technician ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter technician ID"
            value={form.technician_id}
            onChange={(e) => updateField("technician_id", e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        {errorMsg && (
          <div className="text-red-600 font-semibold">{errorMsg}</div>
        )}
        {successMsg && (
          <div className="text-green-600 font-semibold">{successMsg}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-md transition"
        >
          {loading ? "Booking..." : "Book Service"}
        </button>
      </form>
    </div>
  );
}
