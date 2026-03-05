import React from 'react';

const PrismLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-gray-50 text-gray-900 transition-colors duration-300">
      <main className="relative pt-16">
        {children}
      </main>
      
      {/* Institutional Footer (Optional/Placeholder) */}
      <footer className="mt-20 py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Collaborative Research Hub. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default PrismLayout;
