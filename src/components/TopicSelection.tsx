import React from 'react';
import { Layers, ArrowLeft, CheckCircle, Activity, Award, Bookmark, ArrowRight, CornerDownRight } from 'lucide-react';
import { Screen, TopicId, Topic, UserProfile } from '../types';
import { TOPICS } from '../data';

interface TopicSelectionProps {
  profile: UserProfile;
  onNavigate: (screen: Screen) => void;
  onSelectTopic: (topicId: TopicId) => void;
}

export default function TopicSelection({ profile, onNavigate, onSelectTopic }: TopicSelectionProps) {
  // Simple graphic styling / matching colors for each Topic Card
  const getTopicStyles = (id: TopicId) => {
    switch (id) {
      case 'stack':
        return {
          bg: 'bg-orange-50/70 border-orange-200/60 hover:bg-orange-50',
          accent: 'text-orange-700 bg-orange-100/60',
          icon: '🥞',
          badge: 'Beginner'
        };
      case 'queue':
        return {
          bg: 'bg-emerald-50/70 border-emerald-200/60 hover:bg-emerald-50',
          accent: 'text-emerald-700 bg-emerald-100/60',
          icon: '👥',
          badge: 'Beginner'
        };
      case 'linked-list':
        return {
          bg: 'bg-sky-50/70 border-sky-200/60 hover:bg-sky-50',
          accent: 'text-sky-700 bg-sky-100/60',
          icon: '🔗',
          badge: 'Intermediate'
        };
      case 'recursion':
        return {
          bg: 'bg-amber-50/70 border-amber-200/60 hover:bg-amber-50',
          accent: 'text-amber-700 bg-amber-100/60',
          icon: '🌀',
          badge: 'Intermediate'
        };
      case 'trees':
        return {
          bg: 'bg-indigo-50/70 border-indigo-200/60 hover:bg-indigo-50',
          accent: 'text-indigo-700 bg-indigo-100/60',
          icon: '🌳',
          badge: 'Advanced'
        };
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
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
        <span className="text-xs font-bold uppercase tracking-widest text-warm-accent">Interactive Curriculum</span>
        <h2 className="text-3xl font-extrabold text-warm-text mt-1">Choose Your DSA Mission</h2>
        <p className="text-sm text-warm-text/60 mt-2 max-w-2xl">
          Each topic holds stories crafted around the active <span className="font-extrabold text-warm-accent">{profile.activeWorld}</span> setting. Choose a topic below to begin.
        </p>
      </div>

      {/* Grid of Topic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {TOPICS.map((topic: Topic) => {
          const styles = getTopicStyles(topic.id);
          const isCompleted = profile.completedTopics.includes(topic.id);
          const questionsCount = topic.quests[profile.activeWorld]?.length || 0;

          return (
            <div
              key={topic.id}
              className={`p-6 rounded-2xl border-2 bg-warm-card shadow-xs transition-all duration-300 flex flex-col justify-between ${
                isCompleted ? 'border-warm-green/30 fill-warm-green/5' : 'border-warm-border'
              } hover:shadow-md hover:scale-[1.01]`}
            >
              <div>
                {/* Header elements */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  {/* Decorative Topic Graphic */}
                  <div className="text-4xl p-2.5 rounded-xl bg-warm-cream/70 border border-warm-border/50 select-none shadow-inner">
                    {styles?.icon}
                  </div>

                  {/* Badges / Completed labels */}
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                      styles?.badge === 'Beginner' ? 'bg-emerald-100 text-emerald-800' :
                      styles?.badge === 'Intermediate' ? 'bg-amber-100 text-amber-800' :
                      'bg-indigo-100 text-indigo-800'
                    }`}>
                      {styles?.badge}
                    </span>

                    {isCompleted && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-warm-green/10 text-warm-green border border-warm-green/20">
                        <CheckCircle className="w-3.5 h-3.5 fill-warm-green/10" />
                        Done
                      </span>
                    )}
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-extrabold text-warm-text group-hover:text-warm-accent transition-colors flex items-center gap-2">
                  {topic.title}
                </h3>
                <p className="text-sm text-warm-text/70 mt-2 leading-relaxed">
                  {topic.description}
                </p>

                {/* Subtext info */}
                <div className="mt-4 pt-3 border-t border-warm-border/60 flex items-center gap-2 text-xs text-warm-text/50 font-semibold">
                  <Bookmark className="w-3.5 h-3.5 text-warm-accent" />
                  <span>Story Campaign: {profile.activeWorld}</span>
                  <span>•</span>
                  <span>{questionsCount} chapters</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-warm-border">
                <button
                  id={`play-btn-${topic.id}`}
                  onClick={() => onSelectTopic(topic.id)}
                  className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isCompleted
                      ? 'bg-warm-green/10 text-warm-green border border-warm-green/20 hover:bg-warm-green/20'
                      : 'bg-warm-accent hover:bg-warm-accent/95 text-white shadow-xs'
                  }`}
                >
                  {isCompleted ? 'Replay Mission' : 'Start Quest'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cozy notice layout */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-warm-blue/15 to-warm-cream/50 border border-warm-blue/20 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="font-extrabold text-warm-text leading-tight">💡 Want to switch the narrative flavor?</h4>
          <p className="text-xs text-warm-text/60 mt-1 max-w-xl">
            You can dynamically swap stories from medieval sorcerers to galactic starship captains instantly! All your XP, score logs, and completed tags are preserved.
          </p>
        </div>
        <button
          onClick={() => onNavigate('theme-selection')}
          className="px-4 py-2 bg-warm-card border border-warm-border rounded-xl text-warm-blue font-bold text-xs hover:bg-warm-cream transition-colors whitespace-nowrap cursor-pointer shadow-xs"
        >
          Change Active World
        </button>
      </div>
    </div>
  );
}
