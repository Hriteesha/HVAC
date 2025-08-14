// src/pages/FAQ.jsx
import React, { useState } from "react";

const faqData = [
  {
    question: "How do I book a technician?",
    answer:
      "You can book a technician by navigating to the Booking page, selecting your service, and choosing a convenient date and time.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "We accept all major credit/debit cards, net banking, UPI, and wallet payments for your convenience.",
  },
  {
    question: "Can I reschedule my appointment?",
    answer:
      "Yes, you can reschedule your appointment up to 24 hours before the scheduled time through your dashboard.",
  },
  {
    question: "How do I cancel a subscription?",
    answer:
      "To cancel your subscription, go to the Subscriptions page and click on 'Cancel Subscription'. Follow the prompts to confirm.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach out via the Contact page or send us an email at support@hvacplatform.com.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto mt-16 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold text-indigo-700 mb-8 text-center">
        Frequently Asked Questions
      </h1>
      <div className="space-y-4">
        {faqData.map((item, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-4 text-left bg-indigo-50 hover:bg-indigo-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <span className="font-semibold text-indigo-800 text-lg">
                {item.question}
              </span>
              <svg
                className={`w-6 h-6 text-indigo-600 transform transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            <div
              className={`px-6 pb-6 text-gray-700 transition-max-height duration-300 ease-in-out overflow-hidden ${
                openIndex === index ? "max-h-96 pt-4" : "max-h-0"
              }`}
              aria-hidden={openIndex !== index}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
