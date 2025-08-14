// src/pages/Notification.jsx
import React, { useEffect, useState } from "react";

const dummyNotifications = [
  {
    id: "n1",
    title: "Appointment Confirmed",
    message: "Your appointment on 15 Aug has been confirmed.",
    date: "2025-08-10T10:00:00Z",
    read: false,
  },
  {
    id: "n2",
    title: "Payment Due Reminder",
    message: "You have a payment due of ₹1200 by 20 Aug.",
    date: "2025-08-09T08:30:00Z",
    read: true,
  },
  {
    id: "n3",
    title: "New Offer Available!",
    message: "Get 20% off on your next subscription.",
    date: "2025-08-08T12:00:00Z",
    read: false,
  },
];

export default function Notification() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Simulate fetch
    setTimeout(() => {
      setNotifications(dummyNotifications);
    }, 600);
  }, []);

  const toggleReadStatus = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n
      )
    );
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (notifications.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500 text-lg">
        No notifications yet.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold mb-6 text-indigo-700 text-center">
        Notifications
      </h1>
      <ul className="divide-y divide-gray-200">
        {notifications.map(({ id, title, message, date, read }) => (
          <li
            key={id}
            onClick={() => toggleReadStatus(id)}
            className={`cursor-pointer p-4 transition-colors rounded-lg mb-2 ${
              read
                ? "bg-gray-50 hover:bg-gray-100"
                : "bg-indigo-100 hover:bg-indigo-200 font-semibold shadow-md"
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg">{title}</h2>
              <span
                className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
                  read ? "bg-gray-300 text-gray-700" : "bg-indigo-600 text-white"
                }`}
              >
                {read ? "Read" : "Unread"}
              </span>
            </div>
            <p className="text-gray-700 mt-1">{message}</p>
            <div className="text-xs text-gray-500 mt-2">{formatDate(date)}</div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-gray-400 italic">
        Click a notification to toggle read/unread status.
      </p>
    </div>
  );
}
