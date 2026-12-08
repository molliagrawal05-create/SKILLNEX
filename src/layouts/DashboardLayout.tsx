import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle,
  FileText,
  Target,
  BarChart3,
  Map,
  ClipboardCheck,
  TrendingUp,
  Settings,
  LogOut,
  Menu,
  X,
  Briefcase,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';

interface DashboardLayoutProps {
  title: string;
  breadcrumb?: string;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'My Profile', icon: UserCircle },
  { to: '/resume', label: 'Resume Analysis', icon: FileText },
  { to: '/careers', label: 'Career Roles', icon: Briefcase },
  { to: '/skill-gap', label: 'Skill Gap Analysis', icon: Target },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { to: '/assessments', label: 'Assessments', icon: ClipboardCheck },
  { to: '/progress', label: 'My Progress', icon: TrendingUp },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  title,
  breadcrumb,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, profile, signOut, isSamplePreview, resetStudentData, notify } = useAppState();
  const navigate = useNavigate();

  const handleLogout = () => {
    signOut();
    notify({ type: 'info', title: 'Signed out', description: 'Your session has ended.' });
    navigate('/login');
  };

  const displayName = profile.fullName || user?.fullName || 'Student Account';
  const displaySub = profile.collegeName || user?.email || 'New Student';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0F172A] text-slate-200">
      <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800">
        <Link
          to="/dashboard"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap"
        >
          SKILLNEX AI
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="Student workspace">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="px-2">
          <p className="text-sm font-medium text-white truncate">{displayName}</p>
          <p className="text-xs text-slate-400 truncate">{displaySub}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[260px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F172A]/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-[260px] max-w-[82vw] h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Student Workspace</span>
                <span aria-hidden="true">/</span>
                <span className="truncate">{breadcrumb || title}</span>
              </div>
              <h1 className="text-base sm:text-lg font-semibold text-[#0F172A] truncate">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
              >
                Admin Console
              </Link>
            )}
            <Link
              to="/assessments"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-[#0F172A] transition-colors whitespace-nowrap"
            >
              <BarChart3 className="w-3.5 h-3.5 text-[#1D4ED8]" />
              Take Assessment
            </Link>
          </div>
        </header>

        {isSamplePreview && (
          <div className="bg-blue-50 border-b border-blue-200 px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
            <span>
              <strong>Demonstration Preview Mode:</strong> Viewing sample student profile data to inspect charts and workflows.
            </span>
            <button
              type="button"
              onClick={() => {
                resetStudentData();
                navigate('/onboarding');
              }}
              className="font-medium text-[#1D4ED8] hover:underline whitespace-nowrap cursor-pointer"
            >
              Clear Preview & Start My Profile
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
