import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const services = [
  "AC Installation",
  "AC Repair",
  "Maintenance",
  "Cleaning",
];

export default function BookingStep1({ bookingData, setBookingData }) {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(bookingData.service_type || "");

  const handleNext = () => {
    if (!selectedService) {
      alert("Please select a service type");
      return;
    }
    setBookingData({ ...bookingData, service_type: selectedService });
    navigate("/booking/address");
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Select Service Type</h2>
      <div className="grid grid-cols-2 gap-4">
        {services.map((service) => (
          <button
            key={service}
            onClick={() => setSelectedService(service)}
            className={`p-4 border rounded-lg text-center font-semibold ${
              selectedService === service ? "bg-purple-600 text-white" : "hover:bg-purple-100"
            }`}
          >
            {service}
          </button>
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <button
          onClick={handleNext}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
