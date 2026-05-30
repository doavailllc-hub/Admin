import React from 'react';

export default function DoctorCard({ doctor, onBookDoctor }) {
  // 1. Try checking for 'doctor_img', 'image', or 'img' depending on your MySQL column name
  const dbImage = doctor.doctor_img || doctor.image || doctor.img;
  
  // 2. Format the image source path cleanly
  let profileImage;
  if (dbImage) {
    // If your DB already stores the full URL, use it. Otherwise, attach your backend host address.
    profileImage = dbImage.startsWith('http') ? dbImage : `http://localhost:5000${dbImage}`;
  } else {
    // Elegant initials fallback if the row record is completely empty
    profileImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=0D8ABC&color=fff&size=128`;
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between">
      <div>
        {/* Profile Image Render Frame */}
        <div className="w-16 h-16 mb-4 relative">
          <img 
            src={profileImage} 
            alt={doctor.name}
            className="w-full h-full rounded-full object-cover border-2 border-blue-100 shadow-sm"
            onError={(e) => {
              // Graceful recovery if local file upload folder path breaks
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=f0f5ff&color=3b82f6&size=128`;
            }}
          />
          {/* Active indicator dot */}
          <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-sm" />
        </div>

        <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
        <p className="text-sm text-gray-500 mt-0.5 capitalize">
          {doctor.specialization || "Medical Practitioner"}
        </p>
        <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
          📍 Live Tracking Active
        </p>
      </div>

      <button
        onClick={() => onBookDoctor(doctor)}
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition duration-150 text-center shadow-sm"
      >
        Book Appointment
      </button>
    </div>
  );
}