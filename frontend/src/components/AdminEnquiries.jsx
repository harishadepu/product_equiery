import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const res = await api.get('/enquiries');
        setEnquiries(res.data.enquiries);
      } catch (err) {
        console.error('Error fetching enquiries:', err);
      }
    };
    fetchEnquiries();
  }, []);

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center sm:text-left">
        All Enquiries
      </h2>

      {/* Mobile view: stacked cards */}
      <div className="block sm:hidden space-y-4">
        {enquiries.map(e => (
          <div
            key={e.id}
            className="bg-white rounded-lg shadow-md p-4 text-sm"
          >
            <p><span className="font-semibold">ID:</span> {e.id}</p>
            <p><span className="font-semibold">Product:</span> {e.product_id}</p>
            <p><span className="font-semibold">Name:</span> {e.name}</p>
            <p className="break-words"><span className="font-semibold">Email:</span> {e.email}</p>
            <p className="break-words"><span className="font-semibold">Message:</span> {e.message}</p>
            <p><span className="font-semibold">Date:</span> {new Date(e.created_at).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Desktop/tablet view: table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-sm sm:text-base">
              <th className="border px-2 sm:px-4 py-2">ID</th>
              <th className="border px-2 sm:px-4 py-2">Product</th>
              <th className="border px-2 sm:px-4 py-2">Name</th>
              <th className="border px-2 sm:px-4 py-2">Email</th>
              <th className="border px-2 sm:px-4 py-2">Message</th>
              <th className="border px-2 sm:px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map(e => (
              <tr key={e.id} className="text-xs sm:text-sm md:text-base">
                <td className="border px-2 sm:px-4 py-2">{e.id}</td>
                <td className="border px-2 sm:px-4 py-2">{e.product_id}</td>
                <td className="border px-2 sm:px-4 py-2">{e.name}</td>
                <td className="border px-2 sm:px-4 py-2 break-words">{e.email}</td>
                <td className="border px-2 sm:px-4 py-2 break-words">{e.message}</td>
                <td className="border px-2 sm:px-4 py-2">
                  {new Date(e.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminEnquiries;