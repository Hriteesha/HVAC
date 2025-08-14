import React, { useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function ForgetPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email");
    try {
      const res = await axios.post(`${BASE_URL}/auth/forgot-password`, { email });
      setMessage(res.data.message || "Check your email for reset instructions");
    } catch (err) {
      setMessage(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md transform hover:-translate-y-2 transition-transform">
        <h1 className="text-2xl font-bold mb-6 text-center text-indigo-700">Forgot Password</h1>

        {message && (
          <p className="mb-4 text-green-600 text-center font-medium">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition-colors"
          >
            Send Reset Link
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-500 text-center">
          Remembered your password?{" "}
          <a href="/login" className="text-indigo-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
