import React, { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export default function SelectAddress() {
  const userId = localStorage.getItem("userId");

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    isDefault: false
  });
  const [editAddress, setEditAddress] = useState(null);

  // Fetch addresses
  const fetchAddresses = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/address/user/${userId}`);
      setAddresses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // useEffect always runs in the same order
  useEffect(() => {
    if (userId) fetchAddresses();
  }, [userId]);

  // Select an address
  const handleSelect = (id) => setSelectedAddress(id);

  // Confirm selected address
  const handleConfirm = async () => {
    if (!selectedAddress) return alert("Please select an address first.");
    try {
      await axios.post(`${BASE_URL}/booking/selectAddress`, { addressId: selectedAddress });
      alert("Address selected!");
    } catch (err) {
      console.error(err);
      alert("Failed to select address");
    }
  };

  // Create new address
  const handleCreate = async () => {
    try {
      await axios.post(`${BASE_URL}/address/create/${userId}`, newAddress);
      setNewAddress({
        name: "",
        phone: "",
        street: "",
        city: "",
        state: "",
        postalCode: "",
        isDefault: false
      });
      fetchAddresses();
    } catch (err) {
      console.error(err);
      alert("Failed to create address");
    }
  };

  // Open edit modal
  const openEditModal = (address) => setEditAddress(address);

  // Update address
  const handleUpdate = async () => {
    if (!editAddress) return;
    try {
      await axios.put(`${BASE_URL}/address/update/${userId}/${editAddress._id}`, editAddress);
      setEditAddress(null);
      fetchAddresses();
    } catch (err) {
      console.error(err);
      alert("Failed to update address");
    }
  };

  // Delete address
  const handleDelete = async (addressId) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;
    try {
      await axios.delete(`${BASE_URL}/address/delete/${addressId}`);
      fetchAddresses();
    } catch (err) {
      console.error(err);
      alert("Failed to delete address");
    }
  };

  if (!userId) return <p className="p-6 text-red-600">User not logged in.</p>;

  return (
    <div className="p-6 max-w-lg mx-auto bg-gray-50 rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-indigo-700">Select Address</h1>

      <ul className="space-y-3 mb-6">
        {addresses.map(addr => (
          <li key={addr._id} className={`p-3 border rounded cursor-pointer flex justify-between items-center ${selectedAddress === addr._id ? "bg-indigo-100" : "bg-white"}`}>
            <div onClick={() => handleSelect(addr._id)}>
              {addr.street}, {addr.city}, {addr.state} - {addr.postalCode}
            </div>
            <div className="space-x-2">
              <button onClick={() => openEditModal(addr)} 
                      className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500">
                Edit
              </button>
              <button onClick={() => handleDelete(addr._id)} 
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add New Address */}
      <div className="mb-6 space-y-2">
        <h2 className="font-semibold text-indigo-600">Add New Address</h2>
        <input type="text" placeholder="Name" className="w-full p-2 border rounded" 
               value={newAddress.name} onChange={e => setNewAddress({ ...newAddress, name: e.target.value })} />
        <input type="text" placeholder="Phone" className="w-full p-2 border rounded" 
               value={newAddress.phone} onChange={e => setNewAddress({ ...newAddress, phone: e.target.value })} />
        <input type="text" placeholder="Street" className="w-full p-2 border rounded" 
               value={newAddress.street} onChange={e => setNewAddress({ ...newAddress, street: e.target.value })} />
        <input type="text" placeholder="City" className="w-full p-2 border rounded" 
               value={newAddress.city} onChange={e => setNewAddress({ ...newAddress, city: e.target.value })} />
        <input type="text" placeholder="State" className="w-full p-2 border rounded" 
               value={newAddress.state} onChange={e => setNewAddress({ ...newAddress, state: e.target.value })} />
        <input type="text" placeholder="Postal Code" className="w-full p-2 border rounded" 
               value={newAddress.postalCode} onChange={e => setNewAddress({ ...newAddress, postalCode: e.target.value })} />
        <div className="flex items-center space-x-2">
          <input type="checkbox" checked={newAddress.isDefault} 
                 onChange={e => setNewAddress({ ...newAddress, isDefault: e.target.checked })} />
          <span>Set as default</span>
        </div>
        <button onClick={handleCreate} className="w-full px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
          Add Address
        </button>
      </div>

      <button onClick={handleConfirm} className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
        Confirm Selected Address
      </button>

      {/* Edit Modal */}
      {editAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow max-w-md w-full space-y-3">
            <h2 className="text-lg font-semibold text-indigo-600">Edit Address</h2>
            <input type="text" placeholder="Name" className="w-full p-2 border rounded" 
                   value={editAddress.name} onChange={e => setEditAddress({ ...editAddress, name: e.target.value })} />
            <input type="text" placeholder="Phone" className="w-full p-2 border rounded" 
                   value={editAddress.phone} onChange={e => setEditAddress({ ...editAddress, phone: e.target.value })} />
            <input type="text" placeholder="Street" className="w-full p-2 border rounded" 
                   value={editAddress.street} onChange={e => setEditAddress({ ...editAddress, street: e.target.value })} />
            <input type="text" placeholder="City" className="w-full p-2 border rounded" 
                   value={editAddress.city} onChange={e => setEditAddress({ ...editAddress, city: e.target.value })} />
            <input type="text" placeholder="State" className="w-full p-2 border rounded" 
                   value={editAddress.state} onChange={e => setEditAddress({ ...editAddress, state: e.target.value })} />
            <input type="text" placeholder="Postal Code" className="w-full p-2 border rounded" 
                   value={editAddress.postalCode} onChange={e => setEditAddress({ ...editAddress, postalCode: e.target.value })} />
            <div className="flex items-center space-x-2">
              <input type="checkbox" checked={editAddress.isDefault} 
                     onChange={e => setEditAddress({ ...editAddress, isDefault: e.target.checked })} />
              <span>Set as default</span>
            </div>
            <div className="flex justify-end space-x-2">
              <button onClick={() => setEditAddress(null)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Cancel</button>
              <button onClick={handleUpdate} className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
