import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setSent(true);
  };

  return (
    <PublicLayout>
      <div className="max-w-md mx-auto px-4 py-16">
        <Card padding="lg">
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">Account Recovery</h1>
          <p className="text-sm text-slate-600 mt-1 mb-6">
            Enter your registered email address for password reset or Google Sign-In recovery instructions.
          </p>

          {sent ? (
            <div className="p-4 rounded-lg bg-teal-50 border border-teal-200 text-sm text-slate-800 space-y-2">
              <p className="font-medium text-[#0F766E]">Recovery Guidance Ready</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Since SKILLNEX AI uses Google Sign-In with Firebase Authentication, if you sign in
                with Google you can manage your credentials directly through your Google Account
                security settings.
              </p>
              <div className="pt-2">
                <Link to="/login">
                  <Button variant="primary" size="sm">
                    Return to Sign In
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700"
                >
                  {error}
                </div>
              )}
              <div>
                <label htmlFor="fp-email" className="block text-sm font-medium text-slate-700 mb-1">
                  Registered Email Address
                </label>
                <input
                  id="fp-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Request Recovery Link
              </Button>
            </form>
          )}

          <p className="text-xs text-slate-500 mt-5 text-center">
            Remembered your credentials?{' '}
            <Link to="/login" className="text-[#1D4ED8] font-medium hover:underline">
              Back to Login
            </Link>
          </p>
        </Card>
      </div>
    </PublicLayout>
  );
};
