import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { signInDemoStudent, notify } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Enter your password.');
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      signInDemoStudent(email.split('@')[0], email);
      setLoading(false);
      notify({
        type: 'success',
        title: 'Signed in',
        description: 'Welcome back to your SKILLNEX AI workspace.',
      });
      navigate('/dashboard');
    }, 300);
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    window.setTimeout(() => {
      signInDemoStudent('Student Account', email.trim() || 'student@college.edu');
      setLoading(false);
      notify({
        type: 'info',
        title: 'Workspace preview active',
        description: 'Live Google Sign-In connects in Module 2.',
      });
      navigate('/dashboard');
    }, 300);
  };

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto px-4 py-14 sm:py-20">
        <Card padding="lg">
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Student Sign In</h1>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Access your skill gap report, personalized roadmap, and assessment history.
          </p>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full mb-5"
            onClick={handleGoogleSignIn}
            loading={loading}
          >
            Sign in with Google
          </Button>

          <div className="relative flex py-2 items-center mb-5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink mx-3 text-xs text-slate-400">or sign in with email</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-[#1D4ED8] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              New student?{' '}
              <Link to="/register" className="text-[#1D4ED8] font-medium hover:underline">
                Create account
              </Link>
            </span>
            <Link to="/admin/login" className="hover:text-[#0F172A] transition-colors">
              Admin Login
            </Link>
          </div>
        </Card>
      </div>
    </PublicLayout>
  );
};
