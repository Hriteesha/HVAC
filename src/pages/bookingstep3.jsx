import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import api from "../api/axios";

const timeSlots = [
  "9:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM",
];

export default function BookingStep3({ bookingData, setBookingData }) {
  const [date, setDate] = useState(bookingData.date ? bookingData.date.slice(0, 10) : "");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(bookingData.time_slot || "");
  const navigate = useNavigate();

  const handleNext = () => {
    if (!date) {
      alert("Please select a date");
      return;
    }
    if (!selectedTimeSlot) {
      alert("Please select a time slot");
      return;
    }
    setBookingData({ ...bookingData, date, time_slot: selectedTimeSlot });
    navigate("/booking/review");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Select Date & Time Slot</h2>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border rounded p-2 mb-4"
        min={new Date().toISOString().split("T")[0]}
      />

      <div className="grid grid-cols-2 gap-3 mb-6">
        {timeSlots.map((slot) => (
          <button
            key={slot}
            onClick={() => setSelectedTimeSlot(slot)}
            className={`p-3 rounded border font-semibold ${
              selectedTimeSlot === slot ? "bg-purple-600 text-white" : "hover:bg-purple-100"
            }`}
          >
            {slot}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/booking/address")}
          className="px-6 py-3 border rounded hover:bg-gray-100"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="px-6 py-3 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}
