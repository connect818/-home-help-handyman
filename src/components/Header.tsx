'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');

  // Dashboard has its own slim header
  if (isDashboard) {
    return (
      <header className="bg-navy-500 text-white sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span className="text-xl">🔧</span>
              <span className="text-lg font-bold">Home Help Handyman</span>
            </Link>
            <Link
              href="/"
              className="text-white/70 hover:text-white text-sm transition-colors"
            >
              Logout
            </Link>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="bg-navy-500 text-white sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🔧</span>
            <span className="text-xl font-bold">Home Help Handyman</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/login" className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-lg font-semibold transition-colors">
              Log in
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-navy-400 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 animate-slide-down">
            <div className="flex flex-col gap-3">
              <Link href="/login" className="bg-teal-500 hover:bg-teal-600 px-4 py-2 rounded-lg font-semibold text-center" onClick={() => setMobileOpen(false)}>
                Log in
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}