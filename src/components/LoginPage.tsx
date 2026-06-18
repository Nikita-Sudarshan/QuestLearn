import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, BookOpen } from 'lucide-react';
import { Screen } from '../types';

interface LoginPageProps {
  onNavigate: (screen: Screen) => void;
  onLoginSuccess: (name: string, email: string) => void;
}

export default function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please fill in your magic learning email Address!');
      return;
    }
    if (!password) {
      setError('Password cannot be blank!');
      return;
    }
    if (password.length < 4) {
      setError('Password must contain at least 4 characters.');
      return;
    }

    // Capture first part of email as mock name if needed, or default
    const derivedName = email.split('@')[0];
    const capitalizedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);

    onLoginSuccess(capitalizedName || 'Quest Explorer', email);
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(#E8833A_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand Label */}
        <div className="flex items-center gap-2 justify-center mb-8 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="w-10 h-10 rounded-xl bg-warm-accent flex items-center justify-center text-white font-extrabold shadow-sm">
            Q
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-warm-text">QuestLearn</span>
        </div>

        {/* Core Card */}
        <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-8 shadow-sm">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-extrabold text-warm-text mb-2">Welcome Back!</h2>
            <p className="text-sm text-warm-text/60 font-medium">Continue your learning journey</p>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg mb-4 text-center font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-warm-text/70 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-warm-text/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email-input-login"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  placeholder="nikita@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-warm-border focus:border-warm-accent bg-transparent outline-none transition-colors text-sm text-warm-text font-medium"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-warm-text/70">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setError('💡 No worries! In this friendly prototype, you can log in with any arbitrary credentials.')}
                  className="text-xs text-warm-accent hover:underline font-semibold"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-warm-text/40">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password-input-login"
                  type="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-warm-border focus:border-warm-accent bg-transparent outline-none transition-colors text-sm text-warm-text font-medium"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-login-btn"
              type="submit"
              className="w-full py-3 mt-2 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white font-bold tracking-wide transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              Log In
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick-play help box */}
          <div className="mt-6 p-3 rounded-lg bg-warm-cream/50 border border-warm-border text-center">
            <p className="text-xs text-warm-text/60">
              💡 <span className="font-bold">Sandbox Mode Active</span>: Enter any username or credentials to start your quest right away! No verification required.
            </p>
          </div>

          {/* Nav to Sign Up */}
          <div className="mt-6 text-center text-sm text-warm-text/70 border-t border-warm-border pt-4">
            New to QuestLearn?{' '}
            <button
              id="goto-signup-btn"
              onClick={() => onNavigate('signup')}
              className="text-warm-accent font-extrabold hover:underline"
            >
              Create dynamic profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
