import React, { useState } from 'react';

export default function ProfilePage({ user, onUpdateProfile }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  // Local form states initialized with parent props
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bloodGroup: user?.bloodGroup || '',
    address: user?.address || ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  // Mock Data arrays for medical records tabs
  const medicalRecords = [
    { id: 1, parameter: "Blood Pressure", value: "120/80 mmHg", status: "Normal", date: "May 25, 2026" },
    { id: 2, parameter: "Fasting Blood Sugar", value: "98 mg/dL", status: "Excellent", date: "May 14, 2026" },
    { id: 3, parameter: "Heart Rate", value: "72 bpm", status: "Normal", date: "May 25, 2026" }
  ];

  const previousVisits = [
    { id: 1, doctor: "Dr. Abhinav .K", specialty: "Cardiologist", date: "April 12, 2026", token: "#04", diagnosis: "Routine Checkup - All clear" },
    { id: 2, doctor: "Dr. Ranjit .K", specialty: "Pediatrician", date: "Jan 08, 2026", token: "#11", diagnosis: "Seasonal Allergies prescription" }
  ];

  const medicalFiles = [
    { id: 1, fileName: "Blood_Report_May.pdf", type: "PDF Document", size: "2.4 MB", date: "May 15, 2026" },
    { id: 2, fileName: "Chest_XRay_Digital.jpg", type: "Image File", size: "4.1 MB", date: "Feb 22, 2026" }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Premium Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-black shadow-md shadow-blue-200">
            {formData.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900">{formData.name}</h1>
            <p className="text-gray-400 text-sm mt-0.5">{formData.email}</p>
            <div className="flex gap-2 mt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md">
                🩸 Blood Group: {formData.bloodGroup || 'Not Set'}
              </span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => { setIsEditing(!isEditing); if(!isEditing) setFormData(user); }}
          className="bg-gray-900 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition"
        >
          {isEditing ? "Discard Changes" : "✏️ Edit Profile Info"}
        </button>
      </div>

      {/* Main Grid: Left Side Tab Navigation + Right Side Content Display Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Left Side Tab Navigation Menu Options */}
        <div className="md:col-span-1 space-y-1.5">
          {[
            { id: 'profile', label: 'Profile Details', icon: '👤' },
            { id: 'records', label: 'Medical Records', icon: '📊' },
            { id: 'visits', label: 'Previous Visits', icon: '📅' },
            { id: 'files', label: 'Medical Files', icon: '📁' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setIsEditing(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                  : 'bg-white border border-gray-100 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Side Content Segment Panels */}
        <div className="md:col-span-3 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm min-h-[400px]">
          
          {/* TAB 1: Profile Details (View / Edit Form Mode Toggle) */}
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Identification Particulars</h2>
              
              {isEditing ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Full Legal Name</label>
                      <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full mt-1.5 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition text-sm font-medium" required />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Mobile Number</label>
                      <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full mt-1.5 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition text-sm font-medium" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full mt-1.5 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition text-sm font-medium" required />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-400 uppercase">Blood Group Type</label>
                      <select name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} className="w-full mt-1.5 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition text-sm font-medium bg-white">
                        <option value="">Select Blood Group</option>
                        {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase">Permanent Residential Address</label>
                    <textarea name="address" value={formData.address} onChange={handleInputChange} rows="3" className="w-full mt-1.5 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition text-sm font-medium resize-none" />
                  </div>
                  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md transition">
                    Save Updated Profile Configuration
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-gray-50 pb-4">
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase">Full Profile Name</p>
                      <p className="text-sm font-bold text-gray-800 mt-1">{user?.name || '---'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase">Phone Line Connection</p>
                      <p className="text-sm font-bold text-gray-800 mt-1">{user?.phone || '---'}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-gray-50 pb-4">
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase">Email Address Record</p>
                      <p className="text-sm font-bold text-gray-800 mt-1">{user?.email || '---'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-medium uppercase">Registered Blood Group</p>
                      <p className="text-sm font-bold text-blue-600 mt-1">{user?.bloodGroup || 'Not Specified'}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase">Location Address Details</p>
                    <p className="text-sm font-bold text-gray-800 mt-1 leading-relaxed">{user?.address || '---'}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Medical Records (Vital parameter log matrix table) */}
          {activeTab === 'records' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Biometric Vital Parameters Log</h2>
              <p className="text-xs text-gray-400 mb-6">Live vitals automatically synchronized from clinic token desk diagnostic hardware logs.</p>
              
              <div className="space-y-3">
                {medicalRecords.map(rec => (
                  <div key={rec.id} className="flex justify-between items-center p-4 rounded-2xl bg-gray-50/70 border border-gray-100">
                    <div>
                      <p className="text-sm font-bold text-gray-800">{rec.parameter}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">Recorded on: {rec.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-gray-900">{rec.value}</p>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md mt-1 inline-block">
                        ✓ {rec.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Previous Visits (Doctor appointments timeline tracking) */}
          {activeTab === 'visits' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Previous Consultation Sequences</h2>
              <p className="text-xs text-gray-400 mb-6">Historical list of digital verification tokens processed across partner clinical modules.</p>
              
              <div className="space-y-4">
                {previousVisits.map(visit => (
                  <div key={visit.id} className="p-5 border border-gray-100 rounded-2xl bg-white shadow-sm flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-gray-900 text-sm">{visit.doctor}</h4>
                        <span className="text-[10px] font-medium bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md">{visit.specialty}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2 font-medium">📋 Diagnosis: {visit.diagnosis}</p>
                      <p className="text-[11px] text-gray-400 mt-1">Consultation Date: {visit.date}</p>
                    </div>
                    <span className="text-xs font-extrabold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg">
                      {visit.token}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Medical Files (Uploaded diagnostic attachment sheets) */}
          {activeTab === 'files' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Diagnostic Attachments Repository</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Secure clinical document logs available during token intake processes.</p>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-2 rounded-xl transition shadow-sm">
                  ➕ Upload New File
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {medicalFiles.map(file => (
                  <div key={file.id} className="p-4 border border-gray-100 rounded-2xl bg-gray-50/50 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-lg">
                      📄
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{file.fileName}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{file.size} • {file.type}</p>
                    </div>
                    <button className="text-xs text-blue-600 font-bold hover:underline px-2">
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}