import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../component/input.jsx";
import Button from "../component/button.jsx";
import api from "../api/axios";
import Logo from "../component/Logo.jsx";
// import Landing from "./Landing.jsx";

export default function Signup() {
  const [isBusiness, setIsBusiness] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "",mob_no:"", password: "", businessName: "", businessReg: ""
  });
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(null);
  const navigate = useNavigate();

  const onChange = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

async function handleSubmit(e) {
  e.preventDefault();
  setLoading(true);
  setError(null);
  try {
    const payload = {
      name: form.name,
      email: form.email,
      mob_no: form.mob_no,
      password: form.password,
      user_type: isBusiness ? "business" : "individual",
      organization_name: isBusiness ? form.businessName : undefined,
      registration_number: isBusiness ? form.businessReg : undefined,
    };
    const res = await api.post("/auth/register", payload);
    console.log("Signup response:", res.data);
    if (res.data.user?.id) {
      navigate(`/dashboard/${res.data.user.id}`);
    } else {
      setError("Signup failed: No user id received");
    }
  } catch (err) {
    setError(err.response?.data?.message || err.message || "Signup failed");
  } finally {
    setLoading(false);
  }
}

   return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-900 via-indigo-900 to-pink-700 px-6">
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-10 left-0 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <Logo />
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center drop-shadow-md">
            Create Account
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-center font-medium shadow-md">
              {error}
            </div>
          )}

          <div className="mb-6 flex items-center justify-center space-x-6 text-gray-700 font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={!isBusiness}
                onChange={() => setIsBusiness(false)}
                className="accent-purple-600"
              />
              Individual
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={isBusiness}
                onChange={() => setIsBusiness(true)}
                className="accent-purple-600"
              />
              Business
            </label>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="name"
              label="Full Name"
              value={form.name}
              onChange={onChange("name")}
              className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />
            <Input
              id="email"
              label="Email"
              type="email"
              value={form.email}
              onChange={onChange("email")}
              className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />
               {!isBusiness && (
              <Input
                id="mob_no"
                label="Mobile Number"
                type="tel"
                value={form.mob_no}
                onChange={onChange("mob_no")}
                className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                required={!isBusiness}
              />
            )}

            <Input
              id="password"
              label="Password"
              type="password"
              value={form.password}
              onChange={onChange("password")}
              className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              required
            />

            {isBusiness && (
              <>
                <Input
                  id="businessName"
                  label="Organization Name"
                  value={form.businessName}
                  onChange={onChange("businessName")}
                  className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  required={isBusiness}
                />
                <Input
                  id="businessReg"
                  label="Registration Number"
                  value={form.businessReg}
                  onChange={onChange("businessReg")}
                  className="rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  required={isBusiness}
                />
              </>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-pink-600 hover:via-red-600 hover:to-purple-600 text-white font-bold py-3 rounded-2xl shadow-lg transform transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-gray-600 mt-8">
            Already registered?{" "}
            <a href="/login" className="text-purple-700 font-semibold hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>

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