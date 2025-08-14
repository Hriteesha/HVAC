import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function SubUsers() {
  const [subUsers, setSubUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newSubUser, setNewSubUser] = useState({ name: "", email: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    
    setLoading(true);
    setTimeout(() => {
      setSubUsers([
        { id: "su1", name: "John Doe", email: "john@example.com" },
        { id: "su2", name: "Jane Smith", email: "jane@example.com" },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  function handleChange(e) {
    setNewSubUser({ ...newSubUser, [e.target.name]: e.target.value });
  }

  function handleAddSubUser(e) {
    e.preventDefault();
    setError("");
    if (!newSubUser.name.trim() || !newSubUser.email.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newSubUser.email)) {
      setError("Please enter a valid email.");
      return;
    }
    const id = `su${Date.now()}`;
    setSubUsers([...subUsers, { id, ...newSubUser }]);
    setNewSubUser({ name: "", email: "" });
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-xl font-semibold text-purple-700"
        >
          Loading sub users...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 via-white to-purple-50 p-10">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8"
      >
        <h1 className="text-4xl font-extrabold text-purple-700 mb-8">
          👥 Manage Sub Users
        </h1>

        <form onSubmit={handleAddSubUser} className="mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={newSubUser.name}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter sub user name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={newSubUser.email}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              placeholder="Enter sub user email"
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm font-medium">{error}</p>
          )}
          <button
            type="submit"
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-md font-semibold transition-transform transform hover:scale-105"
          >
            Add Sub User
          </button>
        </form>

        <h2 className="text-2xl font-semibold text-purple-800 mb-4">
          Existing Sub Users
        </h2>

        {subUsers.length === 0 ? (
          <p className="text-gray-600">No sub users found.</p>
        ) : (
          <ul className="space-y-4">
            {subUsers.map(({ id, name, email }) => (
              <li
                key={id}
                className="border rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="text-lg font-semibold text-purple-700">{name}</div>
                  <div className="text-sm text-gray-600">{email}</div>
                </div>
                {/* For now no delete/edit actions */}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
}
