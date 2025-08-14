import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function ServiceRequestQuotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  // const userId = "64f8a1d234b2a4567890abcd";
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/request/user/${userId}`);
        setQuotations(res.data || []);
      } catch (err) {
        console.error("Error fetching quotations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userId]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quotation?")) return;
    try {
      await axios.delete(`${BASE_URL}/request/${id}`);
      setQuotations((prev) => prev.filter((q) => q._id !== id));
    } catch (err) {
      console.error("Error deleting quotation:", err);
    }
  };

  const handleUpdate = async (id, status) => {
    try {
      const res = await axios.put(`${BASE_URL}/request/${id}`, { status });
      setQuotations((prev) =>
        prev.map((q) => (q._id === id ? { ...q, status: res.data.status } : q))
      );
    } catch (err) {
      console.error("Error updating quotation:", err);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Service Request Quotations</h1>

      {loading ? (
        <p>Loading...</p>
      ) : quotations.length === 0 ? (
        <p className="text-gray-500">No quotations found.</p>
      ) : (
        <div className="grid gap-4">
          {quotations.map((q) => (
            <div
              key={q._id}
              className="border rounded-lg p-4 bg-white shadow-sm flex justify-between items-center"
            >
              <div>
                <h2 className="font-semibold text-lg">
                  {q.serviceName || "Service Request"}
                </h2>
                <p className="text-sm text-gray-500">
                  Date: {new Date(q.createdAt).toLocaleDateString()}
                </p>
                <p className="text-sm">
                  Status:{" "}
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      q.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : q.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {q.status}
                  </span>
                </p>
                {q.amount && (
                  <p className="text-sm text-indigo-600 font-medium">
                    Amount: ₹{q.amount}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                {q.status !== "approved" && (
                  <button
                    onClick={() => handleUpdate(q._id, "approved")}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => handleDelete(q._id)}
                  className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
