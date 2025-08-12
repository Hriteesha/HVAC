import React from "react";

export default function Logo({ className = "h-8 w-auto" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div style={{background:'#1266F1'}} className="h-8 w-8 rounded-md flex items-center justify-center text-white font-bold">HV</div>
      <span className="text-lg font-semibold">HVAC</span>
    </div>
  );
}
