import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-tahoe-900 text-white p-6 shadow-lg border-b-4 border-auburn-500 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="bg-auburn-500 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0121 18.382V7.618a1 1 0 01-.553-.894L15 7m0 13V7" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Auburn GBP Auditor</h1>
            <p className="text-auburn-300 text-xs font-medium tracking-widest uppercase">Holiday & Tahoe Traffic Edition</p>
          </div>
        </div>
        <nav className="flex gap-4 text-sm font-medium text-gray-300">
          <span>Powered by Gemini</span>
          <span>•</span>
          <span>Maps & Search Grounding</span>
        </nav>
      </div>
    </header>
  );
};
