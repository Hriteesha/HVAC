// src/component/DashboardCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function DashboardCard({ title, children, className, cta }) {
  return (
    <motion.div
      whileHover={{ translateY: -6 }}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`bg-white rounded-2xl shadow-md p-6 ${className || ""}`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-lg">{title}</h3>
        {cta && <div>{cta}</div>}
      </div>
      <div>{children}</div>
    </motion.div>
  );
}
