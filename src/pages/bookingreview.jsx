import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function BookingReview() {
  const userId = localStorage.getItem("userId"); 
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Fetch all bookings for the user
  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/booking/user/${userId}`);
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Select a booking to view details
  const handleSelect = (booking) => setSelectedBooking(booking);

  // Update a booking (status or technicianRating)
  const handleUpdate = async (bookingId, updatedData) => {
    try {
      await axios.put(`${BASE_URL}/booking/update/${userId}/${bookingId}`, updatedData);
      fetchBookings();
      alert("Booking updated!");
    } catch (err) {
      console.error(err);
      alert("Failed to update booking");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-indigo-700">Booking Review</h1>

      {/* Existing Bookings */}
      <ul className="space-y-3 mb-6">
        {bookings.map((booking) => (
          <li
            key={booking._id}
            className={`p-3 border rounded cursor-pointer flex justify-between items-center ${
              selectedBooking?._id === booking._id ? "bg-indigo-100" : "bg-white"
            }`}
            onClick={() => handleSelect(booking)}
          >
            <div>
              {booking.serviceType} - {new Date(booking.date).toLocaleString()}  
              <br />
              Status: {booking.status} 
              {booking.technicianRating && <> | Rating: {booking.technicianRating}</>}
            </div>
            <div className="space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleUpdate(booking._id, { status: "completed", technicianRating: 5 });
                }}
                className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
              >
                Complete & Rate
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Selected Booking Details */}
      {selectedBooking && (
        <div className="bg-white p-4 rounded shadow mb-6 space-y-2">
          <p><strong>Service:</strong> {selectedBooking.serviceType}</p>
          <p><strong>Date:</strong> {new Date(selectedBooking.date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> {new Date(selectedBooking.date).toLocaleTimeString()}</p>
          <p><strong>Address:</strong> {selectedBooking.addressId?.street}, {selectedBooking.addressId?.city}</p>
          <p><strong>Status:</strong> {selectedBooking.status}</p>
          <p><strong>Technician Rating:</strong> {selectedBooking.technicianRating || "Not rated"}</p>
        </div>
      )}
    </div>
  );
}
