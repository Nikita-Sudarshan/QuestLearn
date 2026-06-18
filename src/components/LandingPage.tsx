import React from 'react';
import { Compass, BookOpen, Flame, Award, ArrowRight, Shield, Terminal, Star } from 'lucide-react';
import { Screen } from '../types';

interface LandingPageProps {
  onNavigate: (screen: Screen) => void;
  isLoggedIn: boolean;
}

export default function LandingPage({ onNavigate, isLoggedIn }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-warm-cream flex flex-col transition-colors duration-300">
      {/* Dynamic light cozy pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#E8833A_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      {/* Hero Core */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center justify-center relative z-10 text-center">
        {/* Playful badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-warm-accent/10 border border-warm-accent/20 text-warm-accent font-semibold text-xs md:text-sm tracking-wide mb-6">
          <Star className="w-4 h-4 fill-warm-accent text-warm-accent" />
          The Cozy Gamified Way to Master DSA
        </div>

        {/* Tagline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-warm-text leading-[1.1] mb-6">
          Learn DSA through <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-accent to-[#D26E28] relative">
            playable quests
          </span>
        </h1>

        {/* Cozy short description */}
        <p className="text-base md:text-xl text-warm-text/75 max-w-2xl font-medium leading-relaxed mb-10">
          Step into a storytelling universe. Choose your world—whether high-tech servers or ancient kingdoms—and master stacks, queues, and recursion through fun missions and interactive questions.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-16">
          <button
            id="start-learning-landing-btn"
            onClick={() => onNavigate(isLoggedIn ? 'dashboard' : 'signup')}
            className="group px-8 py-4 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white font-bold text-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer"
          >
            Start Learning
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            id="browse-topics-landing-btn"
            onClick={() => onNavigate(isLoggedIn ? 'topic-selection' : 'login')}
            className="px-8 py-4 rounded-xl bg-warm-card border-2 border-warm-border text-warm-text hover:bg-warm-cream/50 hover:border-warm-accent/30 font-bold text-lg transition-all cursor-pointer"
          >
            {isLoggedIn ? 'Topic Selector' : 'Sign In'}
          </button>
        </div>

        {/* Interactive Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-6 text-left">
          {/* Card 1 */}
          <div className="p-6 rounded-2xl bg-warm-card border border-warm-border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-warm-accent/10 flex items-center justify-center text-warm-accent mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-warm-text mb-2">Narrative Story Universes</h3>
            <p className="text-warm-text/70 text-sm leading-relaxed">
              Play DSA under 4 alternate realities: Hackers, Fantasy Kings, Astronauts, or Chemical Labs. Choose your favorite atmosphere!
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-2xl bg-warm-card border border-warm-border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-warm-green/10 flex items-center justify-center text-warm-green mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-warm-text mb-2">Cozy Simplified DSA</h3>
            <p className="text-warm-text/70 text-sm leading-relaxed">
              Say goodbye to dry, clinical textbook explanations. We explain complex memory rules using playful analogies and beautiful graphs.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-2xl bg-warm-card border border-warm-border shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-xl bg-warm-blue/10 flex items-center justify-center text-warm-blue mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-warm-text mb-2">Earn Real XP & Badges</h3>
            <p className="text-warm-text/70 text-sm leading-relaxed">
              Earn XP on completed topics. Maintain streaks to earn custom master badges, and chart your course toward algorithmic knighthood.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-warm-border py-8 text-center text-xs md:text-sm text-warm-text/50 relative z-10 bg-warm-card/40">
        <p>© 2026 QuestLearn. Built by thoughtful developers for curious computer science students.</p>
      </footer>
    </div>
  );
}
