import React, { useState } from 'react';

export default function PricingPage({ onBack }) {
  // State to toggle between Monthly and Annual packages
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'annual'

  // Premium tiered plans data
  const plans = [
    {
      id: 'essential',
      name: 'Essential Care',
      tagline: 'Perfect for individuals needing reliable, fast-track access.',
      priceMonthly: 250,
      priceAnnual: 199, // Discounted rate per month when paid annually
      popular: false,
      accentColor: 'border-gray-200 text-gray-900',
      btnStyle: 'bg-gray-900 hover:bg-black text-white',
      perks: [
        '1 Free Tele-consultation per month',
        '10% Discount on Labs & Scanning',
        'Digital Token Token Queue tracking',
        'Standard customer care pipeline'
      ]
    },
    {
      id: 'professional',
      name: 'Professional Health',
      tagline: 'Our recommended plan for comprehensive family protection.',
      priceMonthly: 499,
      priceAnnual: 399,
      popular: true,
      accentColor: 'border-blue-500 ring-2 ring-blue-600/20 bg-white',
      btnStyle: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-200',
      perks: [
        'Unlimited Doctor Tele-consults',
        '20% Discount on Labs & Scanning',
        'Instant Priority Token Booking',
        '1 Free At-Home Sample Collection / mo',
        'Centralized Family Medical Files panel'
      ]
    },
    {
      id: 'elite',
      name: 'Elite VIP',
      tagline: 'Premium all-inclusive medical concierge for ultimate peace of mind.',
      priceMonthly: 999,
      priceAnnual: 799,
      popular: false,
      accentColor: 'border-gray-900 bg-gray-900 text-white',
      btnStyle: 'bg-white hover:bg-gray-100 text-gray-900 font-extrabold',
      perks: [
        'Unlimited Doctor Tele-consults & Callouts',
        '40% Fixed Discount on Labs & Scans',
        'Zero Waiting Room Guarantee (VIP Queue)',
        'Unlimited Free Home Sample Pickups',
        'Dedicated 24/7 Medical Care Manager'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f4f6fb] pb-24">
      {/* Header Container */}
      <div className="max-w-6xl mx-auto px-6 pt-12 text-center">
        <button 
          onClick={onBack} 
          className="text-sm text-blue-600 hover:underline mb-6 inline-flex items-center gap-1 font-semibold"
        >
          ← Back to Dashboard
        </button>
        
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
          Simple, Transparent Plans
        </h1>
        <p className="text-gray-500 mt-3 text-base max-w-xl mx-auto">
          Skip the billing lines and unlock deep diagnostic savings. Choose the tier that matches your family's healthcare routine.
        </p>

        {/* 🔄 Professional Billing Cycle Toggle Switch */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-400'}`}>
            Monthly
          </span>
          <button 
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
            className="w-14 h-8 bg-white border border-gray-200 rounded-full p-1 relative transition duration-200 focus:outline-none shadow-inner"
          >
            <div 
              className={`w-6 h-6 bg-blue-600 rounded-full transition duration-200 transform ${
                billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-400'}`}>
              Yearly Billing
            </span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
              Save 20%
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Matrix Layout Grid */}
      <main className="max-w-6xl mx-auto px-6 mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const currentPrice = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
          
          return (
            <div 
              key={plan.id}
              className={`border rounded-3xl p-8 flex flex-col justify-between relative transition duration-200 hover:shadow-lg ${plan.accentColor}`}
            >
              {/* Popular Badge Overlay */}
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                  Most Popular Choice
                </span>
              )}

              <div>
                {/* Plan Header */}
                <h3 className="text-xl font-black tracking-tight">{plan.name}</h3>
                <p className={`text-xs mt-2 font-medium leading-relaxed ${plan.id === 'elite' ? 'text-gray-300' : 'text-gray-400'}`}>
                  {plan.tagline}
                </p>

                {/* Pricing Core Segment */}
                <div className="mt-6 flex items-baseline gap-1 border-b border-gray-100 pb-6">
                  <span className="text-5xl font-black tracking-tight">₹{currentPrice}</span>
                  <span className={`text-sm font-semibold ${plan.id === 'elite' ? 'text-gray-300' : 'text-gray-400'}`}>
                    / month
                  </span>
                </div>

                {/* Features Checklist */}
                <ul className="mt-8 space-y-4">
                  {plan.perks.map((perk, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm font-medium">
                      <span className="text-blue-500 font-bold flex-shrink-0">✓</span>
                      <span className={plan.id === 'elite' ? 'text-gray-100' : 'text-gray-700'}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Get Now Conversion Action Button */}
              <button
                onClick={() => alert(`Redirecting to live payment gateway for ${plan.name} (${billingCycle} subscription bundle)...`)}
                className={`w-full mt-10 py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide text-center transition ${plan.btnStyle}`}
              >
                Get Started Now
              </button>
            </div>
          );
        })}
      </main>

      {/* Trust Guarantee Sticky Subtext */}
      <div className="text-center mt-12 text-xs text-gray-400 font-medium">
        🔒 Encrypted, safe checkout. Cancel, upgrade, or downgrade your active parameters anytime right from your Profile panel.
      </div>
    </div>
  );
}