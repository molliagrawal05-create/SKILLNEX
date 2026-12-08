import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppState } from '../context/AppStateContext';

const EDUCATION_LEVELS = [
  'Undergraduate (B.Tech / B.E.)',
  'Undergraduate (B.Sc / BCA)',
  'Postgraduate (M.Tech / MCA / M.Sc)',
  'Diploma / Associate',
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { signInDemoStudent, notify } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVELS[0]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !collegeName.trim()) {
      setError('Please complete your full name, email address, and college name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      signInDemoStudent(fullName, email, collegeName, educationLevel);
      setSubmitting(false);
      notify({
        type: 'success',
        title: 'Registration complete',
        description: 'Let us finish setting up your academic profile.',
      });
      navigate('/onboarding');
    }, 350);
  };

  const handleGoogleContinue = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      signInDemoStudent(
        fullName.trim() || 'Student User',
        email.trim() || 'student@college.edu',
        collegeName,
        educationLevel
      );
      setSubmitting(false);
      notify({
        type: 'info',
        title: 'Proceeding to Onboarding',
        description: 'Live Firebase Google Sign-In will connect in Module 2.',
      });
      navigate('/onboarding');
    }, 300);
  };

  return (
    <PublicLayout>
      <div className="max-w-lg mx-auto px-4 py-12 sm:py-16">
        <Card padding="lg">
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">
              Create Student Account
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Register to analyze your skills, upload your resume, and build your roadmap.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full mb-5"
            onClick={handleGoogleContinue}
            loading={submitting}
          >
            Continue with Google
          </Button>

          <div className="relative flex py-2 items-center mb-5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink mx-3 text-xs text-slate-400">or register with details</span>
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
              <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Priya Nair"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="priya@university.edu"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-college" className="block text-sm font-medium text-slate-700 mb-1">
                  College Name
                </label>
                <input
                  id="reg-college"
                  type="text"
                  required
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="Institute of Technology"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label htmlFor="reg-level" className="block text-sm font-medium text-slate-700 mb-1">
                  Education Level
                </label>
                <select
                  id="reg-level"
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="reg-pass"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label htmlFor="reg-confirm" className="block text-sm font-medium text-slate-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" loading={submitting}>
              Create Account & Continue
            </Button>
          </form>

          <p className="text-xs text-slate-500 mt-5 text-center">
            Already registered?{' '}
            <Link to="/login" className="text-[#1D4ED8] font-medium hover:underline">
              Sign in here
            </Link>
          </p>
        </Card>
      </div>
    </PublicLayout>
  );
};
