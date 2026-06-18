import React from 'react';
import { Award, BookOpen, Flame, Compass, Globe, ArrowRight, CheckCircle, RefreshCw, Layers, Code } from 'lucide-react';
import { Screen, UserProfile, TopicId } from '../types';
import { WORLDS } from '../data';

interface DashboardProps {
  profile: UserProfile;
  onNavigate: (screen: Screen) => void;
  onSelectTopic: (topicId: TopicId) => void;
  onResetProgress?: () => void;
}

export default function Dashboard({ profile, onNavigate, onSelectTopic, onResetProgress }: DashboardProps) {
  // Let's determine total topic progress count (5 topics max)
  const completedCount = profile.completedTopics.length;
  const progressPercentage = Math.round((completedCount / 5) * 100);

  // Find active world object
  const activeWorldObj = WORLDS.find((w) => w.name === profile.activeWorld) || WORLDS[0];

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      {/* 1. Header Greeting & Quick Welcome Banner */}
      <div className="bg-gradient-to-r from-warm-card to-warm-cream/50 border-2 border-warm-border rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-warm-accent/5 rounded-full select-none pointer-events-none"></div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-warm-accent">Student Dashboard</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-warm-text mt-1">
            Welcome back, {profile.name}! 📚
          </h1>
          <p className="text-sm text-warm-text/60 mt-2 font-medium">
            You are currently exploring high-adventure DSA in the <span className="font-extrabold text-warm-accent">{profile.activeWorld}</span> universe.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            id="switch-world-dash-btn"
            onClick={() => onNavigate('theme-selection')}
            className="px-4 py-2.5 rounded-xl bg-warm-card border-2 border-warm-border hover:border-warm-accent/30 text-warm-text text-sm font-bold transition-all cursor-pointer flex items-center gap-2 shadow-xs"
          >
            <Globe className="w-4 h-4 text-warm-accent" />
            Switch World
          </button>

          <button
            id="start-questing-dash-btn"
            onClick={() => onNavigate('topic-selection')}
            className="px-5 py-2.5 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white text-sm font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
          >
            Play Quests
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Primary Stat Grid (XP, Streak, Progress) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* XP Card */}
        <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border shadow-xs hover:border-warm-accent/20 transition-all flex items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-warm-text/50">Total XP earned</div>
            <div className="text-3xl font-extrabold text-warm-text mt-1">{profile.xp} XP</div>
            <div className="text-xs text-warm-text/60 font-semibold mt-0.5">Level {profile.level} Scholar</div>
          </div>
        </div>

        {/* Streak Card */}
        <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border shadow-xs hover:border-warm-accent/20 transition-all flex items-center gap-5">
          <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-600">
            <Flame className="w-7 h-7" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-warm-text/50">Daily streak</div>
            <div className="text-3xl font-extrabold text-warm-text mt-1">{profile.streak} Days</div>
            <div className="text-xs text-warm-text/60 font-semibold mt-0.5">Keep learning daily!</div>
          </div>
        </div>

        {/* Progress Card */}
        <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border shadow-xs hover:border-warm-accent/20 transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-bold uppercase tracking-widest text-warm-text/50">Completed topics</div>
            <span className="font-extrabold text-warm-green text-sm">{completedCount}/5 Topics</span>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-warm-cream h-3.5 rounded-full overflow-hidden border border-warm-border p-0.5 mb-2">
            <div
              className="bg-warm-green h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <div className="text-xs text-warm-text/60 font-medium">
            {progressPercentage}% of master curriculum finalized
          </div>
        </div>
      </div>

      {/* 3. Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Universe & Active Quest Focus */}
        <div className="lg:col-span-2 space-y-6">
          {/* Universe Showcase Widget */}
          <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border">
            <h3 className="text-lg font-extrabold text-warm-text mb-4 flex items-center gap-2">
              <Compass className="w-5 h-5 text-warm-accent" />
              Active Learning Universe Settings
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-5 items-center p-4 rounded-xl bg-warm-cream/50 min-h-[140px] border border-warm-border">
              <div className="text-5xl text-center p-3.5 rounded-2xl bg-warm-card border border-warm-border shadow-xs select-none">
                {activeWorldObj.emoji}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h4 className="font-extrabold text-warm-text text-base">{activeWorldObj.name}</h4>
                <p className="text-xs text-warm-text/75 mt-1 leading-relaxed max-w-md">
                  {activeWorldObj.description}
                </p>
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-warm-accent/10 border border-warm-accent/20 text-warm-accent">
                    Custom Scenario Text Activated
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-warm-green/10 border border-warm-green/20 text-warm-green">
                    Optimized DSA Explanations
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-5 text-center sm:text-right">
              <button
                id="change-theme-inline-btn"
                onClick={() => onNavigate('theme-selection')}
                className="text-sm font-extrabold text-warm-accent hover:underline flex items-center gap-1 inline-flex cursor-pointer text-left"
              >
                Change world flavor for topics
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Coding Arena Banner Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-slate-800 text-white shadow-md relative overflow-hidden animate-fade-in">
            <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 text-slate-800/10 font-bold select-none select-none text-[120px] font-mono leading-none pointer-events-none">
              &lt;/&gt;
            </div>
            
            <div className="relative">
              <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold bg-warm-accent/25 border border-warm-accent/35 text-warm-accent uppercase tracking-widest">
                New Sandbox Feature
              </span>
              <h3 className="text-xl font-extrabold text-slate-100 mt-2.5 flex items-center gap-2">
                <Code className="w-5.5 h-5.5 text-warm-accent" />
                10-Level Progressive Interactive Coding Lab
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed max-w-xl font-semibold">
                Write live code inside our sandboxed browser compiler! Solve 10 structured challenges ranging step-by-step from beginner variables to advanced topological searching with automatic assertions test validations.
              </p>
              
              <div className="mt-5 flex items-center gap-4">
                <button
                  id="enter-coding-arena-dash-btn"
                  onClick={() => onNavigate('coding-arena')}
                  className="px-5 py-2.5 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white text-xs font-extrabold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  Enter Coding Arena
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] text-slate-400 font-bold">
                  ✓ Awarding up to +400 XP Scholar rewards!
                </span>
              </div>
            </div>
          </div>

          {/* Core Tracks & Quick Access */}
          <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border">
            <h3 className="text-lg font-extrabold text-warm-text mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-warm-accent" />
              Your Quest Curriculum Progress
            </h3>

            <div className="space-y-4">
              {[
                { name: 'Stack', id: 'stack', desc: 'LIFO (Last-In-First-Out) stack rules', diff: 'Beginner' },
                { name: 'Queue', id: 'queue', desc: 'FIFO (First-In-First-Out) flow control', diff: 'Beginner' },
                { name: 'Linked List', id: 'linked-list', desc: 'Linked nodes & sequence mapping', diff: 'Intermediate' },
                { name: 'Recursion', id: 'recursion', desc: 'Self-calling routines & recursive stacks', diff: 'Intermediate' },
                { name: 'Trees', id: 'trees', desc: 'Hierarchical node branching trees', diff: 'Advanced' }
              ].map((topic) => {
                const isCompleted = profile.completedTopics.includes(topic.id as any);
                return (
                  <div
                    key={topic.id}
                    className="p-4 rounded-xl border border-warm-border bg-warm-cream/20 flex items-center justify-between gap-4 hover:border-warm-accent/20 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-warm-green shrink-0 fill-warm-green/10" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-warm-border shrink-0 group-hover:border-warm-accent/50 transition-colors" />
                      )}
                      <div>
                        <div className="font-extrabold text-sm text-warm-text flex items-center gap-2">
                          {topic.name}
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                            topic.diff === 'Beginner' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            topic.diff === 'Intermediate' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                            'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          }`}>
                            {topic.diff}
                          </span>
                        </div>
                        <p className="text-xs text-warm-text/60 mt-0.5">{topic.desc}</p>
                      </div>
                    </div>

                    <button
                      id={`play-topic-${topic.id}-dash`}
                      onClick={() => {
                        onSelectTopic(topic.id as any);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isCompleted
                          ? 'bg-warm-green/10 text-warm-green hover:bg-warm-green/20'
                          : 'bg-warm-accent/10 text-warm-accent hover:bg-warm-accent hover:text-white'
                      }`}
                    >
                      {isCompleted ? 'Replay' : 'Start Quest'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Badges & Rewards */}
        <div className="space-y-6">
          {/* Badge Display Box */}
          <div className="p-6 rounded-2xl bg-warm-card border-2 border-warm-border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-extrabold text-warm-text flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Earned Badges
              </h3>
              <span className="text-xs font-bold text-warm-accent bg-warm-accent/10 px-2 py-0.5 rounded-full border border-warm-accent/10">
                {profile.earnedBadges.length} unlocked
              </span>
            </div>

            {profile.earnedBadges.length === 0 ? (
              <div className="p-6 text-center border-2 border-dashed border-warm-border rounded-xl">
                <p className="text-xs text-warm-text/50 px-2">
                  No badges unlocked yet! Complete your first challenge to trigger a Scout Badge scout.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {profile.earnedBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className="p-3 bg-warm-cream/30 border border-warm-border rounded-xl flex flex-col items-center justify-center text-center group hover:border-amber-500/35 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-600 mb-2">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="font-extrabold text-xs text-warm-text leading-tight">{badge.title}</div>
                    <div className="text-[10px] text-warm-text/50 mt-1 leading-tight">{badge.description}</div>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-5 pt-4 border-t border-warm-border">
              <button
                id="view-profile-dash-btn"
                onClick={() => onNavigate('profile')}
                className="w-full py-2 bg-warm-cream/50 text-warm-text/75 hover:bg-warm-cream hover:text-warm-accent text-xs font-bold rounded-lg border border-warm-border transition-colors cursor-pointer"
              >
                Inspect Achievements Detail
              </button>
            </div>
          </div>

          {/* Sandbox Helper Info / Dev panel */}
          {onResetProgress && (
            <div className="p-4 rounded-xl bg-warm-cream/40 border border-warm-border text-center">
              <p className="text-xs text-warm-text/50 leading-relaxed mb-3">
                Testing this prototype and want to start fresh? You can easily wipe out stats and start at Level 1 Scholar.
              </p>
              <button
                id="reset-sandbox-progress-btn"
                onClick={() => {
                  if (confirm('Are you sure you want to reset your local quest states?')) {
                    onResetProgress();
                  }
                }}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 rounded-lg tracking-wide transition-colors cursor-pointer inline-flex items-center gap-1"
              >
                Reset Progress data
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
