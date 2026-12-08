import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogOut, ArrowLeft } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

interface AdminLayoutProps {
  title: string;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ title, children }) => {
  const { user, signOut, notify } = useAppState();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    notify({ type: 'info', title: 'Admin signed out' });
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <header className="bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-5 h-5 text-[#0D9488] shrink-0" />
            <span className="font-display font-bold text-base tracking-tight whitespace-nowrap">
              SKILLNEX AI Admin
            </span>
            <span className="hidden sm:inline text-slate-500">/</span>
            <span className="hidden sm:inline text-sm text-slate-300 truncate">{title}</span>
          </div>

          <div className="flex items-center gap-4 text-sm shrink-0">
            <span className="hidden md:inline text-xs text-slate-400">
              {user?.email || 'Admin Session'}
            </span>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Student View
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
};
