import React, { useState } from 'react';

export default function AuthPage({ onLoginSuccess, onBack }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill details");
    
    // Simulate server verification logic response
    onLoginSuccess({ name: email.split('@')[0], email: email });
  };

  return (
    <div className="max-w-md mx-auto mt-20 px-4">
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
        <h2 className="text-2xl font-bold text-gray-900 text-center">Welcome to Dovail</h2>
        <p className="text-sm text-gray-400 text-center mt-1">Sign in to book live tracking appointments</p>
        
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">Email Address</label>
            <input 
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition bg-gray-50"
              placeholder="name@example.com" required
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase">Password</label>
            <input 
              type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 outline-none focus:border-blue-500 transition bg-gray-50"
              placeholder="••••••••" required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition mt-2">
            Sign In & Continue
          </button>
        </form>
        <button onClick={onBack} className="w-full text-center text-sm text-gray-400 hover:text-gray-600 underline mt-4 block">
          Cancel and Go Back
        </button>
      </div>
    </div>
  );
}