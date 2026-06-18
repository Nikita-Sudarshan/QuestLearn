import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle, XCircle, Code, ChevronRight, HelpCircle, ArrowLeft, Terminal, Award, Flame, Star, ShieldAlert } from 'lucide-react';
import { CODING_CHALLENGES, CodingChallenge } from '../codingArenaData';
import { Screen, UserProfile } from '../types';
import { SKELETONS, transpileToJS, ProgrammingLanguage, LANGUAGE_NAMES } from '../utils/langTranspiler';

interface CodingArenaProps {
  profile: UserProfile;
  onNavigate: (screen: Screen) => void;
  onQuestSuccess: (questId: string, xpPoints: number) => void;
}

export default function CodingArena({ profile, onNavigate, onQuestSuccess }: CodingArenaProps) {
  const [activeChallengeIndex, setActiveChallengeIndex] = useState<number>(0);
  const currentChallenge = CODING_CHALLENGES[activeChallengeIndex];
  
  // Local code editing state & selected language
  const [selectedLang, setSelectedLang] = useState<ProgrammingLanguage>('javascript');
  const [userCode, setUserCode] = useState<string>('');
  
  // Test run results
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [testResults, setTestResults] = useState<{ inputDesc: string; passed: boolean; got: any; expected: any; error?: string }[]>([]);
  const [challengeStatus, setChallengeStatus] = useState<'idle' | 'failed' | 'passed'>('idle');
  const [showHint, setShowHint] = useState<boolean>(false);

  // Initialize skeletal state
  useEffect(() => {
    if (currentChallenge) {
      // Restore code if they edited before, otherwise use default skeleton corresponding to selecting language
      const saved = localStorage.getItem(`arena_code_${currentChallenge.id}_${selectedLang}`);
      const fallbackSkeleton = SKELETONS[currentChallenge.id]?.[selectedLang] || currentChallenge.codeSkeleton;
      setUserCode(saved || fallbackSkeleton);
      setTestResults([]);
      setChallengeStatus('idle');
      setShowHint(false);
      setLogs([]);
    }
  }, [currentChallenge, selectedLang]);

  const handleCodeChange = (val: string) => {
    setUserCode(val);
    localStorage.setItem(`arena_code_${currentChallenge.id}_${selectedLang}`, val);
    if (challengeStatus === 'failed') {
      setChallengeStatus('idle');
    }
  };

  const handleResetCode = () => {
    if (window.confirm(`Are you sure you want to reset your ${LANGUAGE_NAMES[selectedLang]} code to the default skeleton?`)) {
      const fallbackSkeleton = SKELETONS[currentChallenge.id]?.[selectedLang] || currentChallenge.codeSkeleton;
      setUserCode(fallbackSkeleton);
      localStorage.removeItem(`arena_code_${currentChallenge.id}_${selectedLang}`);
      setTestResults([]);
      setChallengeStatus('idle');
      setLogs([`Script reset to initial ${LANGUAGE_NAMES[selectedLang]} skeleton template.`]);
    }
  };

  // Helper code split compiler with live transpiling support for multiple languages
  const compileUserCode = (code: string, challengeId: string, lang: ProgrammingLanguage) => {
    // 1. Transpile to JS on the fly!
    const transpiledJS = transpileToJS(code, lang, challengeId);

    let targetName = 'sum';
    if (challengeId === 'arena-1') targetName = 'sum';
    else if (challengeId === 'arena-2') targetName = 'findMax';
    else if (challengeId === 'arena-3') targetName = 'reverseArray';
    else if (challengeId === 'arena-4') targetName = 'Stack';
    else if (challengeId === 'arena-5') targetName = 'isValidBrackets';
    else if (challengeId === 'arena-6') targetName = 'reverseList';
    else if (challengeId === 'arena-7') targetName = 'fib';
    else if (challengeId === 'arena-8') targetName = 'binarySearch';
    else if (challengeId === 'arena-9') targetName = 'inOrder';
    else if (challengeId === 'arena-10') targetName = 'hasPathBFS';

    try {
      // Validate common signature mistakes according to the chosen sandbox language
      if (lang === 'javascript') {
        if (challengeId === 'arena-4' && !code.includes('class Stack')) {
          throw new Error('Please declare a class named "Stack" utilizing standard Javascript notation.');
        }
        if (challengeId !== 'arena-4' && !code.includes(`function ${targetName}`)) {
          throw new Error(`Please declare a function named "${targetName}" before starting evaluation.`);
        }
      } else if (lang === 'python') {
        if (challengeId === 'arena-4' && !code.includes('class Stack')) {
          throw new Error('Please declare a class named "Stack" utilizing proper Python structures.');
        }
        if (challengeId !== 'arena-4' && !code.includes(`def ${targetName}`)) {
          throw new Error(`Please declare a Python function starting with "def ${targetName}".`);
        }
      } else if (lang === 'java') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare a solver method named "${targetName}" within your class.`);
        }
      } else if (lang === 'cpp') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare a valid C++ function named "${targetName}".`);
        }
      } else if (lang === 'kotlin') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare a Kotlin function/item named "${targetName}".`);
        }
      } else if (lang === 'r') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare an R function named "${targetName}".`);
        }
      } else if (lang === 'php') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare a PHP function named "${targetName}".`);
        }
      } else if (lang === 'c') {
        if (challengeId !== 'arena-4' && !code.includes(`${targetName}`)) {
          throw new Error(`Please declare a C function named "${targetName}".`);
        }
      }

      // Safe client compilation wrapper using the transpiled JS
      const evaluator = new Function(`${transpiledJS}\n return ${targetName};`);
      const compiledRef = evaluator();
      if (!compiledRef) {
        throw new Error(`Could not locate declared item "${targetName}" inside your code scope.`);
      }
      return { success: true, ref: compiledRef, error: null };
    } catch (err: any) {
      return { success: false, ref: null, error: err.message };
    }
  };

  const handleRunTests = () => {
    setIsRunning(true);
    setLogs([
      `Initializing browser ${LANGUAGE_NAMES[selectedLang]} compiler...`, 
      `Target Question: Level ${currentChallenge.level} - ${currentChallenge.title}`
    ]);
    
    setTimeout(() => {
      const compilation = compileUserCode(userCode, currentChallenge.id, selectedLang);
      
      if (!compilation.success) {
        setLogs((prev) => [
          ...prev, 
          '❌ COMPILATION CRASHED!', 
          `Reason: ${compilation.error}`,
          'Ensure your logic contains the expected function declarations.'
        ]);
        setChallengeStatus('failed');
        setIsRunning(false);
        return;
      }

      setLogs((prev) => [
        ...prev, 
        `⚡ Script compiled and transpiled successfully!`, 
        'Running unit assertion tests...'
      ]);
      
      // Execute each test case
      const results = currentChallenge.testCases.map((tc) => {
        return tc.testFn(compilation.ref);
      });

      setTestResults(results);
      const allPassed = results.every((r) => r.passed);
      
      if (allPassed) {
        setLogs((prev) => [
          ...prev, 
          '❇️ ALL TEST CASES PASSED SUCCESSFULLY!', 
          `Awarding ${currentChallenge.level * 30 + 100} XP and updating achievements.`
        ]);
        setChallengeStatus('passed');
        
        // Award XP!
        onQuestSuccess(currentChallenge.id, currentChallenge.level * 30 + 100);
      } else {
        const passedCount = results.filter(r => r.passed).length;
        setLogs((prev) => [
          ...prev, 
          `❌ ASSERTION FAILED: Passed ${passedCount}/${results.length} assertions.`,
          'Review the terminal outputs below to spot errors in extreme logic coordinates.'
        ]);
        setChallengeStatus('failed');
      }
      setIsRunning(false);
    }, 450);
  };

  // Lock status helpers
  const isUnlocked = (index: number) => {
    if (index === 0) return true;
    // Check if previous challenge is completed
    const prevId = CODING_CHALLENGES[index - 1].id;
    return profile.completedQuests.includes(prevId);
  };

  const handleSelectChallenge = (index: number) => {
    if (isUnlocked(index)) {
      setActiveChallengeIndex(index);
    }
  };

  // Format array/object safely for preview in Got/Expected cells
  const formatOutputVal = (val: any) => {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (typeof val === 'object') {
      try {
        return JSON.stringify(val);
      } catch (e) {
        return '[Object]';
      }
    }
    return String(val);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back button and page introduction subtitle */}
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-xs font-bold text-warm-text/60 hover:text-warm-accent flex items-center gap-1 mb-2.5 transition-colors cursor-pointer select-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Student Dashboard
          </button>
          <h1 className="text-2xl md:text-3xl font-extrabold text-warm-text tracking-tight flex items-center gap-2">
            <Code className="w-8 h-8 text-warm-accent" />
            Interactive Coding Lab
          </h1>
          <p className="text-xs text-warm-text/60 mt-1 max-w-xl font-medium">
            Test your structures in our multi-language compilation sandbox supporting <strong>JavaScript, Python 3, Java, C++, Kotlin, R, PHP, and C</strong>. Complete 10 progressive challenges to obtain scholar rewards!
          </p>
        </div>

        {/* Dashboard stat counters */}
        <div className="flex gap-4 p-3 bg-warm-card border border-warm-border rounded-xl">
          <div className="text-center px-4 border-r border-warm-border">
            <span className="text-[10px] font-bold text-warm-text/45 uppercase block">COMPLETED</span>
            <span className="text-lg font-black text-warm-green">
              {CODING_CHALLENGES.filter(c => profile.completedQuests.includes(c.id)).length}/10
            </span>
          </div>
          <div className="text-center px-2">
            <span className="text-[10px] font-bold text-warm-text/45 uppercase block">SCHOLAR XP</span>
            <span className="text-lg font-black text-amber-500">{profile.xp}</span>
          </div>
        </div>
      </div>

      {/* Main split interactive landscape layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: 1 to 10 progressive list tracker */}
        <div className="lg:col-span-4 space-y-3">
          <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-warm-text/45 mb-4 select-none">
              Progressive Levels (1-10)
            </h2>

            <div className="space-y-2">
              {CODING_CHALLENGES.map((challenge, index) => {
                const unlocked = isUnlocked(index);
                const isCompleted = profile.completedQuests.includes(challenge.id);
                const isActive = index === activeChallengeIndex;

                let difficultyColor = '';
                if (challenge.difficulty === 'Beginner') difficultyColor = 'text-emerald-600 bg-emerald-50';
                else if (challenge.difficulty === 'Easy') difficultyColor = 'text-teal-600 bg-teal-50';
                else if (challenge.difficulty === 'Medium') difficultyColor = 'text-amber-600 bg-amber-50';
                else if (challenge.difficulty === 'Hard') difficultyColor = 'text-indigo-600 bg-indigo-50';
                else difficultyColor = 'text-rose-600 bg-rose-55';

                return (
                  <button
                    key={challenge.id}
                    disabled={!unlocked}
                    onClick={() => handleSelectChallenge(index)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      isActive
                        ? 'border-warm-accent bg-warm-accent/5 ring-1 ring-warm-accent shadow-xs'
                        : unlocked
                        ? 'border-warm-border bg-warm-cream/25 hover:bg-warm-cream/50 cursor-pointer'
                        : 'border-warm-border bg-warm-cream/5 opacity-55 cursor-not-allowed select-none'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-warm-accent font-bold">
                          Lvl {challenge.level}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold font-mono ${difficultyColor}`}>
                          {challenge.difficulty}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-sm text-warm-text mt-1 truncate">
                        {challenge.title}
                      </h3>
                      <p className="text-[10px] text-warm-text/50 truncate mt-0.5 font-medium">
                        {challenge.description}
                      </p>
                    </div>

                    <div className="shrink-0">
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-warm-green fill-warm-green/10" />
                      ) : unlocked ? (
                        <ChevronRight className="w-4 h-4 text-warm-border group-hover:text-warm-accent transition-colors" />
                      ) : (
                        <svg className="w-4 h-4 text-warm-text/30" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Editor workspace */}
        <div className="lg:col-span-8 space-y-6">
          {/* Question Brief Panel */}
          <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-warm-accent">
              <Star className="w-4 h-4 fill-warm-accent/15" />
              <span>ACTIVE CHALLENGE BRIEFING</span>
            </div>
            <h2 className="text-xl font-bold text-warm-text leading-tight">{currentChallenge.title}</h2>
            <p className="text-xs text-warm-text/70 mt-2 leading-relaxed font-semibold">
              {currentChallenge.instructions}
            </p>
            
            <div className="bg-warm-cream/40 rounded-xl p-3 border border-warm-border mt-3 text-xs leading-relaxed space-y-1 text-warm-text/75">
              <span className="font-extrabold uppercase text-[10px] tracking-wider text-warm-text/45 block">Expected Logic Outcomes:</span>
              <p>Write your solution in JavaScript, Python, Java, C++, Kotlin, R, PHP, or C. Your selected language code will be parsed, transpiled to ECMAScript benchmarks, and validated directly in the sandbox console.</p>
            </div>
          </div>

          {/* Interactive Code Editor Sheet */}
          <div className="relative border-2 border-slate-800 rounded-2xl bg-slate-950 overflow-hidden shadow-md">
            {/* Editor Header */}
            <div className="px-5 py-3 border-b border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between bg-slate-900 gap-3 select-none">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                </div>
                <div className="h-4 w-px bg-slate-800"></div>
                
                {/* Modern Language Select switcher */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] uppercase font-extrabold text-slate-500 font-sans tracking-wide">Language:</span>
                  <select
                    id="editor-language-selector"
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value as ProgrammingLanguage)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 rounded px-2 py-0.5 text-xs font-bold font-mono outline-none focus:border-warm-accent cursor-pointer text-center"
                  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python 3</option>
                    <option value="java">Java 17</option>
                    <option value="cpp">C++ 20</option>
                    <option value="kotlin">Kotlin 1.9</option>
                    <option value="r">R Language</option>
                    <option value="php">PHP 8.2</option>
                    <option value="c">C (GCC)</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-between sm:justify-end gap-3 font-mono text-[11px] text-slate-400">
                <span>
                  {selectedLang === 'javascript' && 'main.js'}
                  {selectedLang === 'python' && 'solution.py'}
                  {selectedLang === 'java' && 'Solution.java'}
                  {selectedLang === 'cpp' && 'main.cpp'}
                  {selectedLang === 'kotlin' && 'main.kt'}
                  {selectedLang === 'r' && 'solution.r'}
                  {selectedLang === 'php' && 'index.php'}
                  {selectedLang === 'c' && 'solution.c'}
                </span>
                <button
                  onClick={handleResetCode}
                  className="text-[10px] font-bold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer border border-slate-700 px-3 py-1 rounded bg-slate-850 flex items-center gap-1 select-none font-sans"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Skeleton
                </button>
              </div>
            </div>

            {/* Editing Box */}
            <div className="relative font-mono text-xs text-slate-100 flex">
              {/* Fake Line Numbers */}
              <div className="p-4 pr-1 pl-2 text-slate-600 bg-slate-950 text-right select-none select-none border-r border-white/5 font-mono text-[11px] w-8">
                {Array.from({ length: userCode.split('\n').length + 5 }).map((_, i) => (
                  <div key={i} className="leading-relaxed h-5">{i + 1}</div>
                ))}
              </div>

              <textarea
                id="main-editor-textarea"
                rows={16}
                value={userCode}
                onChange={(e) => handleCodeChange(e.target.value)}
                disabled={challengeStatus === 'passed'}
                className="flex-1 p-4 bg-slate-950 outline-none leading-relaxed text-slate-200 antialiased font-mono overflow-x-auto whitespace-pre font-bold h-72 resize-y text-xs"
                placeholder={`// Start writing your ${LANGUAGE_NAMES[selectedLang]} algorithm here...`}
              />
            </div>

            {/* Run Actions Dock */}
            <div className="px-5 py-4 border-t border-white/5 bg-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 cursor-pointer select-none"
                >
                  <HelpCircle className="w-4 h-4 text-warm-accent" />
                  {showHint ? 'Hide Assistant Hints' : 'Stuck? Show Hints'}
                </button>
              </div>

              <button
                disabled={isRunning || challengeStatus === 'passed'}
                onClick={handleRunTests}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-extrabold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                  challengeStatus === 'passed'
                    ? 'bg-warm-green hover:bg-warm-green/95 text-white'
                    : 'bg-warm-accent hover:bg-warm-accent/90 text-white'
                }`}
              >
                <Play className="w-4 h-4 fill-current" />
                {isRunning ? 'Compiling script...' : challengeStatus === 'passed' ? 'Solved!' : 'Compile & Run Logic'}
              </button>
            </div>

            {/* Hint view drawer */}
            {showHint && (
              <div className="p-5 border-t border-amber-500/10 bg-amber-500/5 text-amber-100 font-sans text-xs">
                <h4 className="font-extrabold flex items-center gap-2 text-amber-500 mb-1.5 select-none">
                  <Star className="w-4 h-4 text-amber-500 fill-current" />
                  Algorithm & Framework Advice:
                </h4>
                <p className="leading-relaxed text-amber-100/90 font-medium">
                  {currentChallenge.hint}
                </p>
                <div className="mt-2 text-[10px] text-amber-400/80">
                  Tip: Clean functions which perform in-line loops or utilize standard properties yield optimal outcomes. Semicolons and whitespaces are bypassed dynamically by normalizers.
                </div>
              </div>
            )}
          </div>

          {/* Test Case Assertion Result Grids */}
          {testResults.length > 0 && (
            <div className="bg-warm-card border-2 border-warm-border rounded-2xl p-5 animate-fade-in">
              <h3 className="text-sm font-extrabold text-warm-text uppercase tracking-wider mb-4 flex items-center gap-2">
                <CheckCircle className="w-4.5 h-4.5 text-warm-accent" />
                Unit Test Case Assertions
              </h3>

              <div className="space-y-3.5">
                {testResults.map((tr, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-3 ${
                      tr.passed
                        ? 'bg-warm-green/5 border-warm-green/20'
                        : 'bg-rose-50/20 border-rose-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {tr.passed ? (
                          <CheckCircle className="w-4 h-4 text-warm-green" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-500" />
                        )}
                        <span className="font-extrabold text-sm text-warm-text font-mono">
                          Assertion #{index + 1}: {tr.inputDesc}
                        </span>
                      </div>
                      {tr.error && (
                        <p className="text-[10px] text-rose-600 font-semibold font-mono space-x-1 pl-6">
                          ⚠️ Execution error: {tr.error}
                        </p>
                      )}
                    </div>

                    <div className="flex gap-4 text-xs font-mono pl-6 md:pl-0">
                      <div className="text-warm-text/60">
                        Got: <span className={`font-bold ml-1 ${tr.passed ? 'text-warm-green' : 'text-rose-600 font-black'}`}>
                          {formatOutputVal(tr.got)}
                        </span>
                      </div>
                      <div className="h-4 w-px bg-warm-border"></div>
                      <div className="text-warm-text/75">
                        Expected: <span className="font-bold text-warm-text">{formatOutputVal(tr.expected)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Solved Banner */}
              {challengeStatus === 'passed' && (
                <div className="mt-5 p-5 bg-warm-green/10 border-2 border-warm-green/20 rounded-2xl flex items-center gap-4 animate-fade-in">
                  <div className="w-12 h-12 rounded-xl bg-warm-green flex items-center justify-center text-white shrink-0 shadow-sm animate-pulse">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-warm-text leading-tight">Level {currentChallenge.level} Completed!</h4>
                    <p className="text-xs text-warm-text/60 mt-0.5 leading-relaxed font-semibold">
                      Your solution passes all bounds successfully. You completed Level {currentChallenge.level} coding and obtained scholar rewards! Try subsequent challenges.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Dev Live Output Logger (Logs compilation and runtime trace outputs) */}
          <div className="bg-slate-950 border-2 border-slate-800 rounded-2xl overflow-hidden font-mono text-xs">
            <div className="px-5 py-3 border-b border-white/5 bg-slate-900 flex items-center justify-between select-none">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-slate-500" />
                Sandbox Console terminal log
              </span>
              <button
                onClick={() => setLogs([])}
                className="text-[9px] font-bold text-slate-500 hover:text-slate-350 transition-colors"
              >
                Clear log
              </button>
            </div>
            
            <div className="p-5 font-mono leading-relaxed h-32 overflow-y-auto text-slate-400 space-y-1 bg-black/40 font-semibold select-text">
              {logs.length === 0 ? (
                <span className="text-slate-650 italic select-none">No active logs in the buffer workspace. Initiate target compilation code to examine trace events...</span>
              ) : (
                logs.map((log, index) => {
                  let logColor = 'text-slate-400';
                  if (log.includes('❌') || log.includes('error')) logColor = 'text-rose-450';
                  else if (log.includes('❇️') || log.includes('⚡') || log.includes('❇️')) logColor = 'text-emerald-400';
                  else if (log.includes('Target')) logColor = 'text-slate-500 font-bold';
                  return (
                    <div key={index} className={`whitespace-pre-wrap leading-relaxed ${logColor}`}>
                      {log}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
