import React, { useState, useEffect } from "react";
import DoctorCard from "../components/DoctorCard.jsx";
import AppDownload from "../components/AppDownload.jsx";

export default function Home({ onBookDoctor }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/doctors')
      .then(res => res.json())
      .then(data => {
        setDoctors(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching providers:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      {/* Hero Header Section */}
      <div className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
          Skip the Waiting Room.<br />
          <span className="text-blue-600">Book Your Digital Token Instant.</span>
        </h1>
        <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
          Select your trusted medical professional, claim an available queue spot, and arrive exactly when the doctor is ready for you.
        </p>
      </div>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-6 pb-24">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Available Doctors</h2>
          <span className="text-sm bg-white border border-gray-200 text-gray-600 px-3 py-1 rounded-full font-medium shadow-sm">
            {doctors.length} Experts Ready
          </span>
        </div>

        {/* Doctor Grid Wrapper */}
        {loading ? (
          <div className="text-center py-12 text-gray-500 font-medium">Loading medical experts...</div>
        ) : doctors.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center text-gray-400 shadow-sm">
            No doctors are currently active in the registration database system.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {doctors.map(doctor => (
              <DoctorCard 
                key={doctor.id} 
                doctor={doctor} 
                onBookDoctor={onBookDoctor} // ◄ Passing down the state navigation callback
              />
            ))}
          </div>
        )}

        {/* Banner Section */}
        <div className="mt-16">
          <AppDownload />
        </div>
      </main>
    </div>
  );
}