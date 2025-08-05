import React, { useState } from "react";
import axios from "../api/axios";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    department: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/appointments", formData);
      alert("Appointment booked successfully!");
    } catch (err) {
      console.error("Error booking appointment", err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">Book Appointment</h2>

        {/* Name */}
        <label htmlFor="name" className="block font-medium text-gray-700 mb-1">Full Name</label>
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />

        {/* Email */}
        <label htmlFor="email" className="block font-medium text-gray-700 mb-1">Email Address</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />

        {/* Phone */}
        <label htmlFor="phone" className="block font-medium text-gray-700 mb-1">Phone Number</label>
        <input
          type="tel"
          name="phone"
          id="phone"
          placeholder="Enter your contact number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />

        {/* Date */}
        <label htmlFor="date" className="block font-medium text-gray-700 mb-1">Appointment Date</label>
        <input
          type="date"
          name="date"
          id="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
          required
        />

        {/* Department */}
        <label htmlFor="department" className="block font-medium text-gray-700 mb-1">Department</label>
        <input
          type="text"
          name="department"
          id="department"
          placeholder="e.g. Cardiology, Neurology"
          value={formData.department}
          onChange={handleChange}
          className="w-full p-2 mb-6 border border-gray-300 rounded"
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded w-full hover:bg-blue-700 transition duration-300"
        >
          Book Appointment
        </button>
      </form>
    </div>
  );
};

export default Appointment;
