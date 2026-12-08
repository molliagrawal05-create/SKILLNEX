import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
          >
            SKILLNEX AI
          </Link>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            aria-label="Primary navigation"
          >
            <Link
              to="/"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </Link>
            {isHome ? (
              <>
                <a
                  href="#features"
                  className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                >
                  How It Works
                </a>
              </>
            ) : (
              <>
                <Link
                  to="/#features"
                  className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                >
                  Features
                </Link>
                <Link
                  to="/#how-it-works"
                  className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
                >
                  How It Works
                </Link>
              </>
            )}
            <Link
              to="/login"
              className="hover:text-[#0F172A] transition-colors whitespace-nowrap shrink-0"
            >
              Login
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link to="/register" className="hidden sm:inline-flex">
              <Button variant="primary" size="md">
                Get Started
              </Button>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0F172A]"
            >
              Home
            </Link>
            <a
              href="/#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0F172A]"
            >
              Features
            </a>
            <a
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0F172A]"
            >
              How It Works
            </a>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#0F172A]"
            >
              Login
            </Link>
            <div className="pt-2">
              <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <p className="font-display text-lg font-bold text-white">SKILLNEX AI</p>
              <p className="text-sm text-slate-400 mt-2 max-w-md leading-relaxed">
                Your Skills. Your Future. Your Industry Readiness. Evidence-weighted skill gap
                analysis and personalized career learning paths built for college students.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Platform</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/#how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="/#features" className="hover:text-white transition-colors">
                    Skill Gap Engine
                  </a>
                </li>
                <li>
                  <Link to="/careers" className="hover:text-white transition-colors">
                    Career Roles
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" className="hover:text-white transition-colors">
                    Student Workspace
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Access & Contact</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/register" className="hover:text-white transition-colors">
                    Student Registration
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Student Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/admin/login" className="hover:text-white transition-colors">
                    Admin Console
                  </Link>
                </li>
                <li className="text-slate-400 pt-1">support@skillnex.edu</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} SKILLNEX AI. All rights reserved.</p>
            <p>Readiness indicators are evidence-based estimates, not employment guarantees.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
