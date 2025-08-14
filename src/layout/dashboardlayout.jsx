// src/layouts/DashboardLayout.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import DashboardHeader from "../component/DashboardHeader.jsx";
import DashboardMenu from "../component/DashboardMenu.jsx";

export default function DashboardLayout({ children }) {
  const { userId } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const [isBusiness, setIsBusiness] = useState(false);

  const BASE_URL = "http://localhost:8000";

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${BASE_URL}/profile/getprofile/${userId}`);
        const data = await res.json();
        if (!data.error) {
          setProfile(data);
          // If your profile API contains a business flag, set it here:
          setIsBusiness(data?.isBusiness || false);
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };
    if (userId) fetchProfile();
  }, [userId]);

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading profile...
      </div>
    );
  }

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
      <main className="max-w-6xl mx-auto p-4">{children}</main>
    </div>
  );
}
