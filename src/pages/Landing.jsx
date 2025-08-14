import React from "react";
import { Link } from "react-router-dom";
import Logo from "../component/Logo.jsx";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 animate-gradient-x text-white">
      <header className="container mx-auto flex items-center justify-between py-6 px-4">
        <Logo />
        <nav className="flex gap-6 items-center">
          <Link
            to="/login"
            className="text-white text-sm font-semibold hover:underline transition duration-300"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="text-indigo-900 bg-white px-5 py-2 rounded-lg font-semibold shadow-lg hover:bg-indigo-100 transition duration-300"
          >
            Sign Up
          </Link>
        </nav>
      </header>

      <main className="flex-1 container mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">
        <div className="w-full lg:w-2/3 space-y-8">
          <h1 className="text-5xl font-extrabold drop-shadow-lg max-w-xl opacity-0 animate-fadeInDown">
            Expert service — booked in minutes
          </h1>
          <p className="text-indigo-200 text-lg max-w-lg opacity-0 animate-fadeInDown animation-delay-200">
            Connect with trusted professionals anytime, anywhere.
          </p>
          <div className="flex gap-6 opacity-0 animate-fadeInDown animation-delay-400">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-xl bg-pink-500 hover:bg-pink-600 shadow-lg font-semibold transition transform hover:-translate-y-1 duration-300"
            >
              Book a Technician
            </Link>
            <Link
              to="/services"
              className="px-8 py-4 rounded-xl border border-white hover:bg-white hover:text-indigo-900 font-semibold transition duration-300"
            >
              View Services
            </Link>
          </div>

          <section className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl">
            {[
              {
                title: "Installation",
                desc: "Fast and reliable installation.",
              },
              {
                title: "Maintenance",
                desc: "Scheduled maintenance packages.",
              },
              {
                title: "Repair",
                desc: "Emergency repairs & parts.",
              },
            ].map(({ title, desc }, idx) => (
              <div
                key={title}
                className="p-6 bg-white bg-opacity-10 rounded-xl shadow-md hover:bg-opacity-20 transition cursor-pointer transform hover:-translate-y-1 duration-300"
                style={{ animationDelay: `${idx * 200}ms` }}
              >
                <h3 className="font-semibold text-xl mb-2">{title}</h3>
                <p className="text-indigo-200 text-sm">{desc}</p>
              </div>
            ))}
          </section>
        </div>

        <div className="w-full lg:w-1/3 hidden lg:block">
          <div className="bg-white bg-opacity-20 backdrop-blur-md p-8 rounded-xl shadow-lg border border-white border-opacity-30 opacity-0 animate-fadeInUp">
            <h4 className="font-semibold text-lg mb-4">Quick Book</h4>
            <p className="text-indigo-200 text-sm">
              Start booking in 3 simple steps and get your AC serviced today.
            </p>
          </div>
        </div>
      </main>

      <footer className="py-8 bg-indigo-900 text-indigo-300 mt-12 text-center text-sm">
        © {new Date().getFullYear()} HVAC Platform. All rights reserved.
      </footer>

      {/* Tailwind custom animation styles */}
      <style>
        {`
          @keyframes gradient-x {
            0%, 100% {
              background-position: 0% center;
            }
            50% {
              background-position: 100% center;
            }
          }
          .animate-gradient-x {
            background-size: 200% 200%;
            animation: gradient-x 15s ease infinite;
          }
          @keyframes fadeInDown {
            0% {
              opacity: 0;
              transform: translateY(-20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInDown {
            animation: fadeInDown 0.8s ease forwards;
          }
          .animate-fadeInUp {
            animation: fadeInUp 0.8s ease forwards;
          }
          .animation-delay-200 {
            animation-delay: 0.2s;
          }
          .animation-delay-400 {
            animation-delay: 0.4s;
          }
        `}
      </style>
    </div>
  );
}
// import { motion } from "framer-motion";
// import Button from "../component/button.jsx";
// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 1 }}
//       className="p-10 text-center"
//     >
//       <h1 className="text-4xl font-bold text-purple-700">Welcome to HVAC Platform</h1>
//       <p className="mt-4 text-gray-600">Book technicians, request quotations, manage payments — all in one place.</p>
//       <div className="mt-6">
//         <Button onClick={() => navigate("/services")}>
//           Explore Services
//         </Button>
//       </div>
//     </motion.div>
//   );
// }
