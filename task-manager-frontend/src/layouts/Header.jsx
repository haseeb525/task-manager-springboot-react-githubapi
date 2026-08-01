import React from 'react';

export const Header = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
            Q
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-none">Task Flow</h1>
            <p className="text-xs text-slate-500 mt-1">I.Q. Technologies Assessment</p>
          </div>
        </div>
        <div className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">
          IQT-FSD-2026
        </div>
      </div>
    </header>
  );
};