
import React from "react";
import { FiMenu } from "react-icons/fi";
import { motion } from "framer-motion";

export default function DashboardHeader({ profile, onMenuToggle }) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-600 text-white p-4 rounded-b-2xl shadow-lg"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20"
            aria-label="menu"
          >
            <FiMenu size={22} />
          </button>

          <div>
            <h2 className="text-lg font-bold">Welcome back</h2>
            <p className="text-sm opacity-90">Book service & manage subscriptions</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right mr-2">
            <div className="text-sm font-medium">{profile?.name || "User Name"}</div>
            <div className="text-xs opacity-80">{profile?.email || ""}</div>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-white/30 flex items-center justify-center text-indigo-900 font-bold">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : "U"}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
