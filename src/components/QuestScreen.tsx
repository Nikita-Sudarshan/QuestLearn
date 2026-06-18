import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Clock, Compass, HelpCircle, CornerDownRight, Lightbulb, Star, ShieldCheck, CheckCircle2, ChevronRight, RefreshCw, XCircle, Code, Cpu } from 'lucide-react';
import { Screen, Topic, TopicId, WorldTheme, Quest } from '../types';
import { TOPICS } from '../data';

interface QuestScreenProps {
  activeWorld: WorldTheme;
  topicId: TopicId;
  completedQuests: string[];
  onNavigate: (screen: Screen) => void;
  onQuestSuccess: (questId: string, xpPoints: number) => void;
}

export default function QuestScreen({ activeWorld, topicId, completedQuests, onNavigate, onQuestSuccess }: QuestScreenProps) {
  // Find current active topic
  const currentTopic = TOPICS.find((t) => t.id === topicId) || TOPICS[0];
  const worldQuests = currentTopic.quests[activeWorld] || [];

  // Determine first incomplete quest indices, or fallback to 0
  const [activeQuestIndex, setActiveQuestIndex] = useState<number>(0);

  // Auto-route to first incomplete quest on load
  useEffect(() => {
    const firstIncomplete = worldQuests.findIndex((q) => !completedQuests.includes(q.id));
    if (firstIncomplete !== -1) {
      setActiveQuestIndex(firstIncomplete);
    } else {
      setActiveQuestIndex(0);
    }
  }, [topicId, activeWorld, completedQuests, worldQuests]);

  const currentQuest: Quest | undefined = worldQuests[activeQuestIndex];

  // State
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userCodeInput, setUserCodeInput] = useState<string>('');
  const [isShowHint, setIsShowHint] = useState<boolean>(false);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'correct'>('idle');
  const [attempts, setAttempts] = useState<number>(0);

  // User Learning Presentation Preferences
  const [learningMode, setLearningMode] = useState<'story' | 'study'>(() => {
    return (localStorage.getItem('quest_learning_mode') as 'story' | 'study') || 'story';
  });
  const [isEli5, setIsEli5] = useState<boolean>(() => {
    return localStorage.getItem('is_eli5_active') === 'true';
  });

  const handleSetLearningMode = (mode: 'story' | 'study') => {
    setLearningMode(mode);
    localStorage.setItem('quest_learning_mode', mode);
  };

  const handleSetEli5 = (active: boolean) => {
    setIsEli5(active);
    localStorage.setItem('is_eli5_active', String(active));
  };

  const getSimplifiedDsiWording = (topic: TopicId, eli5: boolean) => {
    if (eli5) {
      switch (topic) {
        case 'arrays':
          return '📦 Imagine a physical tray of eggs or a row of lockers. Each slot has a fixed direct position number called an Index starting from [0]. You can reach any locker instantly if you know its number!';
        case 'stack':
          return '🥞 Imagine a stack of fluffy pancakes or clean plates. You can only pour syrup on the newest pancake on top, and you eat from the top down. You cannot grab the bottom pancake first without making a massive mess! In coding, this is called Last-In, First-Out (LIFO).';
        case 'queue':
          return '🚂 Imagine a line for a rollercoaster ride. The first person who gets in line gets onto the ride first! New riders must wait at the very back of the line. No cutting! In coding, this is called First-In, First-Out (FIFO).';
        case 'linked-list':
          return '🔗 Imagine a sequence of treasure hunt clues. Each clue has a message and tells you exactly where to find the next clue. To find clue #3, you must start from clue #1 and follow the link to clue #2. Items do not have to sit together in memory!';
        case 'recursion':
          return '🪆 Imagine opening a set of Russian Nesting Dolls. Inside each doll is a smaller doll, until you find the tiniest solid doll that cannot be opened anymore. We call this tiny doll the "Base Case." It tells the function is time to stop calling itself and return!';
        case 'trees':
          return '🌳 Imagine a real tree root branching out into smaller twigs, or folders on your computer. You open the parent folder and find nested sub-folders inside it. In a Binary search selection, smaller items go to the left, and larger items go to the right!';
        case 'hash-table':
          return '🏷️ Imagine a labeled coat check or dynamic locker system. You give a key word (like "cat"), a special hashing machine instantly calculates a slot number, and you fetch the item immediately without searching the whole room!';
        case 'sorting':
          return '📊 Imagine sorting a messy deck of cards in order from smallest to largest. You can use bubble swap rounds, or split the deck in half and merge them in neat piles. Finding items is extremely quick once sorted!';
        case 'graphs':
          return '🌐 Imagine a map of friendly cities or a social network of buddies. Each person is a dot (Vertex), and lines connect friends who know each other (Edges). You can trace paths to see how many hops it takes to reach anyone!';
        default:
          return 'A simple collection of items lined up under straightforward rules.';
      }
    } else {
      switch (topic) {
        case 'arrays':
          return 'An Array stores element sequences back-to-back in computer memory. Since elements are stored consecutively, we can access any element in constant O(1) time using its index offset, but inserting objects in the middle requires shifting later elements.';
        case 'stack':
          return 'Think of a Stack as vertical data organization. It operates exactly like an Undo-Redo stack in your word processor: the most recent action is the very first one to be undone. You can only attach items to the top and retrieve them from the top.';
        case 'queue':
          return 'Think of a Queue as horizontal data flow. It operates exactly like any ticket counter or printer: tasks wait in order of arrival, and the first task to enter the system is the first one completed.';
        case 'linked-list':
          return 'A Linked List is a dynamic sequence of nodes. Each element holds its own value and a link pointing to the location of the next element. This means elements can be added or removed dynamically without reorganizing the entire container.';
        case 'recursion':
          return 'Recursion is when a function solves a problem by calling copies of itself with smaller numbers. The key is to define an exit trigger—the Base Case—to stop the process so it doesn\'t run forever and freeze the computer.';
        case 'trees':
          return 'A Tree organizes data hierarchically into branches descending from a single Root. A Binary Search Tree makes lookup extremely efficient by placing smaller values on the left branches and larger values on the right branches.';
        case 'hash-table':
          return 'A Hash Table maps keys to values for near-instant lookup. Choosing a good hash function distributes keys evenly across an internal array of buckets, giving an average search and insertion time complexity of O(1).';
        case 'sorting':
          return 'Sorting rearranges element arrays into alphabetical/numerical order (e.g. O(N log N) with Merge Sort). Once sorted, we can search the dataset extremely quickly in logarithmic O(log N) time with Binary Search instead of scanning elements one-by-one.';
        case 'graphs':
          return 'A Graph represents complicated networks using Vertices (entities) and Edges (connections). Graphs can model maps, web links, or social relations, and are traversed thoroughly using Breadth-First (BFS) or Depth-First (DFS) search.';
        default:
          return 'A helpful, structural way to arrange components in computer memory.';
      }
    }
  };

  const renderMemoryDiagram = (topic: TopicId) => {
    switch (topic) {
      case 'arrays':
        return (
          <div className="flex items-center gap-1.5 w-60 mt-3 justify-center select-none animate-fade-in">
            <div className="p-2 border-2 border-warm-accent rounded bg-warm-accent/5 font-mono text-xs font-bold w-12 text-center shadow-2xs">
              [0]<br/><span className="text-warm-text font-bold text-sm">"A"</span>
            </div>
            <div className="p-2 border border-warm-border rounded bg-warm-card font-mono text-xs w-12 text-center shadow-2xs">
              [1]<br/><span className="text-warm-text/70">"B"</span>
            </div>
            <div className="p-2 border border-warm-border rounded bg-warm-card font-mono text-xs w-12 text-center shadow-2xs">
              [2]<br/><span className="text-warm-text/70">"C"</span>
            </div>
            <div className="p-2 border border-warm-border rounded bg-warm-card font-mono text-xs w-12 text-center shadow-2xs">
              [3]<br/><span className="text-warm-text/70">"D"</span>
            </div>
          </div>
        );
      case 'stack':
        return (
          <div className="flex flex-col-reverse gap-1.5 w-44 mt-3 animate-fade-in">
            <div className="p-2 border border-warm-accent rounded bg-warm-accent/10 font-bold text-xs text-warm-accent">
              [TOP] Token C (Last In)
            </div>
            <div className="p-2 border border-warm-border rounded bg-warm-card text-xs text-warm-text">
              Token B
            </div>
            <div className="p-2 border border-warm-border rounded bg-warm-card text-xs text-warm-text">
              [BOTTOM] Token A (First In)
            </div>
          </div>
        );
      case 'queue':
        return (
          <div className="flex items-center gap-1.5 w-full max-w-sm justify-center mt-3 animate-fade-in">
            <div className="p-2 border border-warm-green rounded bg-warm-green/10 font-bold text-xs text-warm-green shrink-0">
              [OUT] Request A
            </div>
            <div className="w-6 h-0.5 bg-warm-border border-dashed border-t"></div>
            <div className="p-2 border border-warm-border rounded bg-warm-card text-xs text-warm-text">
              Request B
            </div>
            <div className="w-6 h-0.5 bg-warm-border border-dashed border-t"></div>
            <div className="p-2 border border-warm-accent rounded bg-warm-accent/10 font-bold text-xs text-warm-accent shrink-0">
              [IN] New Request C
            </div>
          </div>
        );
      case 'linked-list':
        return (
          <div className="flex items-center gap-2 mt-3 flex-wrap justify-center font-semibold animate-fade-in">
            <div className="p-2 border border-warm-border rounded bg-warm-card text-xs">
              <span className="font-semibold text-warm-text">Head Node A</span>
              <div className="text-[9px] text-warm-accent font-mono mt-0.5">points to B</div>
            </div>
            <CornerDownRight className="w-4 h-4 text-warm-text/40 rotate-[-45deg]" />
            <div className="p-2 border border-warm-border rounded bg-warm-card text-xs">
              <span className="font-semibold text-warm-text">Node B</span>
              <div className="text-[9px] text-warm-accent font-mono mt-0.5">points to C</div>
            </div>
            <CornerDownRight className="w-4 h-4 text-warm-text/40 rotate-[-45deg]" />
            <div className="p-2 border border-warm-blue rounded bg-warm-blue/5 text-xs">
              <span className="font-semibold text-warm-text text-warm-blue">Tail Node C</span>
              <div className="text-[9px] text-warm-text/40 font-mono mt-0.5">points to null</div>
            </div>
          </div>
        );
      case 'recursion':
        return (
          <div className="flex flex-col items-center gap-1.5 mt-3 w-64 animate-fade-in">
            <div className="p-2 border border-warm-accent/20 rounded bg-warm-accent/5 font-bold text-xs text-warm-text w-full">
              📂 Solve(4) Splitting...
              <div className="font-mono text-[10px] text-warm-accent/80 ml-2 mt-1">↳ calls Solve(3)</div>
            </div>
            <div className="p-2 border border-warm-accent/40 rounded bg-warm-accent/5 font-bold text-xs text-warm-text w-[90%]">
              📂 Solve(3) Splitting...
              <div className="font-mono text-[10px] text-warm-accent/80 ml-2 mt-0.5">↳ calls Solve(2)</div>
            </div>
            <div className="p-2 border border-warm-green rounded bg-warm-green/15 font-bold text-xs text-warm-green w-[80%]">
              💡 Base Case: Solve(1) : Returns 1
            </div>
          </div>
        );
      case 'trees':
        return (
          <div className="flex flex-col items-center gap-1 mt-3 animate-fade-in">
            <div className="px-3 py-1.5 border border-warm-accent rounded-full bg-warm-accent/15 font-bold text-xs text-warm-text">
              🌳 Root (Value 15)
            </div>
            <div className="flex gap-12 mt-2">
              <div className="px-2.5 py-1.5 border border-warm-border rounded bg-warm-card font-semibold text-xs text-warm-text text-center">
                ◀ Left Node 8 <br />
                <span className="text-[9px] text-warm-text/40">(Smaller)</span>
              </div>
              <div className="px-2.5 py-1.5 border border-warm-border rounded bg-warm-card font-semibold text-xs text-warm-text text-center">
                Right Node 24 ▶ <br />
                <span className="text-[9px] text-warm-text/40">(Larger)</span>
              </div>
            </div>
          </div>
        );
      case 'hash-table':
        return (
          <div className="flex flex-col gap-1.5 w-60 mt-3 select-none animate-fade-in">
            <div className="flex items-center gap-2">
              <div className="bg-warm-blue/15 text-warm-blue font-mono text-[10px] px-1.5 py-1 rounded border border-warm-blue/20">Key "cat"</div>
              <div className="text-warm-text/45 text-xs">↳ Hash 2 ➔</div>
              <div className="bg-warm-card border border-warm-border text-xs px-2 py-0.5 rounded font-bold">Bucket [2] ➔ "Meow"</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-warm-blue/15 text-warm-blue font-mono text-[10px] px-1.5 py-1 rounded border border-warm-blue/20">Key "dog"</div>
              <div className="text-warm-text/45 text-xs">↳ Hash 0 ➔</div>
              <div className="bg-warm-card border border-warm-border text-xs px-2 py-0.5 rounded font-bold">Bucket [0] ➔ "Woof"</div>
            </div>
          </div>
        );
      case 'sorting':
        return (
          <div className="flex flex-col items-center gap-2 mt-3 select-none animate-fade-in">
            <div className="flex gap-1 text-[11px] font-mono text-warm-text/50">Unsorted: [5, 1, 4, 2]</div>
            <div className="flex items-center gap-1 bg-warm-cream px-2 py-1 border border-warm-border rounded text-xs font-bold text-warm-accent">
              <span>Comparing 5 and 1 ➔ Swap!</span>
            </div>
            <div className="flex gap-1 text-[11px] font-mono font-bold text-warm-green">Sorted: [1, 2, 4, 5] ✅</div>
          </div>
        );
      case 'graphs':
        return (
          <div className="flex flex-col items-center gap-1.5 mt-3 select-none animate-fade-in">
            <div className="flex items-center gap-6">
              <div className="w-8 h-8 rounded-full border-2 border-warm-accent bg-warm-accent/5 flex items-center justify-center font-bold text-xs">
                A
              </div>
              <div className="w-8 h-8 rounded-full border border-warm-border bg-warm-card flex items-center justify-center font-bold text-xs">
                B
              </div>
            </div>
            <div className="text-[10px] text-warm-text/40 font-bold uppercase tracking-wider">Connected via Edges</div>
            <div className="w-8 h-8 rounded-full border border-warm-border bg-warm-card flex items-center justify-center font-bold text-xs">
              C
            </div>
          </div>
        );
      default:
        return <div className="text-xs text-warm-text/40">Visual block ready.</div>;
    }
  };

  // Clear state when changing active quest
  const handleSelectChapter = (index: number) => {
    setActiveQuestIndex(index);
    setSelectedOption(null);
    setUserCodeInput('');
    setIsShowHint(false);
    setStatus('idle');
    setAttempts(0);
  };

  // Reset states on active quest transitions
  useEffect(() => {
    setUserCodeInput('');
    setIsShowHint(false);
  }, [currentQuest?.id]);

  if (!currentQuest) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12 text-center bg-warm-card border border-warm-border rounded-2xl">
        <h2 className="text-xl font-bold text-warm-text">Quest Offline</h2>
        <p className="text-sm text-warm-text/60 mt-2">
          This story path is currently under construction in the cosmic fabric.
        </p>
        <button
          onClick={() => onNavigate('topic-selection')}
          className="mt-6 px-4 py-2 bg-warm-accent rounded-xl text-white font-bold text-sm cursor-pointer"
        >
          Return to Select Topics
        </button>
      </div>
    );
  }

  const isQuestAlreadyDone = completedQuests.includes(currentQuest.id);

  // Character metadata based on current active universe
  const getCharacterMetadata = (world: WorldTheme) => {
    switch (world) {
      case 'Hacker Mission':
        return {
          name: 'Sam the Developer',
          sub: 'Friendly Coding Buddy',
          avatar: '🧑‍💻',
          accent: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-800'
        };
      case 'Fantasy Kingdom':
        return {
          name: 'Pippin the Forest Elf',
          sub: 'Cozy Forest Guide',
          avatar: '🧝',
          accent: 'border-amber-500/20 bg-amber-500/10 text-amber-800'
        };
      case 'Space Adventure':
        return {
          name: 'Robo-buddy',
          sub: 'Playful Space Assistant',
          avatar: '🤖',
          accent: 'border-sky-500/20 bg-sky-500/10 text-sky-800'
        };
      case 'Mystery Lab':
        return {
          name: 'Professor Cleo',
          sub: 'Fun Soda Maker',
          avatar: '🧪',
          accent: 'border-indigo-500/20 bg-indigo-505/10 text-indigo-800'
        };
    }
  };

  const character = getCharacterMetadata(activeWorld);

  const normalizeCodeOutput = (str: string) => {
    return str
      .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '') // remove comments
      .replace(/\s+/g, '')                    // remove all whitespace
      .replace(/['"`]/g, "'")                 // normalize quotes to single quotes
      .replace(/;+$/g, '')                    // remove trailing semicolons
      .trim();
  };

  const handleVerifyAnswer = () => {
    if (!currentQuest) return;

    if (currentQuest.type === 'code') {
      const correctAns = currentQuest.options[currentQuest.correctOptionIndex];
      const cleanUser = normalizeCodeOutput(userCodeInput);
      const cleanCorrect = normalizeCodeOutput(correctAns);
      
      let isCorrect = cleanUser === cleanCorrect;

      // Also support checking the full constructed code in case they edited/typed the whole block!
      const parts = (currentQuest.codeTemplate || '').split('__BLANK__');
      if (!isCorrect && parts.length >= 2) {
        const correctFull = normalizeCodeOutput(parts[0] + correctAns + parts[1]);
        const userFull = normalizeCodeOutput(parts[0] + userCodeInput + parts[1]);
        if (correctFull === userFull) isCorrect = true;
      }

      if (isCorrect) {
        setStatus('correct');
        onQuestSuccess(currentQuest.id, currentQuest.xpValue);
      } else {
        setStatus('wrong');
        setAttempts((prev) => prev + 1);
      }
      return;
    }

    if (selectedOption === null) return;

    if (selectedOption === currentQuest.correctOptionIndex) {
      setStatus('correct');
      onQuestSuccess(currentQuest.id, currentQuest.xpValue);
    } else {
      setStatus('wrong');
      setAttempts((prev) => prev + 1);
    }
  };

  const handleRetry = () => {
    setSelectedOption(null);
    setStatus('idle');
  };

  // Check if they are finished with the entire topic
  const hasFinishedAllChapters = worldQuests.every(q => completedQuests.includes(q.id));

  const handleNextQuest = () => {
    if (activeQuestIndex < worldQuests.length - 1) {
      handleSelectChapter(activeQuestIndex + 1);
    } else {
      // Done with topic
      onNavigate('dashboard');
    }
  };

  // Helper code split render
  const renderCodeTemplate = () => {
    const template = currentQuest.codeTemplate || '';
    const parts = template.split('__BLANK__');
    if (parts.length < 2) return <pre className="whitespace-pre-wrap">{template}</pre>;

    return (
      <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 font-mono text-xs leading-relaxed text-slate-300 relative overflow-hidden shadow-inner font-semibold">
        <div className="absolute top-2 right-4 flex items-center gap-1.5 text-[10px] text-slate-500 uppercase font-sans font-bold select-none">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          {currentQuest.codeLanguage || 'javascript'} • Sandbox
        </div>
        
        <div className="flex gap-1.5 mb-4 select-none pb-2 border-b border-white/5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
        </div>

        <pre className="whitespace-pre-wrap font-mono">
          {parts[0]}
          <span className={`inline-block px-3 py-1 rounded font-bold transition-all ${
            userCodeInput.trim() !== '' 
              ? 'bg-amber-505/25 border border-amber-500 text-amber-400 font-extrabold shadow-sm' 
              : 'bg-warm-accent/10 border border-dashed border-warm-accent/40 text-warm-accent/80 font-bold animate-pulse'
          } mx-1`}>
            {userCodeInput.trim() !== '' ? userCodeInput : '/* WRITE YOUR CODE BELOW */'}
          </span>
          {parts[1]}
        </pre>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-6" id="quest-screen-root">
      {/* Navigation and Title header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-warm-border">
        <button
          onClick={() => onNavigate('topic-selection')}
          className="inline-flex items-center gap-2 text-sm font-bold text-warm-text/70 hover:text-warm-accent transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Topics
        </button>

        <div className="text-xs text-warm-text/60 font-semibold flex items-center gap-2">
          <span>Active Mission Area:</span>
          <span className="px-2 py-0.5 rounded bg-warm-accent/10 text-warm-accent font-extrabold uppercase">
            {currentTopic.title}
          </span>
        </div>
      </div>

      {/* Chapters Progressive Pipeline Tabs */}
      <div className="mb-8" id="chapters-pipeline">
        <div className="text-xs font-extrabold text-warm-text/45 uppercase tracking-widest mb-3 select-none">
          Mission Chapter Progression
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {worldQuests.map((q, idx) => {
            const isCompleted = completedQuests.includes(q.id);
            const isActive = idx === activeQuestIndex;
            
            // Icon helper
            const getChapterIcon = (index: number) => {
              if (index < 5) return <BookOpen className="w-3.5 h-3.5" />;
              if (index < 12) return <Cpu className="w-3.5 h-3.5" />;
              return <Code className="w-3.5 h-3.5" />;
            };

            const getChapterTitle = (index: number) => {
              if (index < 5) return `T${index + 1}: Theory`;
              if (index < 12) return `S${index - 4}: Sim`;
              return `C${index - 11}: Code`;
            };

            return (
              <button
                key={q.id}
                id={`chapter-tab-${idx}`}
                onClick={() => handleSelectChapter(idx)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 text-center gap-1 transition-all cursor-pointer ${
                  isActive
                    ? 'border-warm-accent bg-warm-accent/5 font-extrabold text-warm-accent'
                    : isCompleted
                      ? 'border-warm-green/35 bg-warm-green/5 text-warm-green font-bold hover:border-warm-green/55'
                      : 'border-warm-border bg-warm-card text-warm-text/60 hover:text-warm-text/85 hover:border-warm-border/80'
                }`}
              >
                <div className="flex items-center gap-1 select-none">
                  {getChapterIcon(idx)}
                  <span className="text-[11px] font-bold tracking-wide">{getChapterTitle(idx)}</span>
                </div>
                {isCompleted ? (
                  <span className="text-[9px] font-extrabold uppercase bg-warm-green/20 text-warm-green px-1 rounded-sm">
                    Solved
                  </span>
                ) : (
                  <span className="text-[9px] font-bold uppercase bg-warm-cream text-warm-text/40 px-1 rounded-sm">
                    Open
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Learning Mode Segmented Toggle Switch */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 p-4 bg-warm-cream/30 border border-warm-border rounded-xl">
        <div className="flex flex-col">
          <span className="text-xs font-bold text-warm-text/80">Learning Presentation Filter:</span>
          <span className="text-[11px] text-warm-text/50">
            {learningMode === 'story'
              ? 'Enjoy the cozy, playful dialogue with your active world coding guides.'
              : 'Direct, clear, jargon-free explanations. Perfect for quick learning!'}
          </span>
        </div>

        <div className="flex items-center gap-2 bg-warm-cream p-1 border border-warm-border rounded-lg shadow-2xs">
          <button
            onClick={() => handleSetLearningMode('story')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer select-none ${
              learningMode === 'story'
                ? 'bg-warm-accent text-white shadow-xs'
                : 'text-warm-text/60 hover:text-warm-text/90'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            📖 Cozy Story Mode
          </button>
          <button
            id="toggle-study-mode-btn"
            onClick={() => handleSetLearningMode('study')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer select-none ${
              learningMode === 'study'
                ? 'bg-warm-accent text-white shadow-xs'
                : 'text-warm-text/60 hover:text-warm-text/90'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            💡 Direct Study Mode
          </button>
        </div>
      </div>

      {/* Main Grid: Split Story/DSA explanation & Interaction card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        {/* Left column: Story Campaign & Core DSA Explanations */}
        <div className="lg:col-span-7 space-y-6">
          {learningMode === 'story' ? (
            <>
              {/* Card 1: Narrative Story */}
              <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6 relative overflow-hidden shadow-xs">
                {/* Visual background indicator */}
                <div className="absolute right-0 top-0 text-7xl opacity-5 select-none font-sans mt-2 mr-2">
                  {character.avatar}
                </div>

                <div className="flex items-center gap-3.5 mb-4 pb-3 border-b border-warm-border/50">
                  <div className="w-12 h-12 rounded-xl bg-warm-cream border border-warm-border flex items-center justify-center text-2xl select-none shadow-xs text-center">
                    {character.avatar}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-warm-text text-sm">{character.name}</h4>
                    <p className="text-[11px] text-warm-text/50 font-bold uppercase tracking-wider">
                      {character.sub} • Active Speaker
                    </p>
                  </div>
                </div>

                {/* In-character dialogue narrative speech bubble */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-warm-accent uppercase tracking-wider flex items-center gap-1.5 select-none">
                    <Compass className="w-3.5 h-3.5" />
                    Scenario Log [Chapter {activeQuestIndex + 1}: {currentQuest.title}]
                  </p>
                  <p className="text-sm italic text-warm-text font-bold leading-relaxed bg-warm-cream/40 p-4 rounded-xl border border-warm-border/30">
                    "{currentQuest.storyIntro}"
                  </p>
                  <p className="text-sm text-warm-text/80 leading-relaxed font-medium">
                    {currentQuest.storyBody}
                  </p>
                </div>
              </div>

              {/* Card 2: DSA Analogy Explanation */}
              <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6 shadow-xs">
                <h3 className="text-lg font-extrabold text-warm-text mb-3 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-warm-blue" />
                  Algorithmic Core Simplified
                </h3>

                <div className="prose text-sm text-warm-text/75 leading-relaxed font-semibold mb-4 bg-warm-blue/5 p-4 rounded-xl border border-warm-blue/10">
                  {currentQuest.dsaExplanation}
                </div>

                {/* Quick visual diagram representation of DSA context */}
                <div className="relative p-6 border border-warm-border bg-warm-cream/30 rounded-xl flex flex-col items-center justify-center gap-2 select-none overflow-hidden text-center min-h-[140px]">
                  <div className="absolute top-2 left-3 inline-flex items-center gap-1 text-[10px] uppercase font-bold text-warm-text/40">
                    <Clock className="w-3 h-3" /> System Memory Diagram
                  </div>

                  {renderMemoryDiagram(topicId)}
                </div>
              </div>
            </>
          ) : (
            /* Direct Concept Study mode */
            <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6 shadow-xs space-y-6">
              {/* Concept Mode Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-warm-border/65 gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-warm-accent/10 border border-warm-accent/20 flex items-center justify-center text-warm-accent">
                    <Lightbulb className="w-4.5 h-4.5 fill-warm-accent/15" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-warm-text">Concept Study Guide</h3>
                    <p className="text-[10px] text-warm-text/50 uppercase tracking-widest font-extrabold">No stories • Plain English Facts</p>
                  </div>
                </div>

                {/* ELI5 Toggle */}
                <button
                  id="toggle-eli5-btn"
                  onClick={() => handleSetEli5(!isEli5)}
                  className={`px-3 py-1.5 rounded-lg text-[10.5px] font-extrabold tracking-wide border-2 transition-all flex items-center gap-1 cursor-pointer select-none ${
                    isEli5
                      ? 'border-warm-blue bg-warm-blue/10 text-warm-blue'
                      : 'border-warm-border bg-warm-cream/50 text-warm-text/50 hover:text-warm-text/80 hover:border-warm-border/80'
                  }`}
                >
                  👶 {isEli5 ? 'ELI5 Explanation On' : 'Explain to Me like I\'m 5'}
                </button>
              </div>

              {/* Core technical brief in simple sentences */}
              <div className="space-y-2">
                <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-warm-text/40 select-none">
                  What is this structure?
                </h4>
                <div className="p-4 rounded-xl border border-warm-border bg-warm-cream/10 text-warm-text font-bold text-sm leading-relaxed">
                  {currentQuest.dsaExplanation}
                </div>
              </div>

              {/* Dynamic Simplified ELI5 / Recap box */}
              <div className="p-5 rounded-xl border border-warm-blue/15 bg-warm-blue/5 space-y-2">
                <h4 className="text-xs font-extrabold text-warm-blue tracking-wide flex items-center gap-1.5 select-none">
                  {isEli5 ? '🥞 Simple Everyday Analogy' : '💡 Straightforward Recap'}
                </h4>
                <p className="text-sm font-semibold leading-relaxed text-warm-text">
                  {getSimplifiedDsiWording(topicId, isEli5)}
                </p>
              </div>

              {/* Checkable Goals to build confidence */}
              <div className="p-4 rounded-xl border border-warm-border bg-warm-cream/5 space-y-3">
                <h5 className="text-[10px] uppercase font-extrabold tracking-widest text-warm-text/40 select-none">
                  Quick Study Checkpoints
                </h5>
                <ul className="space-y-2 text-xs">
                  <li className="flex items-center gap-2 font-bold text-warm-text/85">
                    <input type="checkbox" defaultChecked className="rounded border-warm-border text-warm-accent focus:ring-warm-accent" />
                    <span>I read the physical representation rules.</span>
                  </li>
                  <li className="flex items-center gap-2 font-bold text-warm-text/85">
                    <input type="checkbox" defaultChecked className="rounded border-warm-border text-warm-accent focus:ring-warm-accent" />
                    <span>I verified the structural diagram below.</span>
                  </li>
                  <li className="flex items-center gap-2 font-bold text-warm-text/75">
                    <input type="checkbox" className="rounded border-warm-border text-warm-accent focus:ring-warm-accent" />
                    <span>I am ready to solve the challenge to the right!</span>
                  </li>
                </ul>
              </div>

              {/* Diagram */}
              <div className="space-y-2">
                <h4 className="text-[10px] uppercase font-extrabold tracking-widest text-warm-text/40 select-none">
                  Visual Layout Schema
                </h4>
                {/* Diagram render */}
                <div className="relative p-6 border border-warm-border bg-warm-cream/30 rounded-xl flex flex-col items-center justify-center gap-2 select-none overflow-hidden text-center min-h-[140px]">
                  <div className="absolute top-2 left-3 inline-flex items-center gap-1 text-[10px] uppercase font-bold text-warm-text/40">
                    <Clock className="w-3 h-3" /> System Memory Diagram
                  </div>

                  {renderMemoryDiagram(topicId)}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right column: Interactive Challenge / MCQ / Code Editor */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6 shadow-sm relative">
            {/* Top Reward Tag */}
            <div className="absolute right-4 top-4 flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20 select-none">
              <Star className="w-3 h-3 fill-amber-500" /> +{currentQuest.xpValue} XP
            </div>

            <h3 className="text-lg font-extrabold text-warm-text mb-4 pb-2 border-b border-warm-border flex items-center gap-1.5 select-none">
              {currentQuest.type === 'code' ? (
                <>
                  <Code className="w-5 h-5 text-warm-accent" />
                  Code Writing Challenge
                </>
              ) : (
                <>
                  <HelpCircle className="w-5 h-5 text-warm-accent" />
                  Active Challenge
                </>
              )}
            </h3>

            {/* Prompt Statement */}
            <p className="text-sm font-bold text-warm-text leading-relaxed mb-4">
              {currentQuest.challengeQuestion}
            </p>

            {/* Code editor wrapper check */}
            {currentQuest.type === 'code' && (
              <div className="mb-6">
                {renderCodeTemplate()}
              </div>
            )}

            {/* Options list / Code Input switcher */}
            {currentQuest.type === 'code' ? (
              <div className="space-y-3 mb-6 animate-fade-in" id="direct-code-editor">
                <label className="text-[11px] font-extrabold uppercase text-warm-text/45 flex items-center gap-1.5 select-none">
                  <Code className="w-3.5 h-3.5" />
                  Your JavaScript Solution Code:
                </label>
                <div className="relative">
                  <textarea
                    id="code-writing-textarea"
                    rows={4}
                    disabled={status === 'correct'}
                    value={userCodeInput}
                    onChange={(e) => {
                      if (status !== 'correct') {
                        setUserCodeInput(e.target.value);
                        setStatus('idle');
                      }
                    }}
                    placeholder={`e.g., let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;`}
                    className="w-full p-4 rounded-xl font-mono text-xs bg-slate-900 border-2 border-slate-800 text-slate-100 focus:border-warm-accent focus:ring-1 focus:ring-warm-accent transition-all leading-relaxed"
                  />
                  {status === 'idle' && userCodeInput.trim() !== '' && (
                    <button
                      onClick={() => setUserCodeInput('')}
                      className="absolute top-3 right-3 text-slate-500 hover:text-slate-300 text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-750 font-bold font-sans transition-colors"
                      title="Clear code input"
                    >
                      Clear
                    </button>
                  )}
                </div>
                
                {/* Helpful Guide Snippet to keep students moving */}
                <div className="flex justify-between items-center bg-warm-cream/35 border border-warm-border/60 rounded-xl p-3 text-xs">
                  <span className="font-semibold text-warm-text/60">Stuck? View code details:</span>
                  <button
                    onClick={() => {
                      setIsShowHint(!isShowHint);
                    }}
                    className="text-xs font-bold text-warm-accent hover:underline flex items-center gap-1 cursor-pointer select-none"
                  >
                    💡 {isShowHint ? 'Hide Code Keywords' : 'Reveal Hint Details'}
                  </button>
                </div>
                {isShowHint && (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-850 rounded-xl text-xs font-bold space-y-1 animate-fade-in">
                    <div>Expected keywords & functions in the solution:</div>
                    <code className="text-[11px] block bg-black/5 p-1 rounded font-mono text-amber-900 leading-normal whitespace-pre-wrap break-all">
                      {currentQuest.options[currentQuest.correctOptionIndex]}
                    </code>
                    <div className="text-[10px] text-amber-700/85 mt-1 font-normal leading-normal">
                      Type the code exactly or similar to fill in the blank. Trailing semicolons and whitespace formatting are handled!
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Options List for MCQ */
              <div className="space-y-3 mb-6">
                <span className="text-[11px] font-extrabold uppercase text-warm-text/45 select-none font-bold">
                  Select the correct option:
                </span>
                {currentQuest.options.map((option, index) => {
                  const isSelected = selectedOption === index;
                  return (
                    <button
                      key={index}
                      id={`option-${index}`}
                      disabled={status === 'correct'}
                      onClick={() => {
                        if (status !== 'correct') {
                          setSelectedOption(index);
                          setStatus('idle');
                        }
                      }}
                      className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm font-semibold border-2 transition-all cursor-pointer flex items-start gap-3 ${
                        isSelected
                          ? 'border-warm-accent bg-warm-accent/5 text-warm-text shadow-xs font-bold'
                          : 'border-warm-border hover:border-warm-accent/30 hover:bg-warm-cream/20 text-warm-text/80'
                      } ${status === 'correct' ? 'opacity-80' : ''}`}
                    >
                      {/* Index label badge */}
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 mt-0.5 select-none ${
                        isSelected ? 'bg-warm-accent text-white' : 'bg-warm-cream text-warm-text/60 border border-warm-border'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="leading-tight break-all font-semibold">{option}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Interactive Feedback Panel */}
            {status === 'wrong' && (
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl mb-6 text-rose-800 text-xs font-semibold flex items-start gap-2.5">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-sm text-rose-700">Sequence Mismatch!</div>
                  <p className="mt-1 leading-relaxed text-rose-600 font-medium">
                    {currentQuest.type === 'code' ? 'Your typed code does not match the expected pattern. Adjust your syntax or check variables formatting!' : 'That choice caused a system simulation fail. Check the core memories or dry-run the variables structure step-by-step!'}
                  </p>
                  {currentQuest.type !== 'code' && (
                    <button
                      id="retry-quest-btn"
                      onClick={handleRetry}
                      className="mt-2.5 font-extrabold text-rose-700 hover:underline flex items-center gap-1.5 cursor-pointer text-xs uppercase"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Re-attempt selection
                    </button>
                  )}
                </div>
              </div>
            )}

            {status === 'correct' && (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl mb-6 text-emerald-800 text-xs font-semibold">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold text-sm text-emerald-850">Clear! Chapter Restored. 🎉</div>
                    <p className="mt-1 leading-relaxed font-semibold text-emerald-700">
                      {currentQuest.explanation || 'Code successfully verified and compiled! The local buffer pathways have settled properly.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* General verification CTAs */}
            {status === 'idle' && (
              <button
                id="submit-quest-answer-btn"
                disabled={currentQuest.type === 'code' ? (userCodeInput.trim() === '') : (selectedOption === null)}
                onClick={handleVerifyAnswer}
                className={`w-full py-3.5 rounded-xl font-extrabold tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer text-sm shadow-xs uppercase ${
                  (currentQuest.type === 'code' ? (userCodeInput.trim() === '') : (selectedOption === null))
                    ? 'bg-warm-cream text-warm-text/40 border border-warm-border cursor-not-allowed'
                    : 'bg-warm-accent hover:bg-warm-accent/90 text-white'
                }`}
              >
                {currentQuest.type === 'code' ? 'Compile & Run Logic' : 'Submit Handshake Code'}
              </button>
            )}

            {/* Next Quest Success Navigation Button */}
            {status === 'correct' && (
              <button
                id="next-quest-btn"
                onClick={handleNextQuest}
                className="w-full py-3.5 rounded-xl bg-warm-green hover:bg-warm-green/90 text-white font-extrabold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer text-sm shadow-xs uppercase"
              >
                {activeQuestIndex < worldQuests.length - 1 ? (
                  <>
                    Unlock Next Chapter
                    <ChevronRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Complete Topic Mission
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            )}

            {isQuestAlreadyDone && (
              <div className="mt-4 p-3 bg-warm-cream/50 border border-warm-border rounded-lg text-center font-bold text-[11px] text-warm-green">
                ✓ You earned your permanent XP points on this mission. Feel free to replay any time.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
