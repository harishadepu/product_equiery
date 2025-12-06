import React, { useState } from 'react';
import { api } from '../services/api';

function EnquiryForm({ productId }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  // Validation
  const validateForm = () => {
    if (!form.name) return 'Name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) return 'Valid email is required';
    if (!form.message) return 'Message is required';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setStatus(error);
      return;
    }
    try {
      await api.post('/enquiries', { product_id: productId, ...form });
      setStatus('✅ Enquiry submitted successfully!');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus('❌ Error submitting enquiry');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 p-4 sm:p-6 bg-gray-50 rounded-lg shadow-md flex flex-col gap-4 w-full max-w-lg mx-auto"
    >
      <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 text-center">
        Submit an Enquiry
      </h3>

      <input
        type="text"
        placeholder="Your Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
      />

      <input
        type="email"
        placeholder="Your Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
      />

      <input
        type="text"
        placeholder="Your Phone"
        value={form.phone}
        onChange={e => setForm({ ...form, phone: e.target.value })}
        className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
      />

      <textarea
        placeholder="Your Message"
        value={form.message}
        onChange={e => setForm({ ...form, message: e.target.value })}
        className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 sm:h-28 resize-none text-sm sm:text-base"
      />

      <button
        type="submit"
        className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm sm:text-base"
      >
        Send Enquiry
      </button>

      {status && (
        <p className="mt-2 text-xs sm:text-sm text-gray-700 text-center">{status}</p>
      )}
    </form>
  );
}

export default EnquiryForm;