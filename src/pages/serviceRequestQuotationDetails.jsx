// src/pages/ServiceRequestQuotations.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const BASE_URL = "http://127.0.0.1:8000";

export default function ServiceRequestQuotations() {
  const { userId: userIdFromParams } = useParams();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = userIdFromParams || localStorage.getItem("userId");

  // Fetch requests
  const fetchRequests = () => {
    if (!userId) {
      setError("User ID not found. Please log in again.");
      setLoading(false);
      return;
    }

    axios
      .get(`${BASE_URL}/request/user/${userId}`)
      .then((res) => {
        const data = res.data?.data || res.data || [];
        setRequests(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching service requests:", err);
        setError("Failed to fetch service requests.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, [userId]);

  // Handle update
  const handleUpdate = async (id) => {
    const newStatus = prompt(
      "Enter new status (pending, approved, rejected):",
      "pending"
    );
    if (!newStatus) return;

    try {
      await axios.put(`${BASE_URL}/request/update/${id}`, { status: newStatus });
      alert("Request updated successfully.");
      fetchRequests();
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update request.");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;
    try {
      await axios.delete(`${BASE_URL}/request/delete/${id}`);
      alert("Request deleted successfully.");
      fetchRequests();
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete request.");
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4 text-indigo-700">
          My Service Requests
        </h1>

        {requests.length === 0 ? (
          <p className="text-gray-500">No requests found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border p-2">Request Type</th>
                  <th className="border p-2">Preferred Date</th>
                  <th className="border p-2">Time Slot</th>
                  <th className="border p-2">Status</th>
                  <th className="border p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req) => (
                  <tr key={req._id} className="hover:bg-gray-50">
                    <td className="border p-2">{req.requestType || "-"}</td>
                    <td className="border p-2">
                      {req.preferredDate
                        ? new Date(req.preferredDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="border p-2">{req.preferredTimeSlot || "-"}</td>
                    <td className="border p-2">
                      <span
                        className={`px-2 py-1 rounded text-sm font-semibold ${
                          req.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : req.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {req.status
                          ? req.status.charAt(0).toUpperCase() + req.status.slice(1)
                          : "-"}
                      </span>
                    </td>
                    <td className="border p-2 space-x-2">
                      <button
                        onClick={() => handleUpdate(req._id)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(req._id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
