import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { Screen } from '../types';

interface SignupPageProps {
  onNavigate: (screen: Screen) => void;
  onSignupSuccess: (name: string, email: string) => void;
}

export default function SignupPage({ onNavigate, onSignupSuccess }: SignupPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      setError('Please tell us your name so we can add it to your quest logs!');
      return;
    }
    if (!email) {
      setError('An email is required for secure tracking!');
      return;
    }
    if (!password || password.length < 4) {
      setError('Please choose a password with at least 4 characters for your safe-vault.');
      return;
    }

    onSignupSuccess(name, email);
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-warm-cream flex items-center justify-center p-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(#E8833A_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      <div className="w-full max-w-lg relative z-10 flex flex-col md:flex-row gap-6 items-center">
        {/* Playful side Mascot Card (Chip the Coding Owl) */}
        <div className="w-full md:w-48 p-6 rounded-2xl bg-gradient-to-br from-warm-accent/15 to-warm-accent/5 border border-warm-accent/20 flex flex-col items-center justify-center text-center self-stretch">
          <div className="w-20 h-20 rounded-full bg-warm-accent/10 border-2 border-warm-accent/30 flex items-center justify-center text-4xl mb-4 shadow-inner animate-pulse">
            🦉
          </div>
          <h3 className="font-extrabold text-warm-text text-sm">Meet Chip the Owl</h3>
          <p className="text-xs text-warm-text/70 mt-1 leading-relaxed">
            "Hoot! Register details to get your standard starter pack: 100 XP & first-day streak shield!"
          </p>
          <div className="mt-4 inline-flex items-center gap-1 bg-warm-card border border-warm-border px-2 py-0.5 rounded text-[10px] text-warm-accent font-bold">
            <Sparkles className="w-3 h-3 text-warm-accent" /> Starter Kit Ready
          </div>
        </div>

        {/* Signup Form Card */}
        <div className="flex-1 w-full bg-warm-card border-2 border-warm-border rounded-2xl p-8 shadow-sm">
          <div className="mb-6 text-center md:text-left">
            <h2 className="text-2xl font-extrabold text-warm-text mb-1">Begin Your Adventure</h2>
            <p className="text-sm text-warm-text/60 font-medium">Create your friendly DSA record profile</p>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg mb-4 text-center font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-warm-text/70 mb-1.5">
                Explorer Name / Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-warm-text/40">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="name-input-signup"
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setError(''); }}
                  placeholder="e.g. Nikita"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-warm-border focus:border-warm-accent bg-transparent outline-none transition-colors text-sm text-warm-text font-medium"
                />
              </div>
            </div>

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
                  id="email-input-signup"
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
              <label className="block text-xs font-bold uppercase tracking-wider text-warm-text/70 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-warm-text/40">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password-input-signup"
                  type="password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  placeholder="At least 4 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-warm-border focus:border-warm-accent bg-transparent outline-none transition-colors text-sm text-warm-text font-medium"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              id="submit-signup-btn"
              type="submit"
              className="w-full py-3 mt-2 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white font-bold tracking-wide transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              Start Learning Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Nav to Sign In */}
          <div className="mt-6 text-center text-sm text-warm-text/70 border-t border-warm-border pt-4">
            Already registered?{' '}
            <button
              id="goto-login-btn"
              onClick={() => onNavigate('login')}
              className="text-warm-accent font-extrabold hover:underline"
            >
              Sign In to account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
