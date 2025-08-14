import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Booking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    date: "",
    time_slot: "",
    service_type: "",
    address: "",
  });
  const BASE_URL = "http://127.0.0.1:8000";
  const userId = localStorage.getItem("userId");

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/appointment/upcoming/${userId}`);
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : data.appointments || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  const handleBook = async () => {
    if (!formData.date || !formData.time_slot || !formData.service_type || !formData.address) {
      alert("Please fill all fields.");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/appointment/book/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Booking created successfully!");
        setFormData({ date: "", time_slot: "", service_type: "", address: "" });
        fetchBookings();
      } else {
        alert(data.message || "Booking failed");
      }
    } catch (error) {
      console.error("Error creating booking:", error);
      alert("Booking failed due to server error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100">
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xl font-semibold text-indigo-700"
        >
          Loading bookings...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-purple-50 p-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8"
      >
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-8">
          📅 Your Bookings
        </h1>

        {bookings.length === 0 ? (
          <p className="text-gray-600 text-center">No bookings found.</p>
        ) : (
          <ul className="space-y-4">
            {bookings.map((booking) => (
              <li
                key={booking._id}
                className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
              >
                <div>
                  <h2 className="text-lg font-semibold text-indigo-800">
                    {booking.service_type}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {new Date(booking.date).toLocaleDateString()} | {booking.time_slot}
                  </p>
                  <p className="text-xs text-gray-500">{booking.address}</p>
                </div>
                <StatusBadge status={booking.status} />
              </li>
            ))}
          </ul>
        )}

        {/* Booking Form */}
        <h2 className="text-2xl font-bold mt-10 mb-4 text-indigo-700">+ New Booking</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="p-3 border rounded-lg"
          />
          <input
            type="text"
            name="time_slot"
            value={formData.time_slot}
            onChange={handleChange}
            placeholder="Time Slot e.g., 10:00 AM - 11:00 AM"
            className="p-3 border rounded-lg"
          />
          <input
            type="text"
            name="service_type"
            value={formData.service_type}
            onChange={handleChange}
            placeholder="Service Type e.g., AC Repair"
            className="p-3 border rounded-lg"
          />
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="p-3 border rounded-lg"
          />
        </div>
        <button
          onClick={handleBook}
          className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md font-semibold transition-transform transform hover:scale-105"
        >
          Book Appointment
        </button>
      </motion.div>
    </div>
  );
}

function StatusBadge({ status }) {
  let bg, text;

  switch (status) {
    case "confirmed":
      bg = "bg-green-100";
      text = "text-green-800";
      break;
    case "pending":
      bg = "bg-yellow-100";
      text = "text-yellow-800";
      break;
    case "cancelled":
      bg = "bg-red-100";
      text = "text-red-800";
      break;
    default:
      bg = "bg-gray-100";
      text = "text-gray-800";
  }

  return (
    <span className={`${bg} ${text} px-3 py-1 rounded-full text-sm font-semibold`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
