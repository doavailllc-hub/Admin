import React, { useState } from 'react';

export default function HospitalPage({ onBack }) {
  // Mock data array featuring premium regional medical centers
  const hospitals = [
    {
      id: 1,
      name: "MIMS Hospital Complex",
      type: "Super Speciality",
      location: "Govindapuram, Calicut",
      departments: 24,
      emergencyBeds: 12,
      rating: "4.8",
      image: "🏥"
    },
    {
      id: 2,
      name: "Baby Memorial Hospital (BMH)",
      type: "Multi Speciality",
      location: "Indira Gandhi Road, Calicut",
      departments: 32,
      emergencyBeds: 18,
      rating: "4.7",
      image: "🏢"
    },
    {
      id: 3,
      name: "Co-operative Hospital",
      type: "General Hospital",
      location: "Thalassery, Kerala",
      departments: 14,
      emergencyBeds: 4,
      rating: "4.2",
      image: "⚓"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb] pb-24">
      {/* Top Hero Section Header */}
      <div className="max-w-5xl mx-auto px-6 pt-12 pb-8">
        <button 
          onClick={onBack} 
          className="text-sm text-blue-600 hover:underline mb-4 flex items-center gap-1 font-semibold"
        >
          ← Back to Live Doctors List
        </button>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Network Hospitals
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Browse trusted medical treatment stations with active digital queue counters.
            </p>
          </div>
          <span className="text-xs bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold shadow-sm">
            🏢 {hospitals.length} Affiliated Centers Registered
          </span>
        </div>
      </div>

      {/* Grid Display Grid Layout Section */}
      <main className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital) => (
            <div 
              key={hospital.id} 
              className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon Frame */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold">
                    {hospital.image}
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-lg text-xs font-bold">
                    ⭐ {hospital.rating}
                  </div>
                </div>

                {/* Info Text Nodes */}
                <h3 className="text-lg font-extrabold text-gray-900 tracking-tight leading-snug">
                  {hospital.name}
                </h3>
                <p className="text-xs text-blue-600 font-bold bg-blue-50 px-2.5 py-0.5 rounded-md inline-block mt-1">
                  {hospital.type}
                </p>

                <p className="text-xs text-gray-400 mt-4 flex items-center gap-1 font-medium">
                  📍 {hospital.location}
                </p>

                {/* Micro Metric Badge Counters */}
                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-50">
                  <div className="bg-gray-50/70 p-2.5 rounded-xl border border-gray-100/50">
                    <p className="text-[10px] uppercase font-bold text-gray-400">Specialities</p>
                    <p className="text-sm font-black text-gray-800 mt-0.5">{hospital.departments} Depts</p>
                  </div>
                  <div className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100/50">
                    <p className="text-[10px] uppercase font-bold text-emerald-600">ER Trauma Beds</p>
                    <p className="text-sm font-black text-emerald-700 mt-0.5">
                      {hospital.emergencyBeds > 5 ? `🔥 ${hospital.emergencyBeds} Open` : `${hospital.emergencyBeds} Left`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button Trigger */}
              <button 
                onClick={() => alert(`Connecting with ${hospital.name} intake module API...`)}
                className="w-full mt-6 bg-gray-900 hover:bg-black text-white text-xs font-bold py-3 px-4 rounded-xl transition shadow-sm text-center"
              >
                View Available OPD Doctors
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}