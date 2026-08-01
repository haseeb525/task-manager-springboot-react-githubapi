import React from 'react';

export const TaskFilter = ({ currentFilter, onFilterChange, totalCount, completedCount, pendingCount }) => {
  const filters = [
    { key: 'ALL', label: 'All Tasks', count: totalCount },
    { key: 'PENDING', label: 'Pending', count: pendingCount },
    { key: 'COMPLETED', label: 'Completed', count: completedCount },
  ];

  return (
    <div className="flex gap-2 border-b border-slate-200 pb-3 mb-6">
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => onFilterChange(f.key)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 cursor-pointer ${
            currentFilter === f.key
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          {f.label}
          <span className={`px-1.5 py-0.5 rounded-full text-xs ${
            currentFilter === f.key ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-700'
          }`}>
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
};