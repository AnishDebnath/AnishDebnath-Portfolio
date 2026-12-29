import React from 'react';

export const PageLoader: React.FC = () => (
  <div
    className="min-h-[60vh] flex items-center justify-center"
    role="status"
    aria-label="Loading page"
  >
    <div className="w-6 h-6 rounded-full border-2 border-neutral-300 border-t-[#f2512d] animate-spin" />
  </div>
);
