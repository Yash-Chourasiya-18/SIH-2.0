import React from 'react';

interface WebLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function WebLayout({ children, className = '' }: WebLayoutProps) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 ${className}`}>
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#4dabf7]/5 to-[#69db7c]/5 rounded-full blur-3xl transform translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#69db7c]/5 to-[#ffd43b]/5 rounded-full blur-3xl transform -translate-x-48 translate-y-48"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-br from-[#ffd43b]/5 to-[#4dabf7]/5 rounded-full blur-2xl transform -translate-x-16 -translate-y-16"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}