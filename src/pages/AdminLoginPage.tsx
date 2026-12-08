import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { PublicLayout } from '../layouts/PublicLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { signInDemoAdmin, notify } = useAppState();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleAdminEnter = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter an administrator email address.');
      return;
    }
    signInDemoAdmin(email.trim());
    notify({
      type: 'info',
      title: 'Admin Console Opened',
      description: 'Server-side Firebase Admin RBAC enforces permissions in Modules 2–6.',
    });
    navigate('/admin');
  };

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto px-4 py-16">
        <Card padding="lg">
          <div className="flex items-center gap-2 text-[#0D9488] text-xs font-semibold mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Restricted Administrator Portal</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Admin Sign In</h1>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Manage career roles, industry skill requirements, learning resources, and student
            accounts.
          </p>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleAdminEnter} className="space-y-4" noValidate>
            <div>
              <label htmlFor="admin-email" className="block text-sm font-medium text-slate-700 mb-1">
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@skillnex.edu"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300"
              />
            </div>

            <Button type="submit" variant="secondary" size="lg" className="w-full">
              Continue to Admin Console
            </Button>
          </form>

          <p className="text-xs text-slate-500 mt-5 text-center">
            Looking for your student account?{' '}
            <Link to="/login" className="text-[#1D4ED8] font-medium hover:underline">
              Student Login
            </Link>
          </p>
        </Card>
      </div>
    </PublicLayout>
  );
};
