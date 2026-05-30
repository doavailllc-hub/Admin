import React, { useState } from 'react';

export default function AppointmentPage({ doctor, user, onBack }) {
  const [tokenBooked, setTokenBooked] = useState(null);

  const handleConfirmBooking = () => {
    // Generate a random token simulation number 
    const randomToken = Math.floor(Math.random() * 15) + 1;
    setTokenBooked(randomToken);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <button onClick={onBack} className="text-sm text-blue-600 hover:underline mb-4 flex items-center gap-1 font-medium">
        ← Back to Doctors List
      </button>

      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
        <div className="border-b border-gray-100 pb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
            Confirm Booking Sheet
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 mt-3">Dr. {doctor?.name}</h2>
          <p className="text-sm text-gray-500 capitalize">{doctor?.email}</p>
        </div>

        {!tokenBooked ? (
          <div className="mt-6">
            <p className="text-gray-600 leading-relaxed">
              Hello <span className="font-bold text-gray-900">{user?.name}</span>, you are currently executing a live appointment slot booking registration.
            </p>
            <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-4 mt-4 text-sm font-medium">
              ⚠️ Estimated live wait time: ~45 mins based on active system dashboard entries.
            </div>
            <button 
              onClick={handleConfirmBooking}
              className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition transform hover:-translate-y-0.5"
            >
              Confirm and Generate My Live Token
            </button>
          </div>
        ) : (
          <div className="mt-8 text-center py-6">
            <div className="w-24 h-24 bg-emerald-50 border border-emerald-200 rounded-full flex flex-col items-center justify-center mx-auto shadow-inner">
              <span className="text-xs text-emerald-600 font-bold uppercase">Token</span>
              <span className="text-3xl font-black text-emerald-700 mt-0.5">#{tokenBooked}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mt-6">Appointment Secured!</h3>
            <p className="text-gray-400 text-sm mt-1 max-w-sm mx-auto">
              Your ticket has been generated successfully. Keep your dashboard window open to track your sequence position in real time.
            </p>
            <button onClick={onBack} className="mt-8 bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl text-sm font-semibold shadow transition">
              Done, Return Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}