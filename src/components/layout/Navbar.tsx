'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Cross } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={{ backgroundColor: '#0A2540' }} className="sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div
              style={{ backgroundColor: '#00B4A6' }}
              className="w-8 h-8 rounded-md flex items-center justify-center text-white font-bold text-sm"
            >
              ✚
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Med<span style={{ color: '#00B4A6' }}>Roles</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/jobs" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Jobs
            </Link>
            <Link href="/salaries" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              Salaries
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
              About
            </Link>
            <Link
              href="/post-job"
              style={{ backgroundColor: '#00B4A6' }}
              className="text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Post a Job
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ backgroundColor: '#0A2540' }} className="md:hidden border-t border-gray-700">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link href="/jobs" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>
              Jobs
            </Link>
            <Link href="/salaries" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>
              Salaries
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setMobileOpen(false)}>
              About
            </Link>
            <Link
              href="/post-job"
              style={{ backgroundColor: '#00B4A6' }}
              className="text-white px-4 py-2 rounded-lg text-sm font-semibold text-center hover:opacity-90"
              onClick={() => setMobileOpen(false)}
            >
              Post a Job
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
