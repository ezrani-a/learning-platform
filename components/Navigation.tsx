// components/Navigation.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { auth } from '@/lib/auth';

export default function Navigation() {
  const [user, setUser] = useState(auth.getCurrentUser());
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setUser(auth.getCurrentUser());
  }, [pathname]);

  const handleSignOut = () => {
    auth.signOut();
    setUser(null);
    window.location.href = '/';
  };

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">LP</span>
            </div>
            <span className="text-xl font-bold gradient-text">LearnPlatform</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/courses" 
              className={`font-medium transition-colors hover:text-primary-600 ${
                isActive('/courses') ? 'text-primary-600' : 'text-gray-700'
              }`}
            >
              Courses
            </Link>
            
            {user && (
              <Link 
                href="/dashboard" 
                className={`font-medium transition-colors hover:text-primary-600 ${
                  isActive('/dashboard') ? 'text-primary-600' : 'text-gray-700'
                }`}
              >
                Dashboard
              </Link>
            )}
            
            <Link 
              href="/about" 
              className="font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              About
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {user.name}!</span>
                <button
                  onClick={handleSignOut}
                  className="btn-secondary text-sm py-2 px-4"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <Link href="/login" className="font-medium text-gray-700 hover:text-primary-600 transition-colors">
                  Sign In
                </Link>
                <Link href="/signup" className="btn-primary text-sm py-2 px-6">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={`h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></div>
              <div className={`h-0.5 bg-gray-700 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`h-0.5 bg-gray-700 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></div>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-slide-in">
            <div className="space-y-4">
              <Link 
                href="/courses" 
                className="block font-medium text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Courses
              </Link>
              
              {user && (
                <Link 
                  href="/dashboard" 
                  className="block font-medium text-gray-700 hover:text-primary-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
              )}
              
              <Link 
                href="/about" 
                className="block font-medium text-gray-700 hover:text-primary-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>

              <div className="pt-4 border-t border-gray-200">
                {user ? (
                  <div className="space-y-3">
                    <p className="text-sm text-gray-600">Signed in as {user.email}</p>
                    <button
                      onClick={() => {
                        handleSignOut();
                        setIsMenuOpen(false);
                      }}
                      className="w-full btn-secondary text-sm py-2"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link 
                      href="/login" 
                      className="block w-full btn-secondary text-sm py-2 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link 
                      href="/signup" 
                      className="block w-full btn-primary text-sm py-2 text-center"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}