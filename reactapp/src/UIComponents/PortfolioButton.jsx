import React from 'react';

const PortfolioButton = () => {
  return (
    <a
      href="https://www.vishnurk.online/#work"
      className="fixed bottom-5 left-5 z-50 flex items-center gap-2 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-950 text-white rounded-full shadow-2xl border border-slate-700/60 backdrop-blur-md text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      aria-label="Back to Portfolio"
      title="Return to Vishnu's Portfolio"
    >
      <svg
        className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.5"
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
      <span>Back to Portfolio</span>
    </a>
  );
};

export default PortfolioButton;
