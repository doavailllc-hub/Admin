import React from 'react';

export default function Navbar({ onNavigate, activePage, user, onLogout }) {
  const menuItems = [
    { id: 'doctors', label: 'Doctors', icon: '🩺' },
    { id: 'hospitals', label: 'Hospitals', icon: '🏥' },
    { id: 'labs', label: 'Lab & Scanning', icon: '🔬' },
    { id: 'membership', label: 'Membership', icon: '👑' },
    { id: 'loans', label: 'Quick Loan', icon: '💸' },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 py-3.5 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Identity */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('doctors')}>
          <span className="text-xl font-black text-gray-900 tracking-tight flex items-center gap-1.5">
            <span className="text-blue-600">Dovail</span>Health
          </span>
        </div>
        
        {/* Core Links Row */}
        <div className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive 
                    ? 'bg-blue-50 text-blue-600 shadow-sm border border-blue-100/50' 
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </div>
        
        {/* Profile State Controls */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              {/* Clickable Profile Badge Button */}
              <button 
                onClick={() => onNavigate('profile')} 
                className={`text-xs border px-3 py-1.5 rounded-full font-bold transition-all duration-150 flex items-center gap-1 ${
                  activePage === 'profile' 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                    : 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100'
                }`}
              >
                <span>👤</span> {user.name}
              </button>
              
              <button onClick={onLogout} className="text-xs text-red-500 font-medium hover:underline">
                Logout
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('auth')}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-100"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}