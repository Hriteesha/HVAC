import React from "react";
import { Routes, Route } from "react-router-dom";

// import DashboardLayout from "./layouts/DashboardLayout.jsx";
// Existing pages
import Landing from "./pages/Landing.jsx";
import Login from "./pages/login.jsx";
import Signup from "./pages/signup.jsx";
// import OtpVerify from "./pages/OtpVerify.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import HomeDashboard from "./pages/HomeDashboard.jsx";
import Profile from "./pages/profile.jsx";
import Booking from "./pages/booking.jsx";
import Quotations from "./pages/quatation.jsx";
import SubUsers from "./pages/subuser.jsx";
import ChangePassword from "./pages/changepassword.jsx";
import Subscriptions from "./pages/subcription.jsx";
import MySubscription from "./pages/mysubcription.jsx";
import Notifications from "./pages/notification.jsx";
import Faq from "./pages/faq.jsx";
import Contact from "./pages/contact.jsx";
import ServiceRequestQuotations from "./pages/serviceRequestQuotations.jsx";
import ServiceRequestQuotationDetails from "./pages/serviceRequestQuotationDetails.jsx";
import BookingService from "./pages/bookingService.jsx";
import Services from "./pages/service.jsx";
import Logout from "./pages/logout.jsx";
import DeleteProfile from "./pages/deleteprofile.jsx";

// New pages
import SelectAddress from "./pages/selectaddress.jsx";
import BookingReview from "./pages/bookingreview.jsx";
import CouponList from "./pages/cuponlist.jsx";
import PaymentReview from "./pages/paymentreview.jsx";
import PaymentMode from "./pages/paymentmode.jsx";
// import RatingReview from "./pages/ratingreview.jsx";
import ForgetPassword from "./pages/forgetpassword.jsx";

export default function Router() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      {/* <Route path="/otp-verify" element={<OtpVerify />} /> */}
      <Route path="/forgot" element={<ForgetPassword />} />

      {/* Authenticated Routes (Require :userId) */}
      <Route path="/dashboard/:userId" element={<Dashboard />} />
      <Route path="/home/:userId" element={<HomeDashboard />} />

      {/* Profile & User */}
      <Route path="/profile/:userId" element={<Profile />} />
      <Route path="/change-password/:userId" element={<ChangePassword />} />
      <Route path="/subusers/:userId" element={<SubUsers />} />
      <Route path="/profile/delete/:userId" element={<DeleteProfile />} />

      {/* Booking Flow */}
      <Route path="/booking/:userId" element={<Booking />} />
      <Route path="/booking/service/:userId" element={<BookingService />} />
      <Route path="/selectAddress/:userId" element={<SelectAddress />} />
      <Route path="/bookingReview/:userId" element={<BookingReview />} />
      <Route path="/couponList/:userId" element={<CouponList />} />
      <Route path="/paymentReview/:userId" element={<PaymentReview />} />
      <Route path="/paymentMode/:userId" element={<PaymentMode />} />
      {/* <Route path="/ratingReview/:userId" element={<RatingReview />} /> */}

      {/* Service Requests & Quotations */}
      <Route path="/quotations/:userId" element={<Quotations />} />
      <Route
        path="/ServiceRequestQuotations/:userId"
        element={<ServiceRequestQuotations />}
      />
      <Route
        path="/ServiceRequestQuotationDetails/:userId"
        element={<ServiceRequestQuotationDetails />}
      />

      {/* Subscriptions */}
      <Route path="/subscriptions/:userId" element={<Subscriptions />} />
      <Route path="/my-subscription/:userId" element={<MySubscription />} />

      {/* Notifications & Contact */}
      <Route path="/notifications/:userId" element={<Notifications />} />
      <Route path="/contact/:userId" element={<Contact />} />

      {/* Other */}
      <Route path="/faq/:userId" element={<Faq />} />
      <Route path="/services/:userId" element={<Services />} />
      <Route path="/logout/:userId" element={<Logout />} />
    </Routes>
  );
}
