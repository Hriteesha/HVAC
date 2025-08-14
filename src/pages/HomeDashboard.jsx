import React from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom"; 
function HomeDashboard() {
  const navigate = useNavigate();
  const { userId } = useParams();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center px-4"
    >
      <h1 className="text-5xl font-extrabold text-indigo-800 mb-4 drop-shadow-lg">
        Welcome to Your Dashboard
      </h1>
      <p className="max-w-xl text-center text-indigo-700 text-lg sm:text-xl mb-8">
        Manage your bookings, subscriptions, payments, and more — all in one
        place.
      </p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="px-8 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
        onClick={() => navigate(`/dashboard/${userId}`)}
      >
        Get Started
      </motion.button>
    </motion.div>
  );
}

export default HomeDashboard;
