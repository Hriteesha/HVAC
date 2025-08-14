import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function DashboardMenu({ open, onClose, isBusiness, profile }) {
  const userId = profile?._id || "";

  const menuItems = [
    { key: "home", label: "Home", to: `/home/${userId}` },
    { key: "profile", label: "Profile", to: `/profile/${userId}` },

    // Booking Section
    { key: "booking", label: "Booking", to: `/booking/${userId}` },
    { key: "select-address", label: "Select Address", to: `/selectAddress/${userId}` },
    { key: "booking-review", label: "Booking Review", to: `/bookingReview/${userId}` },
    { key: "payment-mode", label: "Payment Mode", to: `/paymentMode/${userId}` },
    { key: "coupon-list", label: "Coupons", to: `/couponList/${userId}` },

    // Subscription Section
    { key: "subscription", label: "Subscription", to: `/subscriptions/${userId}` },
    { key: "my-sub", label: "My Subscription", to: `/my-subscription/${userId}` },

    // Service Request Section
    { key: "create-service-request", label: "Create Service Request", to: `/quotations/:userId` },
    { key: "service-quotations", label: "Service Request Quotations", to: `/serviceRequestQuotations/${userId}` },
    { key: "quotation-details", label: "Quotation Details", to: `/serviceRequestQuotationDetails/${userId}` },

    // User Management
    { key: "subuser", label: "Sub User", to: `/subusers/${userId}`, businessOnly: true },
    { key: "add-subuser", label: "Add Sub User", to: `/addSubUser/${userId}`, businessOnly: true },

    // Notifications & Contact
    { key: "notification", label: "Notification", to: `/notifications/${userId}` },
    { key: "contact", label: "Contact", to: `/contact/${userId}` },

    // Other
    { key: "faq", label: "FAQ", to: `/faq/${userId}` },
    { key: "changepwd", label: "Change Password", to: `/change-password/${userId}` },
    { key: "logout", label: "Logout", to: `/logout/${userId}` },
    { key: "delete-profile", label: "Delete Profile", to: `/profile/delete/${userId}` }
  ];

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: open ? 0 : -300 }}
      transition={{ type: "spring", stiffness: 280, damping: 30 }}
      className="fixed top-0 left-0 h-full w-72 bg-white shadow-2xl z-40 flex flex-col"
    >
      {/* Top User Info */}
      <div className="p-6 border-b flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border">
            {profile?.avatar ? (
              <img src={profile.avatar} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-indigo-200 flex items-center justify-center font-bold">
                {(profile?.name || "U").charAt(0)}
              </div>
            )}
          </div>
          <div>
            <div className="font-semibold">{profile?.name || "User Name"}</div>
            <div className="text-sm opacity-70">
              {isBusiness ? profile?.organization_name || "Company" : profile?.email}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto">
        <ul className="p-4 space-y-2">
          {menuItems.map((it) => {
            if (it.businessOnly && !isBusiness) return null;
            return (
              <li key={it.key}>
                <Link
                  onClick={onClose}
                  to={it.to}
                  className="block px-3 py-2 rounded-lg hover:bg-indigo-50 font-medium text-indigo-700"
                >
                  {it.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.aside>
  );
}
