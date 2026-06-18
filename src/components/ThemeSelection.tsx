import React from 'react';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { Screen, WorldTheme } from '../types';
import { WORLDS } from '../data';

interface ThemeSelectionProps {
  activeWorld: WorldTheme;
  onNavigate: (screen: Screen) => void;
  onSelectWorld: (worldName: WorldTheme) => void;
}

export default function ThemeSelection({ activeWorld, onNavigate, onSelectWorld }: ThemeSelectionProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Back button */}
      <div className="mb-6">
        <button
          onClick={() => onNavigate('dashboard')}
          className="inline-flex items-center gap-2 text-sm font-bold text-warm-text/70 hover:text-warm-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>

      {/* Header */}
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-warm-accent">Interactive Story Themes</span>
        <h2 className="text-3xl font-extrabold text-warm-text mt-1">Select Your Quest Universe</h2>
        <p className="text-sm text-warm-text/60 mt-2">
          QuestLearn converts standard technical DSA explanations and quiz challenges into localized narrative scenarios. Which world makes you feel inspired to learn?
        </p>
      </div>

      {/* Theme Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {WORLDS.map((world) => {
          const isSelected = activeWorld === world.name;

          return (
            <div
              key={world.name}
              id={`world-card-${world.name.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectWorld(world.name)}
              className={`p-6 bg-warm-card border-2 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-warm-accent ring-2 ring-warm-accent/10 shadow-md transform -translate-y-0.5'
                  : 'border-warm-border hover:border-warm-accent/30 hover:shadow-xs'
              }`}
            >
              <div>
                {/* Header aspect */}
                <div className="flex justify-between items-start mb-4">
                  <div className="text-4xl p-2.5 rounded-xl bg-warm-cream border border-warm-border/50 select-none shadow-xs">
                    {world.emoji}
                  </div>

                  {isSelected && (
                    <span className="inline-flex items-center gap-1 bg-warm-accent/10 text-warm-accent px-2.5 py-1 rounded-full text-xs font-bold border border-warm-accent/20">
                      <Check className="w-3.5 h-3.5" />
                      Active Universe
                    </span>
                  )}
                </div>

                {/* Name & description */}
                <h3 className="text-lg font-extrabold text-warm-text mb-2">{world.name}</h3>
                <p className="text-xs text-warm-text/70 leading-relaxed mb-4">
                  {world.description}
                </p>
              </div>

              {/* Status highlight bottom of card */}
              <div className="pt-3 border-t border-warm-border flex justify-between items-center text-xs">
                <span className="text-warm-text/50 font-semibold">Campaign Mode</span>
                <span className={`font-bold transition-all ${isSelected ? 'text-warm-accent' : 'text-warm-text/70'}`}>
                  {isSelected ? 'Ready to Explore' : 'Click to Activate'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom informational card */}
      <div className="p-5 bg-warm-cream/50 border border-warm-border rounded-xl text-center">
        <p className="text-xs text-warm-text/60 leading-relaxed max-w-lg mx-auto">
          🔒 <span className="font-bold">Hassle-Free Switching</span>: Alternating worlds changes dialogue trees and scenario questions but NEVER resets your level, overall XP points, or progress matrices! Play multiple worlds to unlock special bonus developer achievements.
        </p>
      </div>
    </div>
  );
}
