import React from 'react';

export default function AppDownload() {
  return (
    <section className="bg-gradient-to-br from-gray-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 md:p-12 my-12 shadow-xl relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.15),transparent_45%)]" />
      <div className="max-w-2xl relative z-10">
        <span className="bg-blue-500/10 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-500/20">
          Take Dovail With You
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-4">
          Download the Dovail Mobile App
        </h2>
        <p className="text-gray-400 mt-3 text-base md:text-lg max-w-xl">
          Get real-time token tracking alerts, manage medical history, and check prescription logs directly from your smartphone.
        </p>
        
        <div className="flex flex-wrap gap-4 mt-8">
          <a 
            href="https://play.google.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-xl font-medium shadow-lg hover:bg-gray-100 transition duration-200 transform hover:-translate-y-0.5"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5,3.17A2.11,2.11,0,0,0,4.82,4.43V19.57a2.11,2.11,0,0,0,.18,1.26l.06.06L15.35,10.61V13.4L5.06,3.11Z" fill="#EA4335"/>
              <path d="M19.34,14.6l-4-2.3v-2.3l4-2.3a2.1,2.1,0,0,1,0,3.65Z" fill="#FBBC04"/>
              <path d="M5.06,3.11,15.35,10.61l4-2.3L6.34,1.83A2.1,2.1,0,0,0,5.06,3.11Z" fill="#34A853"/>
              <path d="M5.06,20.89a2.1,2.1,0,0,0,1.28,1.28L19.34,14.6l-4-2.3Z" fill="#4285F4"/>
            </svg>
            <div className="text-left">
              <p className="text-[10px] uppercase text-gray-500 font-bold leading-none">Get it on</p>
              <p className="text-sm font-bold leading-tight">Google Play</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}