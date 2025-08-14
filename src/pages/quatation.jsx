import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRequest, setEditingRequest] = useState(null);
  const [newRequest, setNewRequest] = useState({ requestType: "", address: "", preferredDate: "", preferredTimeSlot: "", status: "pending" });
  const [formData, setFormData] = useState({ address: "", preferredDate: "", preferredTimeSlot: "", status: "" });

  const BASE_URL = "http://127.0.0.1:8000";
  const userId = localStorage.getItem("userId");

  
  const fetchQuotations = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/request/user/${userId}`);
      const data = await res.json();
      setQuotations(data || []);
    } catch (err) {
      console.error("Error fetching quotations:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotations();
  }, [userId]);

 
  const handleNewChange = (e) => {
    const { name, value } = e.target;
    setNewRequest(prev => ({ ...prev, [name]: value }));
  };
  const handleCreate = async () => {
    try {
      const res = await fetch(`${BASE_URL}/request/create/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newRequest),
      });
      const data = await res.json();
      setQuotations(prev => [...prev, data]);
      setNewRequest({ requestType: "", address: "", preferredDate: "", preferredTimeSlot: "", status: "pending" });
    } catch (err) {
      console.error("Error creating request:", err);
    }
  };

  
  const handleEdit = (quote) => {
    setEditingRequest(quote);
    setFormData({
      address: quote.address,
      preferredDate: quote.preferredDate ? quote.preferredDate.split("T")[0] : "",
      preferredTimeSlot: quote.preferredTimeSlot,
      status: quote.status
    });
  };

 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(`${BASE_URL}/request/update/${editingRequest._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const updated = await res.json();
      setQuotations(prev => prev.map(q => (q._id === updated._id ? updated : q)));
      setEditingRequest(null);
    } catch (err) {
      console.error("Error updating request:", err);
    }
  };

 
  const handleDelete = async (id) => {
    try {
      await fetch(`${BASE_URL}/request/delete/${id}`, { method: "DELETE" });
      setQuotations(prev => prev.filter(q => q._id !== id));
    } catch (err) {
      console.error("Error deleting request:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100">
        <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-xl font-semibold text-purple-700">
          Loading quotations...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-50 via-white to-purple-50 p-10">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }} className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-extrabold text-purple-700 mb-8">📃 Service Quotations</h1>

        {/* New Request Form */}
        <div className="mb-6 p-4 border rounded-lg bg-gray-50">
          <h2 className="font-semibold text-lg mb-2">Request New Service</h2>
          <input type="text" name="requestType" placeholder="Service Type" value={newRequest.requestType} onChange={handleNewChange} className="w-full p-2 border rounded mb-2" />
          <input type="text" name="address" placeholder="Address" value={newRequest.address} onChange={handleNewChange} className="w-full p-2 border rounded mb-2" />
          <input type="date" name="preferredDate" value={newRequest.preferredDate} onChange={handleNewChange} className="w-full p-2 border rounded mb-2" />
          <select name="preferredTimeSlot" value={newRequest.preferredTimeSlot} onChange={handleNewChange} className="w-full p-2 border rounded mb-2">
            <option value="">Select Time Slot</option>
            <option value="Morning">Morning</option>
            <option value="Afternoon">Afternoon</option>
            <option value="Evening">Evening</option>
          </select>
          <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700" onClick={handleCreate}>Submit Request</button>
        </div>

        {quotations.length === 0 ? (
          <p className="text-gray-600 text-center">No quotations found.</p>
        ) : (
          <ul className="space-y-5">
            {quotations.map((quote) => (
              <li key={quote._id} className="border rounded-lg p-5 flex justify-between items-center hover:shadow-md transition-shadow">
                <div>
                  <h2 className="text-lg font-semibold text-purple-800">{quote.requestType}</h2>
                  <p className="text-sm text-gray-600">Requested on: {new Date(quote.preferredDate).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-600">Address: {quote.address}</p>
                </div>
                <div className="text-right flex flex-col gap-2">
                  <StatusBadge status={quote.status} />
                  <button className="px-3 py-1 bg-indigo-500 text-white rounded hover:bg-indigo-600" onClick={() => handleEdit(quote)}>Edit</button>
                  <button className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => handleDelete(quote._id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Edit Modal */}
        {editingRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
              <h2 className="text-xl font-bold mb-4">Update Request</h2>
              <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full p-2 border rounded mb-2" />
              <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} className="w-full p-2 border rounded mb-2" />
              <select name="preferredTimeSlot" value={formData.preferredTimeSlot} onChange={handleChange} className="w-full p-2 border rounded mb-2">
                <option value="">Select Time Slot</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </select>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 border rounded mb-4">
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <div className="flex justify-end gap-2">
                <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => setEditingRequest(null)}>Cancel</button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700" onClick={handleUpdate}>Update</button>
              </div>
            </div>
          </div>
        )}

      </motion.div>
    </div>
  );
}

function StatusBadge({ status }) {
  // fallback to a default string if status is undefined/null
  const safeStatus = status || "pending";

  let bg, text;
  switch (safeStatus.toLowerCase()) {
    case "approved":
      bg = "bg-green-100";
      text = "text-green-800";
      break;
    case "pending":
      bg = "bg-yellow-100";
      text = "text-yellow-800";
      break;
    case "rejected":
      bg = "bg-red-100";
      text = "text-red-800";
      break;
    default:
      bg = "bg-gray-100";
      text = "text-gray-800";
  }

  return (
    <span
      className={`${bg} ${text} px-3 py-1 rounded-full text-sm font-semibold`}
    >
      {safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1)}
    </span>
  );
}
