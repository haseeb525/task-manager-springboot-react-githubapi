import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto py-4">
      <div className="max-w-5xl mx-auto px-4 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Task Flow App. Built with Spring Boot & React.
      </div>
    </footer>
  );
};