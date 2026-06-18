import React from 'react';
import { Award, Compass, BookOpen, Flame, Globe, ArrowLeft, LogOut, CheckCircle2, Star, Calendar } from 'lucide-react';
import { Screen, UserProfile } from '../types';

interface ProfilePageProps {
  profile: UserProfile;
  onNavigate: (screen: Screen) => void;
  onTriggerLogout: () => void;
}

export default function ProfilePage({ profile, onNavigate, onTriggerLogout }: ProfilePageProps) {
  const currentCompletedCount = profile.completedTopics.length;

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

      {/* Header Profile Title and User Avatar */}
      <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6 md:p-8 shadow-xs mb-8 flex flex-col md:flex-row items-center gap-6 justify-between">
        <div className="flex flex-col md:flex-row items-center gap-5 text-center md:text-left">
          {/* Avatar icon */}
          <div className="w-20 h-20 rounded-full border-4 border-warm-accent bg-warm-cream/50 flex items-center justify-center text-4xl shadow-inner select-none">
            🎓
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-warm-text">{profile.name}</h1>
            <p className="text-xs font-bold text-warm-text/50 mt-1">{profile.email}</p>
            <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-warm-accent/10 text-warm-accent border border-warm-accent/20">
                Lvl {profile.level} Scholar
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-warm-green/10 text-warm-green border border-warm-green/20">
                Streak: {profile.streak} Days active
              </span>
            </div>
          </div>
        </div>

        {/* Action column */}
        <div className="w-full md:w-auto text-center md:text-right">
          <button
            id="trigger-logout-profile-btn"
            onClick={onTriggerLogout}
            className="px-5 py-2.5 rounded-xl border-2 border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-sm tracking-wide transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout from Account
          </button>
        </div>
      </div>

      {/* Detailed Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Left widget: Detailed Stats */}
        <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6">
          <h3 className="text-lg font-extrabold text-warm-text mb-4 pb-2 border-b border-warm-border">
            Academic Performance
          </h3>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-2.5 border-b border-warm-cream">
              <span className="text-sm font-semibold text-warm-text/70">Level Points</span>
              <span className="text-sm font-extrabold text-warm-text">{profile.xp} XP total</span>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-warm-cream">
              <span className="text-sm font-semibold text-warm-text/70">Active Story Universe</span>
              <span className="text-sm font-extrabold text-warm-accent">{profile.activeWorld}</span>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-warm-cream">
              <span className="text-sm font-semibold text-warm-text/70">Completed DSA Topics</span>
              <span className="text-sm font-extrabold text-warm-green">{currentCompletedCount} / 5 Topics</span>
            </div>
            <div className="flex justify-between items-center py-2.5 border-b border-warm-cream">
              <span className="text-sm font-semibold text-warm-text/70">Recent Quests Solved</span>
              <span className="text-sm font-extrabold text-warm-text">{profile.completedQuests.length} Quest completed</span>
            </div>
            <div className="flex justify-between items-center py-2.5 text-xs text-warm-text/40 font-medium">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                Active Class Year: 2026
              </span>
              <span>Online Profile Secure</span>
            </div>
          </div>
        </div>

        {/* Right widget: Badges Detail */}
        <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6">
          <h3 className="text-lg font-extrabold text-warm-text mb-4 pb-2 border-b border-warm-border">
            Unlocked Master Badges ({profile.earnedBadges.length})
          </h3>

          {profile.earnedBadges.length === 0 ? (
            <div className="p-8 text-center border-2 border-dashed border-warm-border rounded-xl">
              <p className="text-xs text-warm-text/50">
                You haven't unlocked any historical badges yet. Try finishing recursive and tree algorithms to claim advanced scrolls.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {profile.earnedBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="p-3 bg-warm-cream/30 border border-warm-border rounded-xl flex items-center gap-4 hover:border-amber-500/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-warm-text">{badge.title}</h4>
                    <p className="text-[10px] text-warm-text/65 leading-normal mt-0.5">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Accomplished Story Chapters List */}
      <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6">
        <h3 className="text-lg font-extrabold text-warm-text mb-4 pb-2 border-b border-warm-border">
          Accomplished Story Chapters
        </h3>

        {profile.completedTopics.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-sm text-warm-text/50">No completed chapters yet! Head back to topics to play your first quest.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.completedTopics.map((topicId) => {
              const capitalId = topicId.charAt(0).toUpperCase() + topicId.slice(1).replace('-', ' ');
              return (
                <div
                  key={topicId}
                  className="p-3 border border-warm-green/30 bg-warm-green/5 text-warm-green rounded-xl flex items-center gap-3 font-semibold text-xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-warm-green shrink-0 fill-warm-green/10" />
                  <div>
                    <span className="font-extrabold block text-warm-text">{capitalId} Quest</span>
                    <span className="text-[10px] text-warm-text/50">Approved for Lvl {profile.level} Scholar</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
