import React from 'react';

export default function LabPage({ onBack }) {
  // Mock data array representing premium local laboratories
  const labs = [
    {
      id: 1,
      name: "Dovail Central Labs & Imaging",
      type: "NABL Accredited",
      location: "Focus Mall Road, Calicut",
      popularTests: ["MRI Scan", "HRCT Chest", "Advanced Lipids"],
      turnaround: "6-12 Hours",
      homeCollection: true,
      rating: "4.9",
      icon: "🧪"
    },
    {
      id: 2,
      name: "Metromed Diagnostic Center",
      type: "Radiology Specialist",
      location: "Mini Bypass Road, Calicut",
      popularTests: ["4D Ultrasound", "Digital X-Ray", "CT Scan"],
      turnaround: "12-24 Hours",
      homeCollection: false,
      rating: "4.6",
      icon: "🩻"
    },
    {
      id: 3,
      name: "Malabar Pathology Hub",
      type: "Biochemistry Lab",
      location: "Old Bus Stand, Thalassery",
      popularTests: ["Full Body Checkup", "HbA1c", "Thyroid Profile"],
      turnaround: "4-8 Hours",
      homeCollection: true,
      rating: "4.7",
      icon: "🔬"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb] pb-24">
      {/* Dynamic Navigation Top Bar Header */}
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
              Lab Diagnostics & Scanning
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Book certified scan clinics, check processing wait times, and view files on your phone.
            </p>
          </div>
          <span className="text-xs bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold shadow-sm">
            🔬 {labs.length} Scanning Partners Live
          </span>
        </div>
      </div>

      {/* Main Grid Content Area */}
      <main className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labs.map((lab) => (
            <div 
              key={lab.id} 
              className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Rating Row */}
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold">
                    {lab.icon}
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-lg text-xs font-bold">
                    ⭐ {lab.rating}
                  </div>
                </div>

                {/* Primary Lab Text Info */}
                <h3 className="text-lg font-extrabold text-gray-900 tracking-tight leading-snug">
                  {lab.name}
                </h3>
                <div className="flex gap-2 items-center mt-1">
                  <p className="text-[10px] text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-md">
                    🛡️ {lab.type}
                  </p>
                  {lab.homeCollection && (
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                      🏠 Home Sample Pick
                    </span>
                  )}
                </div>

                <p className="text-xs text-gray-400 mt-4 flex items-center gap-1 font-medium">
                  📍 {lab.location}
                </p>

                {/* Core Test Modalities Pill Wrappers */}
                <div className="mt-4">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Featured Modalities:</p>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {lab.popularTests.map((test, index) => (
                      <span 
                        key={index} 
                        className="text-xs bg-gray-50 border border-gray-100/80 text-gray-600 px-2.5 py-1 rounded-xl font-medium"
                      >
                        {test}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Turnaround Reporting Counter */}
                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 font-medium">Report Speed:</span>
                  <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                    ⏱️ {lab.turnaround}
                  </span>
                </div>
              </div>

              {/* Form Navigation Action Trigger */}
              <button 
                onClick={() => alert(`Opening diagnostic package configuration panel for ${lab.name}...`)}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-3 px-4 rounded-xl transition shadow-sm text-center"
              >
                Schedule Scan / Lab Test
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}