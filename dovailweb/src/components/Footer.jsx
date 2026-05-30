import React from 'react';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleLegalAlert = (docName) => {
    alert(`Opening digital archive framework for Dovail Health ${docName}...`);
  };

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Segment: 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-50">
          
          {/* Column 1: Brand Pitch */}
          <div className="space-y-4">
            <div className="cursor-pointer" onClick={() => onNavigate('doctors')}>
              <span className="text-xl font-black text-gray-900 tracking-tight">
                <span className="text-blue-600">Dovail</span>Health
              </span>
            </div>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              Integrated primary care automation, certified laboratory access, and instant medical micro-financing across regional clinical hubs.
            </p>
            <div className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-100/50 rounded-lg px-3 py-1.5 inline-block font-bold">
              ● Central Server Connected
            </div>
          </div>

          {/* Column 2: Quick Operations Navigation Shortcuts */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest">Medical Services</h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-500">
              <li>
                <button onClick={() => onNavigate('doctors')} className="hover:text-blue-600 transition">OPD Doctor Search</button>
              </li>
              <li>
                <button onClick={() => onNavigate('hospitals')} className="hover:text-blue-600 transition">Network Hospitals</button>
              </li>
              <li>
                <button onClick={() => onNavigate('labs')} className="hover:text-blue-600 transition">Lab & Scanning Hubs</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Premium Products */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest">Premium Core</h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-500">
              <li>
                <button onClick={() => onNavigate('membership')} className="hover:text-blue-600 transition">Dovail Plus Packages</button>
              </li>
              <li>
                <button onClick={() => onNavigate('loans')} className="hover:text-blue-600 transition">Instant Care Credit Line</button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Clinical Support Node */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest">Support Node</h4>
            <p className="text-xs text-gray-600 font-bold leading-normal">
              📍 Calicut Clinic Branch HQ<br />
              <span className="text-gray-400 font-medium">Kerala, India</span>
            </p>
            <p className="text-xs font-semibold text-gray-400">
              📧 support@dovailhealth.com
            </p>
          </div>

        </div>

        {/* Bottom Segment: Corporate Disclaimers & Legal Links */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-medium text-gray-400 text-center sm:text-left">
            &copy; {currentYear} Dovail Health Private Limited. All clinical token logs secured under national data infrastructure standards.
          </p>
          
          {/* Legal Document Links Row */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] font-bold text-gray-400">
            <button onClick={() => handleLegalAlert('Terms and Conditions')} className="hover:text-gray-900 transition">
              Terms & Conditions
            </button>
            <button onClick={() => handleLegalAlert('Privacy Policy')} className="hover:text-gray-900 transition">
              Privacy Policy
            </button>
            <button onClick={() => handleLegalAlert('Refund Standards')} className="hover:text-gray-900 transition">
              Cancellation & Refunds
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}