import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Input from "../component/input.jsx";
import Button from "../component/button.jsx";
import api from "../api/axios";
import Logo from "../component/Logo.jsx";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error,setError]=useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post("/auth/login", { identifier, password });

      const token = res.data.token || res.data.access_token;
      if (token) localStorage.setItem("token", token);
      const user_Id = res.data.user?.id || res.data.user?._id; 
      console.log(user_Id)
      if (user_Id) {
        localStorage.setItem("userId", res.data.user.id || res.data.user._id);  
      }else {
        setError("Login failed: No user id received");
        return;
      }
      console.log("Login response:", res.data);

      navigate(`/Dashboard/${user_Id}`);

    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-900 via-indigo-900 to-pink-700 px-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-10 left-0 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-center mb-8">
            <Logo />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-md">
            Welcome Back!
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-center font-medium shadow-md">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              id="identifier"
              label="Email or Mobile"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />

            <Input
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />

            <div className="flex justify-between items-center text-sm text-purple-700 font-semibold">
              <Link to="/forgot" className="hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-pink-600 hover:via-red-600 hover:to-purple-600 text-white font-bold py-3 rounded-2xl shadow-lg transform transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="text-center text-gray-600 mt-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-purple-700 font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>

      {/* Blob animation styles */}
      <style>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}