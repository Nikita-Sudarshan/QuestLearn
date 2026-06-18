export type Screen =
  | 'landing'
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'topic-selection'
  | 'theme-selection'
  | 'quest'
  | 'profile'
  | 'coding-arena';

export type WorldTheme = 'Hacker Mission' | 'Fantasy Kingdom' | 'Space Adventure' | 'Mystery Lab';

export type TopicId = 'arrays' | 'stack' | 'queue' | 'linked-list' | 'recursion' | 'trees' | 'hash-table' | 'sorting' | 'graphs';

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string; // e.g. 'Award', 'Zap', etc.
  unlockedAt?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  completedTopics: TopicId[];
  completedQuests: string[]; // ids like 'stack-0', 'queue-1', etc
  earnedBadges: Badge[];
  activeWorld: WorldTheme;
}

export interface Quest {
  id: string;
  title: string;
  storyIntro: string; // Narrative context
  storyBody: string; // Story progression
  dsaExplanation: string; // Technical core explained simply
  challengeQuestion: string; // MCQ/Challenge prompt or code writing instructions
  options: string[]; // Options for MCQ or pieces to fill
  correctOptionIndex: number;
  xpValue: number;
  explanation?: string; // Why the correct answer is correct
  type?: 'mcq' | 'code'; // type of level: MCQ or Code completion
  codeTemplate?: string; // code text with __BLANK__ placeholders for interactive coding
  codeLanguage?: string; // e.g., 'javascript', 'python'
}

export interface Topic {
  id: TopicId;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  quests: { [key in WorldTheme]: Quest[] };
}
