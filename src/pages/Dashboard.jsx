import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useParams } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

import DashboardHeader from "../component/DashboardHeader.jsx";
import DashboardMenu from "../component/DashboardMenu.jsx";
import DashboardCard from "../component/DashboardCard.jsx";

const BASE_URL = "http://127.0.0.1:8000";

export default function DashboardPage() {
  const { userId: paramId } = useParams();
  const [profile, setProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedAppointments, setSelectedAppointments] = useState([]);
  const [userId, setUserId] = useState(paramId || localStorage.getItem("userId"));

  async function fetchProfile(userId) {
    const res = await fetch(`${BASE_URL}/profile/getprofile/${userId}`);
    const json = await res.json();
    return json.data || json;
  }

  async function fetchAppointments(userId) {
    const res = await fetch(`${BASE_URL}/appointment/upcoming/${userId}`);
    const json = await res.json();
    return json.data || json;
  }

  async function fetchPayments(userId) {
    const res = await fetch(`${BASE_URL}/payment/due/${userId}`);
    const json = await res.json();
    return json.data || json;
  }

  async function fetchOffers() {
    const res = await fetch(`${BASE_URL}/offers/getall`);
    const json = await res.json();
    return json.data || json;
  }

  useEffect(() => {
    if (paramId) {
      localStorage.setItem("userId", paramId);
      setUserId(paramId);
    }
  }, [paramId]);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      try {
        if (!userId) throw new Error("User not logged in");
        const [profileData, apptData, paymentData, offerData] = await Promise.all([
          fetchProfile(userId),
          fetchAppointments(userId),
          fetchPayments(userId),
          fetchOffers(),
        ]);

        setProfile(profileData);
        setAppointments(apptData || []);
        setPayments(paymentData || []);
        setOffers(offerData || []);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, [userId]);

  // Prepare dates for highlighting
  const appointmentDates = appointments.map((a) =>
    new Date(a.date).toDateString()
  );

  const tileClassName = ({ date, view }) => {
    if (view === "month" && appointmentDates.includes(date.toDateString())) {
      return "highlight-date";
    }
    return null;
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    const apptsForDate = appointments.filter(
      (a) => new Date(a.date).toDateString() === date.toDateString()
    );
    setSelectedAppointments(apptsForDate);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg font-semibold text-indigo-800"
        >
          Loading dashboard…
        </motion.div>
      </div>
    );
  }

  const isBusiness = profile?.user_type === "business";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <DashboardHeader
        profile={profile}
        onMenuToggle={() => setMenuOpen((s) => !s)}
      />
      <DashboardMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        isBusiness={isBusiness}
        profile={profile}
      />

      <main className="max-w-6xl mx-auto px-6 pt-24 pb-10">
        {/* Calendar Highlight CSS */}
        <style>{`
          .highlight-date {
            background-color: #4f46e5 !important;
            color: white !important;
            border-radius: 50% !important;
          }
          .react-calendar__tile:enabled:hover.highlight-date {
            background-color: #4338ca !important;
          }
        `}</style>

        {/* Appointment Calendar */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <DashboardCard title="📅 Appointment Calendar">
            <div className="flex flex-col lg:flex-row gap-6">
              <Calendar
                onClickDay={handleDateClick}
                tileClassName={tileClassName}
              />
              {selectedDate && (
                <div className="flex-1">
                  <h3 className="font-semibold text-indigo-700">
                    Appointments on {selectedDate.toDateString()}
                  </h3>
                  {selectedAppointments.length > 0 ? (
                    <ul className="space-y-2 mt-2">
                      {selectedAppointments.map((a) => (
                        <li
                          key={a._id}
                          className="p-3 border rounded-lg bg-white shadow-sm"
                        >
                          <div className="font-medium">{a.service_type}</div>
                          <div className="text-sm text-gray-600">
                            {a.time_slot}
                          </div>
                          <div className="text-xs text-gray-500">
                            {a.address}
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500 mt-2">
                      No appointments for this date.
                    </p>
                  )}
                </div>
              )}
            </div>
          </DashboardCard>
        </motion.section>

        {/* Payments & Appointments */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
        >
          <DashboardCard title="💳 Due Payments" className="col-span-1">
            {payments.length > 0 ? (
              payments.map((p) => (
                <div
                  key={p._id}
                  className="flex items-center justify-between py-2 border-b last:border-none"
                >
                  <div>
                    <div className="font-medium">
                      {p.title || "due payment"}
                    </div>
                    <div className="text-sm text-gray-500">₹{p.amount}</div>
                  </div>
                  <button className="px-4 py-1.5 text-sm rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-white font-semibold shadow hover:scale-105 transition-transform">
                    Pay Now
                  </button>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-600">
                You have no due payments currently.
              </div>
            )}
          </DashboardCard>

          <DashboardCard
            title="📅 Upcoming Appointments"
            className="col-span-1 lg:col-span-2"
          >
            {appointments.length > 0 ? (
              <ul className="space-y-3">
                {appointments.map((a) => (
                  <li
                    key={a._id}
                    className="p-3 bg-gradient-to-r from-indigo-50 to-white rounded-xl border hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-indigo-700 font-semibold">
                          {a.service_type || a.title}
                        </div>
                        <div className="text-sm text-gray-600">
                          {new Date(a.date).toLocaleDateString()} •{" "}
                          {a.time_slot || a.slot}
                        </div>
                        <div className="text-xs text-gray-500">{a.address}</div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          a.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : a.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {a.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-gray-600">
                No upcoming appointments
              </div>
            )}
          </DashboardCard>
        </motion.section>

        {/* Offers, Quick Actions, Profile */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
        >
          <DashboardCard title="🎁 Platform Offers">
            {offers.length > 0 ? (
              <div className="space-y-3">
                {offers.slice(0, 3).map((o) => (
                  <div
                    key={o._id || o.id}
                    className="p-3 bg-gradient-to-r from-indigo-100 via-purple-50 to-pink-50 rounded-xl border hover:shadow-lg transition"
                  >
                    <div className="font-semibold text-indigo-700">
                      {o.title || o.name}
                    </div>
                    <div className="text-xs text-gray-600">
                      {o.description}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-gray-600">No offers right now</div>
            )}
          </DashboardCard>

          <DashboardCard title="⚡ Quick Actions">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="/booking/service"
                className="block p-3 rounded-lg border hover:shadow-md text-center bg-white hover:bg-indigo-50 transition"
              >
                Book a Technician Visit
              </a>
              <a
                href={`/quotations/${userId}`}
                className="block p-3 rounded-lg border hover:shadow-md text-center bg-white hover:bg-indigo-50 transition"
              >
                Request for Quotation
              </a>
              <a
                href={`/subscriptions/${userId}`}
                className="block p-3 rounded-lg border hover:shadow-md text-center bg-white hover:bg-indigo-50 transition"
              >
                View Subscriptions
              </a>
              <a
                href={`/contact/${userId}`}
                className="block p-3 rounded-lg border hover:shadow-md text-center bg-white hover:bg-indigo-50 transition"
              >
                Contact
              </a>
            </div>
          </DashboardCard>

          <DashboardCard title="👤 Profile">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border shadow">
                {profile?.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-indigo-100 text-indigo-700 font-bold text-xl">
                    {profile?.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>
              <div>
                <div className="font-semibold">{profile?.name}</div>
                <div className="text-sm text-gray-600">{profile?.email}</div>
                <div className="text-xs text-gray-500">{profile?.mob_no}</div>
              </div>
            </div>
          </DashboardCard>
        </motion.section>
      </main>
    </div>
  );
}
