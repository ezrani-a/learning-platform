'use client';

import { useState } from 'react';

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-bold text-gray-900">
          <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">LP</span>
          <span>Learning Platform</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          <a href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</a>
          <a href="/courses" className="text-gray-700 hover:text-blue-600">Courses</a>
          <a href="/exercises" className="text-gray-700 hover:text-blue-600">Exercises</a>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="/login" className="btn-secondary">Sign in</a>
          <a href="/signup" className="btn-primary">Get started</a>
        </div>

        <button
          className="md:hidden w-10 h-10 grid place-items-center rounded-lg border"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t animate-slide-in">
          <div className="px-4 py-3 space-y-2">
            <a href="/dashboard" className="block py-2">Dashboard</a>
            <a href="/courses" className="block py-2">Courses</a>
            <a href="/exercises" className="block py-2">Exercises</a>
            <div className="pt-2 flex items-center gap-2">
              <a href="/login" className="btn-secondary">Sign in</a>
              <a href="/signup" className="btn-primary">Get started</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


