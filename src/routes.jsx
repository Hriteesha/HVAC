import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
import OtpVerify from "./pages/OtpVerify.jsx";
import Dashboard from "./pages/dashboard.jsx";
import BookingStep1 from "./pages/bookingstep1.jsx";
import BookingStep2 from "./pages/bookingstep2.jsx";
import BookingStep3 from "./pages/bookingstep3.jsx";
// import BookingStep4 from "./pages/BookingStep4.jsx";
// import BookingSuccess from "./pages/BookingSuccess.jsx";
// import Services from "./pages/Services.jsx";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/otp-verify" element={<OtpVerify />} />

      <Route path="/home/:userId" element={<Landing />} />
      <Route path="/dashboard/:userId" element={<Dashboard />} />
      
      {/* Booking Flow */}
      <Route path="/booking/:userId" element={<BookingStep1 />} />
      <Route path="/booking/address" element={<BookingStep2 />} />
      <Route path="/booking/step2" element={<BookingStep2 />} />
      <Route path="/booking/step3" element={<BookingStep3 />} />
      {/* <Route path="/booking/step4" element={<BookingStep4 />} /> */}
      {/* <Route path="/booking/confirm" element={<BookingStep4 />} />   */}
      {/* <Route path="/booking/success" element={<BookingSuccess />} /> */}

      {/* <Route path="/services" element={<Services />} /> */}

      {/* Add more routes as needed */}
    </Routes>
  );
}
