import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function HomeDashboard() {
  const { userId } = useParams();
  const [appointments, setAppointments] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [showAllPackages, setShowAllPackages] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      setError("User ID is required to load dashboard data");
      setLoading(false);
      return;
    }
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const [apptsRes, subsRes] = await Promise.all([
          api.get(`/appointment/upcoming?userId=${userId}`),
          api.get("/subscription/getall"),
        ]);

        setAppointments(apptsRes.data.data || []);

        const activeSubs = (subsRes.data || []).filter(
          (sub) => sub.status === "active" || !sub.status
        );

        if (activeSubs.length > 0) {
          setSubscriptions(activeSubs);
          setShowAllPackages(false);
        } else {
          setSubscriptions(subsRes.data || []);
          setShowAllPackages(true);
        }
      } catch (e) {
        setError("Failed to load dashboard data: " + (e.message || "Unknown error"));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [userId]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold animate-pulse text-blue-600">
        Loading dashboard...
      </div>
    );

  if (error)
    return (
      <div className="text-red-600 font-semibold text-center mt-10 animate-fadeIn">
        {error}
      </div>
    );

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fadeIn">
      <h1 className="text-4xl font-extrabold mb-8 text-gradient bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500">
        Welcome back!
      </h1>

      {/* Due Payments */}
      <section className="mb-10 p-6 bg-yellow-100 rounded-lg shadow-md border border-yellow-300 hover:shadow-xl transition-shadow duration-300 animate-slideInUp">
        <h2 className="text-2xl font-semibold mb-3">Due Payments</h2>
        <p className="text-yellow-800 font-medium">You have no due payments currently.</p>
      </section>

      {/* Upcoming Appointments */}
      <section className="mb-10 animate-slideInUp delay-100">
        <h2 className="text-2xl font-semibold mb-5 border-b border-gray-300 pb-2">
          Upcoming Appointments
        </h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500 italic">No upcoming appointments</p>
        ) : (
          <ul className="space-y-4">
            {appointments.map((appt) => (
              <li
                key={appt._id}
                className="p-5 border rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 bg-white"
              >
                <div className="mb-2 text-indigo-700 font-semibold text-lg">
                  {appt.service_type}
                </div>
                <div className="text-gray-700">
                  <strong>Date:</strong>{" "}
                  {new Date(appt.date).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="text-gray-700">
                  <strong>Time Slot:</strong> {appt.time_slot}
                </div>
                <div className="text-gray-700">
                  <strong>Address:</strong> {appt.address}
                </div>
                <div
                  className={`mt-2 inline-block px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      appt.status === "pending"
                        ? "bg-yellow-200 text-yellow-800"
                        : appt.status === "confirmed"
                        ? "bg-green-200 text-green-800"
                        : "bg-gray-200 text-gray-800"
                    }`}
                >
                  {appt.status}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Subscriptions / Packages */}
      <section className="animate-slideInUp delay-200">
        <h2 className="text-2xl font-semibold mb-5 border-b border-gray-300 pb-2">
          {showAllPackages
            ? "Your Active Subscriptions"
            : "Available Subscription Packages"}                                     
        </h2>
        {subscriptions.length === 0 ? (
          <p className="text-gray-500 italic">
            {showAllPackages
              ? "No packages available."
              : "No active subscriptions found."}
          </p>
        ) : (
          <ul className="space-y-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {subscriptions.map((sub) => (
              <li
                key={sub._id}
                className="p-6 bg-gradient-to-tr from-indigo-100 to-purple-200 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <h3 className="text-xl font-bold mb-3 text-indigo-900">
                  {sub.package_name || sub.name}
                </h3>
                <p className="mb-2 font-semibold text-purple-800">₹{sub.price}</p>
                <p className="mb-3 text-gray-800">{sub.description}</p>
                <div className="mb-2 font-semibold">
                  Services Included:
                  <ul className="list-disc list-inside ml-5 mt-1 text-gray-700">
                    {sub.servicesincluded && sub.servicesincluded.length > 0 ? (
                      sub.servicesincluded.map((service, idx) => (
                        <li key={idx}>{service}</li>
                      ))
                    ) : (
                      <li>No services listed</li>
                    )}
                  </ul>
                </div>
                <p className="italic text-sm text-gray-600">
                  {sub.service_per_year} services per year
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Quick Actions */}
      <div className="mt-10 flex gap-6 justify-center">
        <button
          onClick={() => navigate("/booking/service")}
          className="bg-indigo-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-indigo-700 active:scale-95 transform transition-all duration-200"
        >
          Book Service
        </button>
        <button
          onClick={() => navigate("/subscription/packages")}
          className="bg-purple-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-purple-700 active:scale-95 transform transition-all duration-200"
        >
          View All Packages
        </button>
      </div>

      {/* Extra styles for animations */}
      <style>{`
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease forwards;
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideInUp {
          animation: slideInUp 0.8s ease forwards;
        }
      `}</style>
    </div>
  );
}
