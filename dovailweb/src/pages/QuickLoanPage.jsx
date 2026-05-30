import React, { useState } from 'react';

export default function QuickLoanPage({ user, onBack }) {
  // Interactive Slider States
  const [loanAmount, setLoanAmount] = useState(50000); // Default to ₹50,000
  const [tenureMonths, setTenureMonths] = useState(12); // Default to 12 months
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Core financial constants
  const interestRateAnnual = 10.5; // Competitive medical lending interest rate (10.5%)
  
  // ⚡ Instant EMI Calculation Formula 
  const monthlyRate = (interestRateAnnual / 12) / 100;
  const emiCalculation = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1)
  );
  
  const totalRepayment = emiCalculation * tenureMonths;
  const totalInterest = totalRepayment - loanAmount;

  return (
    <div className="min-h-screen bg-[#f4f6fb] pb-24">
      {/* Upper Navigation Header Grid */}
      <div className="max-w-5xl mx-auto px-6 pt-12 text-center">
        <button 
          onClick={onBack} 
          className="text-sm text-blue-600 hover:underline mb-4 inline-flex items-center gap-1 font-semibold"
        >
          ← Back to Dashboard
        </button>
        
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">
          Instant Medical Care Financing
        </h1>
        <p className="text-gray-500 mt-2 text-sm max-w-xl mx-auto">
          Don't delay urgent treatments. Get pre-approved healthcare credits directly disbursed to your partner clinic or hospital desk within 10 minutes.
        </p>
      </div>

      {/* Main Multi-Column Calculator Grid Area */}
      <main className="max-w-5xl mx-auto px-6 mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE SLIDER PANELS (Takes up 2 columns) */}
        <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-8">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            📊 Configure Funding Requirements
          </h2>

          {/* Slider 1: Loan Amount Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-500">Required Amount</span>
              <span className="text-2xl font-black text-blue-600">₹{loanAmount.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="10000" 
              max="500000" 
              step="5000"
              value={loanAmount} 
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-gray-400 font-bold mt-1.5 uppercase">
              <span>₹10,000 Min</span>
              <span>₹5,00,000 Max Limit</span>
            </div>
          </div>

          {/* Slider 2: Tenure Months Selection */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-gray-500">Repayment Period</span>
              <span className="text-base font-bold text-gray-800">{tenureMonths} Months</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[3, 6, 12, 24].map((months) => (
                <button
                  key={months}
                  onClick={() => setTenureMonths(months)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition ${
                    tenureMonths === months 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {months} Mo
                </button>
              ))}
            </div>
          </div>

          {/* Verification Step Checklist */}
          <div className="pt-6 border-t border-gray-50 space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Required Instant Verification Documents</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs font-semibold text-gray-700 flex items-center gap-2">
                ✅ Aadhaar Card linked to Mobile OTP
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs font-semibold text-gray-700 flex items-center gap-2">
                📋 Live Bank Statement (Last 3 Mos)
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REPAYMENT METRIC SUMMARY BREAKDOWN */}
        <div className="md:col-span-1 bg-gray-900 rounded-3xl p-6 text-white flex flex-col justify-between shadow-xl">
          <div>
            <h3 className="text-sm font-bold opacity-70 uppercase tracking-widest">Estimated Summary</h3>
            
            {/* Primary EMI Figure */}
            <div className="mt-6 border-b border-white/10 pb-6">
              <p className="text-[11px] text-gray-400 font-medium">Monthly Installment (EMI)</p>
              <p className="text-4xl font-black tracking-tight text-emerald-400 mt-1">₹{emiCalculation.toLocaleString('en-IN')}</p>
              <p className="text-[11px] text-gray-400 mt-1">Calculated at flat {interestRateAnnual}% interest p.a.</p>
            </div>

            {/* Minor Cost Node Rows */}
            <div className="mt-6 space-y-3.5 text-xs font-medium">
              <div className="flex justify-between">
                <span className="text-gray-400">Principal Requested:</span>
                <span>₹{loanAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Interest Accrued:</span>
                <span className="text-amber-400">+ ₹{totalInterest.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-3 text-sm font-bold">
                <span className="text-gray-300">Total Repayment Amount:</span>
                <span>₹{totalRepayment.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Action Call to Submission */}
          <div className="mt-8">
            <label className="flex items-start gap-2.5 cursor-pointer mb-4">
              <input 
                type="checkbox" 
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded accent-blue-500 cursor-pointer"
              />
              <span className="text-[10px] leading-relaxed text-gray-400 font-medium">
                I authorize Dovail Health to execute a soft credit score check to compute instantaneous pre-approval matrices.
              </span>
            </label>

            <button
              disabled={!agreedToTerms}
              onClick={() => alert(`Initiating direct mobile OTP underwriting logic for user node: ${user?.name || 'Guest'}...`)}
              className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider transition text-center shadow-md ${
                agreedToTerms 
                  ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-900/30' 
                  : 'bg-white/10 text-white/30 cursor-not-allowed'
              }`}
            >
              🚀 Apply & Disburse Instantly
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}