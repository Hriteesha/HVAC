import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BASE_URL = "http://127.0.0.1:8000";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mob_no: "",
    organization_name: "",
    user_type: ""
  });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const userId = localStorage.getItem("userId");

  async function fetchProfile() {
    const res = await fetch(`${BASE_URL}/profile/getprofile/${userId}`);
    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
    const json = await res.json();
    return json.data || json;
  }

 
  async function updateProfile() {
    const res = await fetch(`${BASE_URL}/profile/update/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    if (!res.ok) throw new Error(`Failed to update: ${res.status}`);
    const json = await res.json();
    return json.data || json;
  }

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      try {
        if (!userId) throw new Error("User not logged in");
        const data = await fetchProfile();
        setProfile(data);
        setFormData({
          name: data.name || "",
          email: data.email || "",
          mob_no: data.mob_no || "",
          organization_name: data.organization_name || "",
          user_type: data.user_type || ""
        });
      } catch (error) {
        console.error("Error loading profile:", error);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100">
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xl font-semibold text-indigo-700"
        >
          Loading profile...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-purple-50 p-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8"
      >
        <h1 className="text-4xl font-extrabold text-indigo-700 mb-6">
          👤 Your Profile
        </h1>

        {editing ? (
          <div className="space-y-4">
            <InputField label="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <InputField label="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <InputField label="Mobile Number" value={formData.mob_no} onChange={(e) => setFormData({ ...formData, mob_no: e.target.value })} />
            {formData.user_type === "business" && (
              <InputField label="Organization" value={formData.organization_name} onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })} />
            )}
            <div className="flex gap-4">
              <button
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md"
                onClick={async () => {
                  try {
                    await updateProfile();
                    setProfile(formData);
                    setEditing(false);
                  } catch (error) {
                    console.error(error);
                  }
                }}
              >
                Save
              </button>
              <button
                className="px-6 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <ProfileField label="Full Name" value={profile.name} />
            <ProfileField label="Email" value={profile.email} />
            <ProfileField label="Mobile Number" value={profile.mob_no} />
            {profile.user_type === "business" && (
              <ProfileField label="Organization" value={profile.organization_name} />
            )}
            <ProfileField label="User Type" value={profile.user_type} />

            <button
              className="mt-10 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

function ProfileField({ label, value }) {
  return (
    <div className="flex justify-between border-b border-gray-200 pb-3">
      <span className="font-medium text-gray-700">{label}</span>
      <span className="text-gray-900 font-semibold">{value}</span>
    </div>
  );
}

function InputField({ label, value, onChange }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <input
        type="text"
        className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring focus:border-indigo-500"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
