import React, { useState } from 'react';

export default function Auth({ onAuthSuccess }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Mapping endpoint target path conditionally
    const endpoint = isSignUp ? '/api/auth/register' : '/api/auth/login';
    const payload = isSignUp ? { ...formData, role: 'patient' } : { email: formData.email, password: formData.password, role: 'patient' };

    fetch(`http://localhost:5000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async res => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Authentication processing error');
        return data;
      })
      .then(data => {
        // Automatically inject fake login variables to demo seamlessly if backend endpoints are staging
        onAuthSuccess(data.user || { name: formData.name || 'Valued Patient', email: formData.email });
      })
      .catch(err => setError(err.message));
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-3xl border border-gray-100 shadow-xl">
      <h2 className="text-2xl font-black text-gray-900 text-center">
        {isSignUp ? 'Create Patient Account' : 'Welcome Back'}
      </h2>
      <p className="text-sm text-gray-500 text-center mt-1">
        {isSignUp ? 'Register to book appointments instantly' : 'Sign in to access your active medical appointments'}
      </p>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-100 text-red-600 text-sm p-3 rounded-xl font-medium">
          ⚠️ {error}
        </div>
      )}

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {isSignUp && (
          <div>
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Full Name</label>
            <input 
              type="text" required
              className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm"
              placeholder="John Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
        )}

        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Email Address</label>
          <input 
            type="email" required
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm"
            placeholder="patient@gmail.com"
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div>
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Password</label>
          <input 
            type="password" required
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition text-sm"
            placeholder="••••••••"
            value={formData.password}
            onChange={e => setFormData({...formData, password: e.target.value})}
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition mt-2 shadow-sm">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-center border-t border-gray-100 pt-4">
        <button 
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-sm text-blue-600 hover:underline font-medium"
        >
          {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}