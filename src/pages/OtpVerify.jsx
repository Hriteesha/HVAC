import React, { useState } from "react";
import axios from "axios";  // or your configured axios instance
import { useNavigate } from "react-router-dom";

export default function OtpVerification({ userId }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(null);
  const [loadingSend, setLoadingSend] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const navigate = useNavigate();

  const BASE_URL = "http://localhost:8000";


  
  const sendOtp = async () => {
    setLoadingSend(true);
    setError(null);
    try {
      const res = await axios.post(`${BASE_URL}/otp/send`, { user_id: userId });
      if (res.data.success) {
        setOtpSent(true);
      } else {
        setError(res.data.message || "Failed to send OTP");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to send OTP");
    } finally {
      setLoadingSend(false);
    }
  };

 
  const verifyOtp = async (e) => {
    e.preventDefault();
    setLoadingVerify(true);
    setError(null);
    try {
      const res = await axios.post(`${BASE_URL}/otp/verify`, { user_id: userId, otp });
      if (res.data.success) {
        
        navigate(`/home/${userId}`);
      } else {
        setError(res.data.message || "OTP verification failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "OTP verification failed");
    } finally {
      setLoadingVerify(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-purple-900 via-indigo-900 to-pink-700 px-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-900">
          Verify OTP
        </h2>

        <button
          onClick={sendOtp}
          disabled={loadingSend}
          className={`w-full mb-6 py-3 rounded-xl text-white font-semibold
            ${loadingSend ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {loadingSend ? "Sending OTP..." : otpSent ? "OTP Sent!" : "Send OTP"}
        </button>

        <form onSubmit={verifyOtp} className="space-y-5">
          <input
            type="text"
            maxLength={4}
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent text-center text-xl tracking-widest font-mono"
            required
            disabled={!otpSent}
          />

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md text-center font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loadingVerify || !otpSent}
            className={`w-full py-3 rounded-xl text-white font-semibold
              ${loadingVerify || !otpSent ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"}`}
          >
            {loadingVerify ? "Verifying..." : "Verify OTP"}
          </button>
        </form>
      </div>
    </div>
  );
}
