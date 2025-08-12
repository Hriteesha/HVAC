import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function BookingStep2({ userId, bookingData, setBookingData }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newAddress, setNewAddress] = useState("");
  const [selectedAddress, setSelectedAddress] = useState(bookingData.address || "");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAddresses() {
      try {
        setLoading(true);
        const res = await api.get(`/user/addresses?userId=${userId}`);
        setAddresses(res.data.addresses || []);
      } catch {
        setAddresses([]);
      } finally {
        setLoading(false);
      }
    }
    fetchAddresses();
  }, [userId]);

  const handleAddNew = () => {
    if (!newAddress.trim()) return alert("Please enter an address");
    setAddresses([...addresses, newAddress]);
    setSelectedAddress(newAddress);
    setNewAddress("");
  };

  const handleNext = () => {
    if (!selectedAddress) {
      alert("Please select or add an address");
      return;
    }
    setBookingData({ ...bookingData, address: selectedAddress });
    navigate("/booking/slot");
  };

  if (loading) return <div>Loading addresses...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Select Address</h2>
      {addresses.length === 0 ? (
        <p>No saved addresses found. Add one below.</p>
      ) : (
        <ul className="mb-4 space-y-2">
          {addresses.map((addr, i) => (
            <li key={i}>
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="address"
                  value={addr}
                  checked={selectedAddress === addr}
                  onChange={() => setSelectedAddress(addr)}
                  className="mr-2"
                />
                {addr}
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="mb-4">
        <input
          type="text"
          placeholder="Add new address"
          value={newAddress}
          onChange={(e) => setNewAddress(e.target.value)}
          className="w-full border rounded p-2"
        />
        <button
          onClick={handleAddNew}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Address
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/booking/service")}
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
