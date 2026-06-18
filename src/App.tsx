/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Screen, UserProfile, TopicId, WorldTheme, Badge } from './types';
import { BADGES } from './data';

// Subcomponents
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import Dashboard from './components/Dashboard';
import TopicSelection from './components/TopicSelection';
import ThemeSelection from './components/ThemeSelection';
import QuestScreen from './components/QuestScreen';
import ProfilePage from './components/ProfilePage';
import LogoutModal from './components/LogoutModal';
import CodingArena from './components/CodingArena';

// Lucide Icons
import { BookOpen, Compass, Award, Flame, User, LogOut, Globe, Library, Code } from 'lucide-react';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Quest Explorer',
  email: 'explorer@questlearn.edu',
  xp: 100, // starting XP
  level: 1,
  streak: 3,
  completedTopics: [],
  completedQuests: [],
  earnedBadges: [],
  activeWorld: 'Hacker Mission',
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>('stack');
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);

  // Initialize and Sync with LocalStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem('questlearn_profile');
    const savedLoggedIn = localStorage.getItem('questlearn_logged_in');
    
    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
      } catch (e) {
        console.error('Failed to restore local user profiles:', e);
      }
    }
    
    if (savedLoggedIn === 'true') {
      setIsLoggedIn(true);
      // Automatically route to dashboard if they refresh and are logged in
      setScreen('dashboard');
    }
  }, []);

  // Save profile helper
  const saveProfileData = (updated: UserProfile) => {
    setProfile(updated);
    localStorage.setItem('questlearn_profile', JSON.stringify(updated));
  };

  // Login handler
  const handleLoginSuccess = (name: string, email: string) => {
    const initializedProfile: UserProfile = {
      ...profile,
      name: name || 'Quest Explorer',
      email: email || 'explorer@questlearn.edu',
    };
    
    // Check initial badge awards
    const validatedBadges = [...initializedProfile.earnedBadges];
    if (initializedProfile.streak >= 3 && !validatedBadges.some((b) => b.id === 'streak-3')) {
      const b3 = BADGES.find((b) => b.id === 'streak-3');
      if (b3) {
        validatedBadges.push({ ...b3, unlockedAt: new Date().toISOString().split('T')[0] });
      }
    }
    
    initializedProfile.earnedBadges = validatedBadges;
    
    setIsLoggedIn(true);
    localStorage.setItem('questlearn_logged_in', 'true');
    saveProfileData(initializedProfile);
  };

  // Sign up handler
  const handleSignupSuccess = (name: string, email: string) => {
    const freshProfile: UserProfile = {
      name,
      email,
      xp: 100, // starting gift
      level: 1,
      streak: 1,
      completedTopics: [],
      completedQuests: [],
      earnedBadges: [],
      activeWorld: 'Hacker Mission',
    };
    
    setIsLoggedIn(true);
    localStorage.setItem('questlearn_logged_in', 'true');
    saveProfileData(freshProfile);
  };

  // Select world theme
  const handleSelectWorld = (world: WorldTheme) => {
    const updated = { ...profile, activeWorld: world };
    
    // Check for "Planeswalker" badge when they change worlds
    const currentBadges = [...updated.earnedBadges];
    if (!currentBadges.some((b) => b.id === 'all-worlds')) {
      const aw = BADGES.find((b) => b.id === 'all-worlds');
      if (aw) {
        currentBadges.push({ ...aw, unlockedAt: new Date().toISOString().split('T')[0] });
      }
    }
    updated.earnedBadges = currentBadges;
    
    saveProfileData(updated);
    setScreen('dashboard');
  };

  // Start selected topic quest
  const handleSelectTopic = (topicId: TopicId) => {
    setSelectedTopicId(topicId);
    setScreen('quest');
  };

  // Quest solved successfully! Award XP and calculate leveling & achievement unlocks
  const handleQuestSuccess = (questId: string, xpValue: number) => {
    // If they already finished this quest, don't re-add to count, but can replay
    const isFirstTime = !profile.completedQuests.includes(questId);
    
    let updatedQuests = [...profile.completedQuests];
    let updatedTopics = [...profile.completedTopics];
    let updatedXP = profile.xp;

    if (isFirstTime) {
      updatedQuests.push(questId);
      updatedXP += xpValue;
      
      // Determine topic id from questId (e.g. 'stack-hacker-0' -> 'stack')
      const derivedTopic = questId.split('-')[0] as TopicId;
      if (!updatedTopics.includes(derivedTopic)) {
        updatedTopics.push(derivedTopic);
      }
    }

    // Dynamic level calculator (e.g., Level = Math.floor(XP / 200) + 1)
    const newLevel = Math.floor(updatedXP / 180) + 1;

    // Badge checker
    const currentBadges = [...profile.earnedBadges];
    const todaysDate = new Date().toISOString().split('T')[0];

    // Badge 1: first-quest
    if (updatedQuests.length >= 1 && !currentBadges.some((b) => b.id === 'first-quest')) {
      const b0 = BADGES.find((b) => b.id === 'first-quest');
      if (b0) currentBadges.push({ ...b0, unlockedAt: todaysDate });
    }

    // Badge 2: stack-master
    const hasStack = updatedTopics.includes('stack');
    if (hasStack && !currentBadges.some((b) => b.id === 'stack-master')) {
      const b1 = BADGES.find((b) => b.id === 'stack-master');
      if (b1) currentBadges.push({ ...b1, unlockedAt: todaysDate });
    }

    // Badge 3: master-coder
    if (updatedXP >= 500 && !currentBadges.some((b) => b.id === 'master-coder')) {
      const b2 = BADGES.find((b) => b.id === 'master-coder');
      if (b2) currentBadges.push({ ...b2, unlockedAt: todaysDate });
    }

    const updatedProfile: UserProfile = {
      ...profile,
      xp: updatedXP,
      level: newLevel,
      completedQuests: updatedQuests,
      completedTopics: updatedTopics,
      earnedBadges: currentBadges,
    };

    saveProfileData(updatedProfile);
  };

  // Reset sandbox flow to help prototype test
  const handleResetProgress = () => {
    setProfile(DEFAULT_PROFILE);
    localStorage.setItem('questlearn_profile', JSON.stringify(DEFAULT_PROFILE));
    setScreen('dashboard');
  };

  // Logout routine trigger
  const handleLogoutConfirm = () => {
    setIsLoggedIn(false);
    setShowLogoutModal(false);
    localStorage.removeItem('questlearn_logged_in');
    setScreen('landing');
  };

  return (
    <div className="min-h-screen bg-warm-cream flex flex-col relative text-warm-text font-sans">
      
      {/* Dynamic Unified Cozy Navigation Header */}
      <header className="sticky top-0 z-40 bg-warm-card/90 backdrop-blur-md border-b border-warm-border px-6 py-4 flex items-center justify-between shadow-xs">
        {/* Brand logo */}
        <div 
          onClick={() => setScreen(isLoggedIn ? 'dashboard' : 'landing')} 
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-warm-accent flex items-center justify-center text-white font-black text-lg shadow-sm transition-transform duration-200 group-hover:scale-105">
            Q
          </div>
          <span className="font-extrabold text-xl tracking-tight text-warm-text">
            QuestLearn
          </span>
        </div>

        {/* Dynamic header info depending on screen */}
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            {/* XP and level trackers */}
            <div className="hidden sm:flex items-center gap-3.5 bg-warm-cream/50 px-3.5 py-1.5 rounded-full border border-warm-border">
              <div className="flex items-center gap-1 text-amber-600 font-extrabold text-xs">
                <Award className="w-4 h-4" />
                <span>{profile.xp} XP</span>
              </div>
              <div className="h-3 w-px bg-warm-border"></div>
              <div className="text-[11px] font-bold text-warm-text/60">
                Lvl {profile.level} Scholar
              </div>
            </div>

            {/* General items */}
            <nav className="flex items-center gap-2">
              <button
                id="header-nav-dashboard"
                onClick={() => setScreen('dashboard')}
                className={`p-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  screen === 'dashboard' ? 'text-warm-accent bg-warm-accent/5' : 'text-warm-text/75 hover:text-warm-accent hover:bg-warm-cream/50'
                }`}
                title="Dashboard View"
              >
                Dashboard
              </button>

              <button
                id="header-nav-curriculum"
                onClick={() => setScreen('topic-selection')}
                className={`p-2 rounded-lg text-sm font-bold transition-colors cursor-pointer ${
                  screen === 'topic-selection' ? 'text-warm-accent bg-warm-accent/5' : 'text-warm-text/75 hover:text-warm-accent hover:bg-warm-cream/50'
                }`}
                title="Curriculum Tracks"
              >
                Topics
              </button>

              <button
                id="header-nav-coding-arena"
                onClick={() => setScreen('coding-arena')}
                className={`p-2 rounded-lg text-sm font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                  screen === 'coding-arena' ? 'text-warm-accent bg-warm-accent/5' : 'text-warm-text/75 hover:text-warm-accent hover:bg-warm-cream/50'
                }`}
                title="10 Progressive Coding Challenges"
              >
                <Code className="w-4 h-4 text-warm-accent" />
                Coding Lab
              </button>

              <button
                id="header-nav-profile"
                onClick={() => setScreen('profile')}
                className={`p-2.5 rounded-xl border border-warm-border flex items-center gap-1.5 transition-all text-xs font-bold cursor-pointer ${
                  screen === 'profile' ? 'bg-warm-accent/10 border-warm-accent/30 text-warm-accent' : 'bg-warm-cream hover:bg-warm-cream/80'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{profile.name}</span>
              </button>
            </nav>
          </div>
        ) : (
          <div className="flex gap-3">
            {screen !== 'login' && (
              <button
                id="header-login-btn"
                onClick={() => setScreen('login')}
                className="px-4 py-2 rounded-xl text-warm-text font-bold text-sm hover:text-warm-accent transition-colors cursor-pointer"
              >
                Sign In
              </button>
            )}
            
            {screen !== 'signup' && (
              <button
                id="header-signup-btn"
                onClick={() => setScreen('signup')}
                className="px-4 py-2 rounded-xl bg-warm-accent hover:bg-warm-accent/90 text-white font-bold text-sm transition-colors cursor-pointer shadow-xs"
              >
                Sign Up
              </button>
            )}
          </div>
        )}
      </header>

      {/* Main Unified View Router wrapper */}
      <div className="flex-1">
        {screen === 'landing' && (
          <LandingPage onNavigate={setScreen} isLoggedIn={isLoggedIn} />
        )}
        
        {screen === 'login' && (
          <LoginPage onNavigate={setScreen} onLoginSuccess={handleLoginSuccess} />
        )}
        
        {screen === 'signup' && (
          <SignupPage onNavigate={setScreen} onSignupSuccess={handleSignupSuccess} />
        )}
        
        {screen === 'dashboard' && (
          <Dashboard 
            profile={profile} 
            onNavigate={setScreen} 
            onSelectTopic={handleSelectTopic}
            onResetProgress={handleResetProgress}
          />
        )}
        
        {screen === 'topic-selection' && (
          <TopicSelection 
            profile={profile} 
            onNavigate={setScreen} 
            onSelectTopic={handleSelectTopic} 
          />
        )}
        
        {screen === 'theme-selection' && (
          <ThemeSelection 
            activeWorld={profile.activeWorld} 
            onNavigate={setScreen} 
            onSelectWorld={handleSelectWorld} 
          />
        )}
        
        {screen === 'quest' && (
          <QuestScreen 
            activeWorld={profile.activeWorld} 
            topicId={selectedTopicId} 
            completedQuests={profile.completedQuests}
            onNavigate={setScreen} 
            onQuestSuccess={handleQuestSuccess} 
          />
        )}
        
        {screen === 'profile' && (
          <ProfilePage 
            profile={profile} 
            onNavigate={setScreen} 
            onTriggerLogout={() => setShowLogoutModal(true)} 
          />
        )}

        {screen === 'coding-arena' && (
          <CodingArena 
            profile={profile}
            onNavigate={setScreen}
            onQuestSuccess={handleQuestSuccess}
          />
        )}
      </div>

      {/* Logout Flow Modal Trigger */}
      {showLogoutModal && (
        <LogoutModal 
          onConfirm={handleLogoutConfirm} 
          onCancel={() => setShowLogoutModal(false)} 
        />
      )}
    </div>
  );
}

