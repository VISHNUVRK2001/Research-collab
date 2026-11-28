import React, { useState } from 'react';

const DemoCredentialsPopup = ({ onSelectCredentials }) => {
  const [isOpen, setIsOpen] = useState(true);

  const demoAccounts = [
    {
      role: 'RESEARCHER',
      email: 'researcher1234@gmail.com',
      password: 'respasss@123',
      badgeClass: 'bg-sky-100 text-sky-700 border-sky-200',
      boxClass: 'border-sky-100 bg-sky-50/50 hover:bg-sky-50',
    },
    {
      role: 'MENTOR',
      email: 'mentor1234@gmail.com',
      password: 'menpasss@123',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      boxClass: 'border-amber-100 bg-amber-50/50 hover:bg-amber-50',
    },
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 bg-white/95 text-slate-800 rounded-full shadow-xl border border-slate-200 hover:bg-slate-50 transition-all duration-200 hover:scale-105 active:scale-95 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md"
        aria-label="Open Demo Logins"
        title="View guest demo credentials"
      >
        <span className="text-base">🔑</span>
        <span>Demo Logins</span>
      </button>
    );
  }

  return (
    <aside
      aria-label="Guest Demo Logins"
      className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[350px] bg-white/95 rounded-2xl shadow-2xl border border-slate-200/90 p-4 backdrop-blur-md transition-all duration-200 animate-in fade-in slide-in-from-bottom-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1.5 font-bold text-slate-800 text-sm">
          <span>🔑</span>
          <span>Guest Demo Logins</span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Close demo logins popup"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <p className="text-[11px] text-slate-500 mb-3">
        Click a role to auto-fill credentials:
      </p>

      {/* Account Cards */}
      <div className="space-y-2.5">
        {demoAccounts.map((account) => (
          <div
            key={account.role}
            className={`border rounded-xl p-2.5 flex items-center justify-between gap-2 transition-colors ${account.boxClass}`}
          >
            <div className="flex-1 min-w-0">
              <span
                className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border mb-1 ${account.badgeClass}`}
              >
                {account.role}
              </span>
              <div className="text-[11px] text-slate-700 space-y-0.5">
                <div className="flex items-center gap-1 truncate">
                  <span className="text-slate-400 font-medium w-9 shrink-0">User:</span>
                  <code className="bg-white/90 text-slate-800 px-1.5 py-0.5 rounded border border-slate-200 font-mono text-[10px] sm:text-[11px] truncate">
                    {account.email}
                  </code>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-slate-400 font-medium w-9 shrink-0">Pass:</span>
                  <code className="bg-white/90 text-slate-800 px-1.5 py-0.5 rounded border border-slate-200 font-mono text-[10px] sm:text-[11px]">
                    {account.password}
                  </code>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCredentials(account.email, account.password, account.role)}
              className="shrink-0 bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm transition-all active:scale-95 hover:shadow focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1"
            >
              Auto Fill
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default DemoCredentialsPopup;
