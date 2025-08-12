import React from "react";

export default function Input({ label, id, ...props }) {
  return (
    <div className="mb-4">
      {label && <label htmlFor={id} className="block text-sm mb-1">{label}</label>}
      <input
        id={id}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30"
        {...props}
      />
    </div>
  );
}
