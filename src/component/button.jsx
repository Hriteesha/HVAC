// import React from "react";

// export default function Button({ children, className = "", ...props }) {
//   return (
//     <button
//       className={
//         "px-4 py-2 rounded-xl bg-primary text-white font-medium disabled:opacity-50 hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-primary/40 " +
//         className
//       }
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }
import { motion } from "framer-motion";

export default function Button({ children, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
