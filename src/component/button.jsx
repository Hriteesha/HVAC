import React from "react";

export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={
        "px-4 py-2 rounded-xl bg-primary text-white font-medium disabled:opacity-50 hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-primary/40 " +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
