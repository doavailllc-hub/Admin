import React, { useState } from 'react';

export default function Booking({ doctor, user, onBookingComplete }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00 AM');
  const [loading, setLoading] = useState(false);
  const [successToken, setSuccessToken] = useState(null);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!date) return alert("Please specify appointment operational date parameters.");

    setLoading(true);

    const bookingPayload = {
      patient_name: user ? user.name : "Walk-in Guest",
      age: 30, // Default placeholders or map extra form inputs if needed
      phone_number: "9876543210",
      place: "Kerala",
      booking_date: date,
      booking_time: time,
      doctor_id: doctor.id,
      status: "Pending"
    };

    fetch('http://localhost:5000/add-appointment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingPayload)
    })
      .then(res => res.json())
      .then(data => {
        setSuccessToken(data.token_number || 1);
        setLoading(false);
      })
      .catch(err => {
        console.error("Booking transactional fault:", err);
        setLoading(false);
      });
  };

  if (successToken !== null) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-emerald-100 shadow-xl text-center">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-3xl">🎉</div>
        <h2 className="text-2xl font-black text-gray-900 mt-4">Booking Successful!</h2>
        <p className="text-gray-500 text-sm mt-1">Your sequence spot has been claimed and registered cleanly.</p>
        
        <div className="my-6 bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-6 rounded-2xl shadow-sm">
          <p className="text-xs uppercase opacity-75 font-bold tracking-widest">Your Token Number</p>
          <p className="text-5xl font-black mt-1">#{successToken}</p>
        </div>

        <button 
          onClick={onBookingComplete}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto my-12 bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
        <h2 className="text-xl font-bold">Confirm Appointment Slot</h2>
        <p className="text-blue-100 text-sm mt-0.5">Booking queue spot with {doctor.name}</p>
      </div>

      <form onSubmit={handleConfirm} className="p-6 space-y-4">
        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Select Appointment Date</label>
          <input 
            type="date" required
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Preferred Preferred Time window</label>
          <select 
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm bg-white"
            value={time}
            onChange={e => setTime(e.target.value)}
          >
            <option value="09:00 AM">09:00 AM - 12:00 PM (Morning Session)</option>
            <option value="02:00 PM">02:00 PM - 05:00 PM (Afternoon Session)</option>
            <option value="06:00 PM">06:00 PM - 09:00 PM (Evening Session)</option>
          </select>
        </div>

        <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl text-sm text-blue-800 space-y-1">
          <p>📌 <strong>Live Token Dynamic:</strong> Tokens are allocated sequentially based on when you confirm.</p>
        </div>

        <button 
          type="submit" disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition shadow-sm"
        >
          {loading ? 'Processing Token Slot...' : 'Confirm Dynamic Booking Spot'}
        </button>
      </form>
    </div>
  );
}