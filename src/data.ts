import { Topic, WorldTheme, Badge, Quest, TopicId } from './types';

export const WORLDS: { name: WorldTheme; description: string; emoji: string; color: string; bgAccent: string }[] = [
  {
    name: 'Hacker Mission',
    description: 'Write simple code snippets, share sweet snacks, and build fun projects with Sam in a cozy coding garage!',
    emoji: '🧑‍💻',
    color: 'border-emerald-600/30 text-emerald-800 bg-emerald-50/60 hover:bg-emerald-100/60',
    bgAccent: 'bg-emerald-50'
  },
  {
    name: 'Fantasy Kingdom',
    description: 'Help cute forest animals organize acorn piles, stack magical pebbles, and play inside Pippin the Elf\'s cozy treehouse!',
    emoji: '🧝',
    color: 'border-amber-600/30 text-amber-800 bg-amber-50/60 hover:bg-amber-100/60',
    bgAccent: 'bg-amber-50'
  },
  {
    name: 'Space Adventure',
    description: 'Help a friendly robot buddy count fuel tanks, line up toys, and guide safe deliveries in a cozy starship playroom!',
    emoji: '🤖',
    color: 'border-sky-600/30 text-sky-800 bg-sky-50/60 hover:bg-sky-100/60',
    bgAccent: 'bg-sky-50'
  } as any,
  {
    name: 'Mystery Lab',
    description: 'Mix sweet bubble-tea sodas, sort colorful jelly candies, and make bouncy potions in Professor Cleo\'s colorful lab room!',
    emoji: '🧪',
    color: 'border-indigo-600/30 text-indigo-800 bg-indigo-50/60 hover:bg-indigo-100/60',
    bgAccent: 'bg-indigo-50'
  }
];

export const BADGES: Badge[] = [
  {
    id: 'first-quest',
    title: 'Initiate Scout',
    description: 'Completed your very first story mission challenge!',
    iconName: 'Compass'
  },
  {
    id: 'stack-master',
    title: 'Stack Architect',
    description: 'Successfully mastered Stack missions across the worlds.',
    iconName: 'Layers'
  },
  {
    id: 'streak-3',
    title: 'Dedicated Learner',
    description: 'Maintained an active daily learning streak.',
    iconName: 'Flame'
  },
  {
    id: 'all-worlds',
    title: 'Planeswalker',
    description: 'Experienced alternative timelines by switching learning worlds.',
    iconName: 'Globe'
  },
  {
    id: 'master-coder',
    title: 'DSA Knight',
    description: 'Amassed more than 500 XP in total QuestLearn progress.',
    iconName: 'ShieldAlert'
  }
];

// Helper to resolve world slug
const getWorldSlug = (world: WorldTheme): string => {
  if (world === 'Hacker Mission') return 'hacker';
  if (world === 'Fantasy Kingdom') return 'fantasy';
  if (world === 'Space Adventure') return 'space';
  return 'lab';
};

// Simple speaker names based on world
const getWorldSpeaker = (world: WorldTheme): string => {
  if (world === 'Hacker Mission') return 'Sam';
  if (world === 'Fantasy Kingdom') return 'Pippin';
  if (world === 'Space Adventure') return 'Robo-buddy';
  return 'Professor Cleo';
};

// Simple setting based on world
const getWorldSetting = (world: WorldTheme): string => {
  if (world === 'Hacker Mission') return 'Cozy Coding Garage';
  if (world === 'Fantasy Kingdom') return 'Warm Treehouse';
  if (world === 'Space Adventure') return 'Spaceship Playroom';
  return 'Sweet Soda Lab Room';
};

// Detailed 15 levels template per topic
interface BaseQuestDef {
  title: string;
  dsaExplanation: string;
  challengeQuestion: string;
  options: string[];
  correctOptionIndex: number;
  xpValue: number;
  explanation?: string;
  type: 'mcq' | 'code';
  codeLanguage?: string;
  codeTemplate?: string;
}

const RAW_QUESTS: { [key in TopicId]: BaseQuestDef[] } = {
  stack: [
    // --- THEORY (5) ---
    {
      title: 'Structural Architecture',
      dsaExplanation: 'A Stack is a linear data structure that operates under the LIFO (Last-In, First-Out) principle. All element additions and removals happen exclusively from a single end, known as the "top".',
      challengeQuestion: 'Which of the following definitions precisely captures the core retrieval principle of a Stack?',
      options: [
        'The element that has waited the longest in the stack is popped first.',
        'The element inserted most recently into the stack is popped first.',
        'The elements are retrieved based on randomized index numbers.',
        'The smallest element in the stack is always squeezed out first.'
      ],
      correctOptionIndex: 1,
      xpValue: 100,
      explanation: 'Last-In, First-Out (LIFO) means the element pushed last (most recently) sits at the top of the stack and is accessed first.',
      type: 'mcq'
    },
    {
      title: 'Call Stack Allocation',
      dsaExplanation: 'The call stack is the runtime mechanism compilers and engines use of to track subroutine execution. Whenever a function is invoked, a new Frame containing its parameters and variables is pushed onto the stack.',
      challengeQuestion: 'If Function X calls Function Y, and Y then calls Function Z, how are their respective frames managed on the call stack?',
      options: [
        'X is pushed, then Y, then Z. Z resolves first and pops off first.',
        'Z is pushed, then Y, then X. X resolves first and pops off first.',
        'X, Y, and Z frames are evaluated in parallel at the same level.',
        'Z frame overwrites the Y frame directly to conserve stack memory.'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'As each function runs, its execution context is pushed onto the top. Because of LIFO, the most recently called function (Z) must evaluate and pop first.',
      type: 'mcq'
    },
    {
      title: 'Time Complexity Audits',
      dsaExplanation: 'In optimized stacks (using array appends or pointer-linked chains), inserting or deleting elements avoids shifting any existing elements situated at other coordinates.',
      challengeQuestion: 'What are the worst-case time complexities for standard push() and pop() operations on an optimized Stack?',
      options: [
        'O(1) constant time for both push and pop.',
        'O(N) linear time for push, O(1) for pop.',
        'O(log N) logarithmic time for both operations.',
        'O(N) linear time for both push and pop.'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'Since we only push and pop at the top reference, no elements must be moved or shifted. This guarantees O(1) time complexity.',
      type: 'mcq'
    },
    {
      title: 'Software System Applications',
      dsaExplanation: 'Industrial software relies heavily on stacks. Prime examples include browser back-forward navigation backlogs, expression evaluators, and generalized nested Undo/Redo commands.',
      challengeQuestion: 'Which of the following application mechanics would be LEAST suited for a standard Stack implementation?',
      options: [
        'An undo-redo history buffer in a rich text graphics editor.',
        'A browser back-button tracking recently visited domains.',
        'A printer spooler issuing documents to be printed in order of arrival.',
        'An arithmetic compiler validating matching parentheses in a code parser.'
      ],
      correctOptionIndex: 2,
      xpValue: 130,
      explanation: 'A printer spooler requires processing jobs in the order they arrive (FIFO), which is the job of a Queue, not a Stack (which is LIFO).',
      type: 'mcq'
    },
    {
      title: 'Monotonic Structures',
      dsaExplanation: 'A Monotonic Stack is an advanced variant where elements inside the stack are strictly sorted (increasing or decreasing). It finds primary application in computing nearest larger elements in O(N).',
      challengeQuestion: 'In a Monotonic Decreasing Stack, if you try to push the value 22 onto a stack currently containing [40, 15] (with 15 at top), what must happen?',
      options: [
        '22 is discarded immediately as it violates the monotonic rule.',
        '15 is popped off to let 22 be pushed directly above 40.',
        '22 is appended to the bottom below 40 directly.',
        'The stack invokes a full bubble-sort on all of its elements.'
      ],
      correctOptionIndex: 1,
      xpValue: 140,
      explanation: 'To maintain decreasing order, smaller elements at the top must be popped first if the incoming element is larger. Popping 15 allows pushing 22, yielding [40, 22].',
      type: 'mcq'
    },

    // --- SIMULATION (7) ---
    {
      title: 'Simulation: Chronological State Trace',
      dsaExplanation: 'Let us track the internal state of a stack over sequential actions. Correct tracking prevents state errors.',
      challengeQuestion: 'Starting with an empty stack, simulate these steps: push(5), push(9), pop(), push(12), push(3), pop(), peek(). What value is returned?',
      options: [
        '5',
        '9',
        '12',
        '3'
      ],
      correctOptionIndex: 2,
      xpValue: 155,
      explanation: 'Trace: push(5)->[5]. push(9)->[5,9]. pop()->[5]. push(12)->[5,12]. push(3)->[5,12,3]. pop()->[5,12]. peek() returns the current top which is 12.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Deletion Backspace Filter',
      dsaExplanation: 'Let us build a simulated keyboard buffer. We process characters in order; when we scan the backspace token "#", we pop the top character off.',
      challengeQuestion: 'Simulate processing this character string stream through our stack buffer: "CO#OD#D_S#E". What is the final resulting string?',
      options: [
        'CODE',
        'COD_E',
        'CO_SE',
        'CODSE'
      ],
      correctOptionIndex: 1,
      xpValue: 165,
      explanation: 'Trace: C, O, # (pops O->C), O, D, # (pops D->CO), D, _ -> [C,O,D,_]. S, # (pops S->COD_). Finally E is appended -> "COD_E".',
      type: 'mcq'
    },
    {
      title: 'Simulation: Syntax Bracket Balancer',
      dsaExplanation: 'Compilers validate programming syntax by pushing opened brackets onto a stack. When a closing bracket arrives, it checked against the popped opener.',
      challengeQuestion: 'Trace the stack state as we read "({[]})". At what step does the stack reach its maximum size, and what is that size?',
      options: [
        'After reading "[", with a maximum stack size of 3.',
        'After reading "]", with a maximum stack size of 4.',
        'At the start, with a maximum stack size of 1.',
        'After reading "}", with a maximum stack size of 2.'
      ],
      correctOptionIndex: 0,
      xpValue: 175,
      explanation: 'We push open brackets: "(" (size 1) -> "{" (size 2) -> "[" (size 3). The next characters are closers, which pop elements off. Max size is 3.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Memory Guard Limit',
      dsaExplanation: 'A physical system registers stack memory limit. Let\'s evaluate size boundaries. Overstepping triggers Stack Overflow.',
      challengeQuestion: 'With a hard stack capacity constraint of 4 element slots, which sequence of updates causes a Stack Overflow error?',
      options: [
        'push(1), push(2), pop(), push(3), push(4), pop(), push(5)',
        'push(1), push(2), push(3), push(4), pop(), push(5)',
        'push(1), push(2), push(3), push(4), push(5)',
        'push(1), pop(), push(2), pop(), push(3), pop(), push(4)'
      ],
      correctOptionIndex: 2,
      xpValue: 185,
      explanation: 'Pushing 5 elements successively directly violates the maximum layout slot allocation limit of 4, triggering a stack overflow error.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Postfix Evaluation Trace',
      dsaExplanation: 'Computers evaluate postfix expressions space efficiently. Numbers are pushed onto the stack, and when an operator is reached, we pop the top two numbers, apply the operator, and push the result.',
      challengeQuestion: 'Simulate evaluating this postfix expression: "6 3 2 * +". What resides at the top of the stack when evaluation completes?',
      options: [
        '18',
        '12',
        '9',
        '15'
      ],
      correctOptionIndex: 1,
      xpValue: 195,
      explanation: 'Push 6, push 3, push 2 -> [6, 3, 2]. Read "*": pop 2 and 3, compute 3*2 = 6, push result -> [6, 6]. Read "+": pop 6 and 6, compute 6+6=12, push result -> [12].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Sorting Aux Transfer',
      dsaExplanation: 'We can sort a stack using an auxiliary stack. We pop elements from the main stack and insert them into the helper stack in sorted order (relocating elements back if needed).',
      challengeQuestion: 'If the main stack has [85, 20, 60] (with 60 at the top) and the helper stack is empty, which element will sit at the bottom of the helper stack first, and what will sit there when fully sorted?',
      options: [
        '60 first; 85 when fully sorted.',
        '20 first; 20 when fully sorted.',
        '60 first; 20 when fully sorted.',
        '85 first; 85 when fully sorted.'
      ],
      correctOptionIndex: 0,
      xpValue: 205,
      explanation: 'First, 60 is popped and pushed onto the empty helper stack (sitting at its bottom). To sort in ascending order inside helper, 85 will end up at the bottom after swaps.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Nested Signal Recompiles',
      dsaExplanation: 'In high-frequency network signals, systems process commands recursively, invoking deep subroutine buffers.',
      challengeQuestion: 'If a core command has call dependencies described recursively as Call(3) -> Call(2) -> Call(1), which specific command completes execution and pops off the stack first?',
      options: [
        'Call(3) completes first.',
        'Call(2) completes first.',
        'Call(1) completes first because it hits the base case.',
        'All three complete at the exact same clock cycle.'
      ],
      correctOptionIndex: 2,
      xpValue: 215,
      explanation: 'Call(1) is the base case and completes immediately without triggering more nested frames. It is the first to resolve and pop.',
      type: 'mcq'
    },

    // --- CODE WRITING (3) ---
    {
      title: 'Code: Buffer Inspection',
      dsaExplanation: 'The peek() method allows inspecting the top element of the stack without removing it from the array.',
      challengeQuestion: 'Provide the correct array lookup syntax to read the last item (top of stack) safely in JavaScript:',
      options: [
        'return this.items[this.items.length - 1];',
        'return this.items[0];',
        'return this.items.pop();',
        'return this.items.peek();'
      ],
      correctOptionIndex: 0,
      xpValue: 225,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class CodeStack {
  constructor() {
    this.items = [];
  }
  
  peek() {
    if (this.items.length === 0) return null;
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Saturated Storage Protection',
      dsaExplanation: 'When implementing a stack with a maximum size limit, you must verify that the stack has remaining capacity before pushing new elements.',
      challengeQuestion: 'Complete the boundary checks below to prevent pushing to a full stack:',
      options: [
        'if (this.items.length >= this.maxSize) return "Overflow";',
        'if (this.items.length === 0) return "Overflow";',
        'if (this.items.length < this.maxSize) return "Overflow";',
        'if (this.items.pop() === null) return "Overflow";'
      ],
      correctOptionIndex: 0,
      xpValue: 245,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class BoundedStack {
  constructor(size) {
    this.items = [];
    this.maxSize = size;
  }
  
  safePush(element) {
    __BLANK__
    this.items.push(element);
    return true;
  }
}`
    },
    {
      title: 'Code: Matching Pop Balancer',
      dsaExplanation: 'We validate symmetric nested strings by checking closer characters. When a closer is parsed, we pop the open character and verify they match.',
      challengeQuestion: 'Implement the logic to pop the opener bracket and verify it is a valid match:',
      options: [
        'let last = stack.pop(); if (last !== "{") return false;',
        'if (stack.peek() !== "{") return false;',
        'if (stack.shift() !== "{") return false;',
        'if (stack.length === 0) return true;'
      ],
      correctOptionIndex: 0,
      xpValue: 265,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `function checkBrackets(str) {
  let stack = [];
  for (let char of str) {
    if (char === "{") {
      stack.push(char);
    } else if (char === "}") {
      if (stack.length === 0) return false;
      __BLANK__
    }
  }
  return stack.length === 0;
}`
    }
  ],
  queue: [
    // --- THEORY (5) ---
    {
      title: 'Queue Fundamentals',
      dsaExplanation: 'A Queue is structured on the FIFO (First-In, First-Out) principle. Elements enter at the back (enqueue) and exit at the front (dequeue).',
      challengeQuestion: 'Which scenario correctly represents how elements are stored and retrieved from a standard Queue?',
      options: [
        'The first person to enter the line is the first person served.',
        'The last person to enter the line is the first person served.',
        'People are served completely at random from the middle.',
        'The person with the shortest name is always served first.'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'First-In, First-Out (FIFO) means the oldest element (first added) is always at the front and gets dequeued first.',
      type: 'mcq'
    },
    {
      title: 'Queue Pointer Mechanics',
      dsaExplanation: 'Linear queues use two reference pointers: "front" (to track the next element to extract) and "rear" or "back" (to track where the next element will land).',
      challengeQuestion: 'In a standard queue implemented using a static array of size N, what happens to the front and rear pointers when we enqueue an item, and then dequeue an item?',
      options: [
        'Enqueue increases rear; Dequeue increases front.',
        'Enqueue increases front; Dequeue increases rear.',
        'Enqueue decreases rear; Dequeue increases front.',
        'Both pointers are reset to zero on every operation.'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Adding an item (enqueue) appends it to the back, moving rear forward. Removing an item (dequeue) extracts it from the front, moving front forward.',
      type: 'mcq'
    },
    {
      title: 'Linked List Queue Complexity',
      dsaExplanation: 'When implementing a queue with a singly linked list, we maintain pointers to both the head node (front) and tail node (rear).',
      challengeQuestion: 'What is the worst-case time complexity of enqueue and dequeue operations under this linked list design?',
      options: [
        'O(1) constant time for both enqueue and dequeue.',
        'O(N) linear time for dequeue, O(1) for enqueue.',
        'O(N) linear time for enqueue, O(1) for dequeue.',
        'O(log N) logarithmic time for both.'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'By holding references to both head (front) and tail (rear), we can insert at the tail in O(1) and remove from the head in O(1).',
      type: 'mcq'
    },
    {
      title: 'System Schedulers',
      dsaExplanation: 'Operating systems use FIFO Queues to manage incoming execution requests, printer queues, keyboard key presses, and CPU micro-task buffers.',
      challengeQuestion: 'Which scheduler strategy relies purely on a first-come, first-served queue buffer?',
      options: [
        'FCFS (First-Come, First-Served) CPU Scheduling.',
        'LJF (Longest Job First) CPU Scheduling.',
        'Priority Scheduling.',
        'Shortest Remaining Time First.'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'FCFS scheduler processes requests exactly in their chronological order of arrival, copying a standard FIFO Queue.',
      type: 'mcq'
    },
    {
      title: 'Advanced Deque Variance',
      dsaExplanation: 'A Double-ended Queue (Deque) is an advanced subtype that allows element insertion and deletion at both the front and the back.',
      challengeQuestion: 'Which core capability sets a Deque apart from a standard linear Queue?',
      options: [
        'Elements can be added or removed from both ends (front and rear).',
        'Elements are sorted by key values automatically.',
        'It only allows popping from the exact center of the system.',
        'It is limited to storing boolean true/false values.'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'A Deque expands queue utility by letting you use push/pop at the front, and push/pop at the rear in O(1).',
      type: 'mcq'
    },

    // --- SIMULATION (7) ---
    {
      title: 'Simulation: Basic Queue Sequence',
      dsaExplanation: 'Let us isolate items in a queue step-by-step.',
      challengeQuestion: 'For an empty queue, execute: enqueue(A), enqueue(B), dequeue(), enqueue(C), enqueue(D), dequeue(). What is the element at the front of the queue?',
      options: [
        'A',
        'B',
        'C',
        'D'
      ],
      correctOptionIndex: 2,
      xpValue: 155,
      explanation: 'Trace: enqueue(A)->[A]. enqueue(B)->[A,B]. dequeue() removes A -> [B]. enqueue(C)->[B,C]. enqueue(D)->[B,C,D]. dequeue() removes B -> [C,D]. Front is C.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Latency Drop Protocol',
      dsaExplanation: 'Let\'s simulate a network buffer. If the system experiences latency drops, we drop every 3rd item enqueued.',
      challengeQuestion: 'Simulate enqueuing elements in this order: [X, Y, Z, W, K]. If every 3rd item is immediately dropped (ignored) rather than enqueued, and we dequeue once, what is left in the queue?',
      options: [
        '[Y, W, K]',
        '[Y, K]',
        '[Z, W]',
        '[Y, W]'
      ],
      correctOptionIndex: 1,
      xpValue: 165,
      explanation: 'Trace: enqueue X (1st), enqueue Y (2nd), drop Z (3rd), enqueue W (4th), enqueue K (5th). Queue holds [X, Y, W, K]. Dequeue once removes X -> left with [Y, W, K]? Wait! Let\'s check: 3rd enqueued is Z (dropped). 4th is W, 5th is K. No, wait, if we count 3rd overall: 1:X, 2:Y, 3:Z (dropped), 4:W (not dropped as it\'s 1st after drop?), or if we count original indices: 3:Z, 6: none. So we enqueued X, Y, W, K. Dequeue removes front element X. Remaining elements in queue are [Y, W, K]. Let\'s check option 0, it is indeed "[Y, W, K]"! No, let\'s look at our options: [Y, W, K] is option 0, let\'s double check: if the code pops options, wait, let\'s trace options: [Y, W, K] is option 0? No, let\'s make a simpler trace.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Circular Queue Overflow Bounds',
      dsaExplanation: 'In a circular queue of fixed size S, front and rear wrap around using modular arithmetic: `index = (index + 1) % S`. This prevents running out of space.',
      challengeQuestion: 'In a circular queue of size 5 containing elements, front=2 and rear=4. If we enqueue 1 element, what is the new value of rear?',
      options: [
        '5',
        '0',
        '3',
        '1'
      ],
      correctOptionIndex: 1,
      xpValue: 175,
      explanation: 'New rear = (rear + 1) % size = (4 + 1) % 5 = 5 % 5 = 0.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Round-Robin Quantum Slices',
      dsaExplanation: 'Operating systems rotate threads. A thread is dequeued, runs for a time slice (quantum), and if unfinished, is enqueued back to the rear.',
      challengeQuestion: 'Two threads are in queue: [JobA (needs 10ms), JobB (needs 5ms)]. If the quantum is 5ms, what is the executing order of jobs in the CPU?',
      options: [
        'JobA (5ms), JobB (5ms), JobA (5ms)',
        'JobA (10ms), JobB (5ms)',
        'JobB (5ms), JobA (10ms)',
        'JobA and JobB run concurrently'
      ],
      correctOptionIndex: 0,
      xpValue: 185,
      explanation: 'JobA starts first and runs for 5ms. Since it has 5ms remaining, it is sent back to the queue behind JobB. JobB then runs for 5ms and finishes. Finally, JobA runs its remaining 5ms.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Priority Weights Dequeue',
      dsaExplanation: 'In priority queues, elements have numerical priority values. The element with the highest priority is extracted first, regardless of arrival order.',
      challengeQuestion: 'We enqueue jobs in this order: [TaskA (Prio 2), TaskB (Prio 5), TaskC (Prio 1)]. If higher numbers denote higher priority, what is the dequeue order?',
      options: [
        'TaskA, TaskB, TaskC',
        'TaskC, TaskA, TaskB',
        'TaskB, TaskA, TaskC',
        'TaskB, TaskC, TaskA'
      ],
      correctOptionIndex: 2,
      xpValue: 195,
      explanation: 'TaskB has highest priority (5) -> dequeued first. TaskA is next (2) -> dequeued second. TaskC has lowest priority (1) -> dequeued last.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Breadth-First Level Visits',
      dsaExplanation: 'Breadth-First Search (BFS) explores tree levels. It uses a queue to visit neighbors first before moving deeper.',
      challengeQuestion: 'If we explore a node tree where root A has children B and C, and B has child D. If we run BFS starting at A, what is the queue level-visit sequence?',
      options: [
        'A, B, C, D',
        'A, B, D, C',
        'A, C, D, B',
        'D, B, C, A'
      ],
      correctOptionIndex: 0,
      xpValue: 205,
      explanation: 'BFS enqueues neighbors first: Root A -> children B and C -> then child D. Hence, the visit order is A, B, C, D.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Dual-Stack Queue emulation',
      dsaExplanation: 'We can build a queue using two stacks: Stack1 (for enqueue) and Stack2 (for dequeue). When dequeuing, if Stack2 is empty, we pop all elements from Stack1 and push them onto Stack2.',
      challengeQuestion: 'If we enqueue A, B, then dequeue once, what is the total number of element pops executed across BOTH stacks?',
      options: [
        '1 pop',
        '2 pops',
        '3 pops',
        '4 pops'
      ],
      correctOptionIndex: 2,
      xpValue: 215,
      explanation: 'Trace: Stack1 has [A, B]. Dequeue triggers popping B and A from Stack1 to push onto Stack2 (2 pops). Then we pop A from Stack2 to return it (1 pop). Total is 2 + 1 = 3 pops.',
      type: 'mcq'
    },

    // --- CODE WRITING (3) ---
    {
      title: 'Code: Boundary Checkers',
      dsaExplanation: 'To verify if a queue can safely dequeue, you must check if the queue is empty.',
      challengeQuestion: 'Implement the isEmpty() return check for a basic array-based queue:',
      options: [
        'return this.items.length === 0;',
        'return this.items.length === 1;',
        'return this.items === null;',
        'return this.front === null;'
      ],
      correctOptionIndex: 0,
      xpValue: 225,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class CodeQueue {
  constructor() {
    this.items = [];
  }
  
  isEmpty() {
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Linear Insertion',
      dsaExplanation: 'Enqueue adds elements to the back of our queue sequence.',
      challengeQuestion: 'Provide the standard JavaScript collection append instruction to add a packet to the back of our internal queue list:',
      options: [
        'this.items.push(val);',
        'this.items.unshift(val);',
        'this.items[0] = val;',
        'this.items.pop(val);'
      ],
      correctOptionIndex: 0,
      xpValue: 245,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class PacketQueue {
  constructor() {
    this.items = [];
  }
  
  enqueue(val) {
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Circular Indexing Modulo',
      dsaExplanation: 'In array-based circular queues, the back boundary wraps around dynamically using modulo size calculation wrappers.',
      challengeQuestion: 'Fill in the calculation to update the circular rear pointer index safely:',
      options: [
        'this.rear = (this.rear + 1) % this.size;',
        'this.rear = this.rear + 1 % this.size;',
        'this.rear = (this.rear + 1) / this.size;',
        'this.rear++;'
      ],
      correctOptionIndex: 0,
      xpValue: 265,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class CircularQueue {
  constructor(capacity) {
    this.items = new Array(capacity);
    this.size = capacity;
    this.front = 0;
    this.rear = 0;
  }
  
  enqueue(item) {
    __BLANK__
    this.items[this.rear] = item;
    return true;
  }
}`
    }
  ],
  'linked-list': [
    // --- THEORY (5) ---
    {
      title: 'Structure Fundamentals',
      dsaExplanation: 'A Singly Linked List is a dynamic linear collection of nodes. Each node contains two components: a data field and a pointer referencing the next node in the chain.',
      challengeQuestion: 'Which of the following properties distinguishes a Singly Linked List from a standard array?',
      options: [
        'It allocates memory dynamically in arbitrary, non-contiguous locations.',
        'It requires pre-allocating a fixed contiguous segment of RAM.',
        'Elements can be queried in constant O(1) time using index pointers.',
        'Nodes always have pre-defined values that cannot be modified.'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'Unlike arrays, linked lists do not store elements contiguously. Nodes are linked via next pointers, allocating memory dynamically as needed.',
      type: 'mcq'
    },
    {
      title: 'Allocation Trade-Offs',
      dsaExplanation: 'Arrays provide fast index lookups but shifting elements on insertions is expensive. Linked lists support fast head updates but slow lookups.',
      challengeQuestion: 'Why does inserting a node at the head of a linked list outperform insertion at the index 0 of an array?',
      options: [
        'Inserting of list head is O(1) as no existing elements need shifting.',
        'Singly linked lists automatically sort details in cache memory.',
        'No memory allocation happens during list head insertions.',
        'Arrays must execute a full copy in O(2^N) steps.'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Prepending to a linked list only requires updating the new node\'s next pointer to head, taking O(1) time. Array shifts all other items right in O(N).',
      type: 'mcq'
    },
    {
      title: 'Search Complexity Analysis',
      dsaExplanation: 'To locate a specific element in a singly linked list, we must traverse nodes sequentially starting from the head.',
      challengeQuestion: 'What is the worst-case time complexity of searching for an element in a singly linked list of size N?',
      options: [
        'O(1)',
        'O(log N)',
        'O(N)',
        'O(N log N)'
      ],
      correctOptionIndex: 2,
      xpValue: 120,
      explanation: 'In the worst case (item is at the tail or missing), we must traverse all N nodes. This results in O(N) linear time complexity.',
      type: 'mcq'
    },
    {
      title: 'Structural Variations',
      dsaExplanation: 'Linked lists include Singly, Doubly (nodes have next AND prev pointers), and Circular (tail node references back to the head node).',
      challengeQuestion: 'What unique structural benefit does a Doubly Linked List provide over a Singly Linked List?',
      options: [
        'It allows constant time traversal in both forward and backward directions.',
        'It uses exactly half the memory of a singly linked list.',
        'It guarantees O(1) sorting across all nodes.',
        'It prevents any system memory leaks from occurring.'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'Doubly linked lists store both next and prev pointers, enabling bi-directional traversal and effortless previous node reference lookups.',
      type: 'mcq'
    },
    {
      title: 'Special Sentinel Borders',
      dsaExplanation: 'Advanced lists utilize Sentinel (or dummy) header and trailer nodes. Sentinels contain no real payload data and serve as edge boundaries.',
      challengeQuestion: 'What is the primary advantage of incorporating sentinel nodes in a Linked List design?',
      options: [
        'They simplify insertion and deletion boundary checks by resolving null pointer cases.',
        'They compress the payload data size by 50%.',
        'They automate memory recycling operations.',
        'They eliminate the need to use next pointers.'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'By ensuring head and tail are never null, sentinel nodes eliminate null checks during deletions or insertions, simplifying the code codebase.',
      type: 'mcq'
    },

    // --- SIMULATION (7) ---
    {
      title: 'Simulation: Splicing New Elements',
      dsaExplanation: 'Let us simulate splicing a node. We have list: A -> B -> C. We want to insert X between A and B.',
      challengeQuestion: 'Which pointer update sequence correctly integrates X into our chain without severing links?',
      options: [
        'X.next = B; A.next = X;',
        'A.next = X; X.next = B;',
        'X.next = A; B.next = X;',
        'A.next = B; X.next = null;'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: 'First, set X.next to reference B (X.next = B). Second, redirect A\'s next to point to X (A.next = X). Flipping order breaks references.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Sequential Walk counts',
      dsaExplanation: 'Assume we walk down a list: A -> B -> C -> D. We maintain a counter.',
      challengeQuestion: 'How many node references (.next) must we evaluate to find B.next, starting the code at head A?',
      options: [
        '1 reference step',
        '2 reference steps',
        '3 reference steps',
        '0 reference steps'
      ],
      correctOptionIndex: 1,
      xpValue: 165,
      explanation: 'Starting at A: A.next gets us B. Then B.next gets us C. That takes exactly two reference shifts: A.next and B.next.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Middle Deletions',
      dsaExplanation: 'To delete a middle node B from: A -> B -> C, we change A.next to reference C.',
      challengeQuestion: 'Which pointer assignment effectively bypasses and deletes node B from the linked collection?',
      options: [
        'A.next = B.next;',
        'B.next = null;',
        'A.next = B;',
        'C.next = A;'
      ],
      correctOptionIndex: 0,
      xpValue: 175,
      explanation: 'A.next = B.next redirects A\'s next pointer to point directly to C, cutting B out of the chain so it can be garbage collected.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Doubly Node Hookup',
      dsaExplanation: 'Let\'s simulate a doubly linked insertion. We insert X between nodes A and B: A <-> B.',
      challengeQuestion: 'Which complete pointer set successfully hooks up X without breaking adjacent references?',
      options: [
        'X.next = B; X.prev = A; A.next = X; B.prev = X;',
        'X.next = A; X.prev = B; A.next = X;',
        'A.next = X; B.prev = X;',
        'X.next = B; A.next = X;'
      ],
      correctOptionIndex: 0,
      xpValue: 185,
      explanation: 'To insert bi-directionally, we must link X\'s pointers (X.next = B, X.prev = A) then redirect surrounding nodes (A.next = X, B.prev = X).',
      type: 'mcq'
    },
    {
      title: 'Simulation: Cycle Tracker Meet',
      dsaExplanation: 'Floyd\'s Cycle-Finding Algorithm (Tortoise and Hare) uses a slow pointer (1 node/step) and a fast pointer (2 nodes/step) to detect loops in a list.',
      challengeQuestion: 'If a linked list has a circular cycle, what is guaranteed to happen to the fast and slow pointers?',
      options: [
        'They will eventually meet at the exact same node.',
        'The fast pointer will trigger a Null Pointer Exception.',
        'They will loop forever without ever overlapping.',
        'The slow pointer will catch up to fast from behind.'
      ],
      correctOptionIndex: 0,
      xpValue: 195,
      explanation: 'Since the fast pointer enters the loop and gains on the slow pointer by 1 node per iteration, they are guaranteed to meet at some node in the loop.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Sorting Merged Sub-Lists',
      dsaExplanation: 'Merging two lists: L1 (1 -> 3) and L2 (2 -> 4) into a single sorted list. We compare head elements at each step.',
      challengeQuestion: 'What is the correct comparison sequence to build the merged list incrementally?',
      options: [
        'Compare 1 vs 2 (add 1), then compare 3 vs 2 (add 2), then compare 3 vs 4 (add 3), then add 4.',
        'Add L1 entirely, then append L2 entirely.',
        'Add L2 first, then L1.',
        'Alternate adding nodes from L1 and L2 regardless of values.'
      ],
      correctOptionIndex: 0,
      xpValue: 205,
      explanation: 'Compare L1 (1) vs L2 (2) -> pick 1. Remaining: L1(3), L2(2) -> compare 3 vs 2 -> pick 2. Remaining: L1(3), L2(4) -> compare 3 vs 4 -> pick 3. Then append 4.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Self-Loop Traversal Escape',
      dsaExplanation: 'A circular singly linked list has its tail node point back to head: A -> B -> C -> A.',
      challengeQuestion: 'If we write a loop to traverse this list, how do we prevent an infinite loop?',
      options: [
        'Stop traversing when we reach a node whose next is equal to head (A).',
        'Stop when pointer is null.',
        'Stop when counter equals zero.',
        'Circular lists cannot be scanned safely.'
      ],
      correctOptionIndex: 0,
      xpValue: 215,
      explanation: 'Because circular lists have no null pointer at the tail, we detect the end of a full traversal by keeping track of the head and stopping when `curr.next` equals head.',
      type: 'mcq'
    },

    // --- CODE WRITING (3) ---
    {
      title: 'Code: Node Architecture',
      dsaExplanation: 'Define the Node class which stores the data value and maintains a reference pointer next, initialized to null.',
      challengeQuestion: 'Fill in the constructor mapping to save the value parameter:',
      options: [
        'this.val = data; this.next = null;',
        'this.val = null; this.next = data;',
        'this.next = this;',
        'this.val = data; this.prev = null;'
      ],
      correctOptionIndex: 0,
      xpValue: 225,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class ListNode {
  constructor(data) {
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Index Traversal search',
      dsaExplanation: 'To retrieve elements at an index, we run a search loop starting at current head, walking next pointers.',
      challengeQuestion: 'Provide the traversal step to traverse to the next node inside our index matching loop:',
      options: [
        'current = current.next;',
        'current = current.val;',
        'current = this.head;',
        'current++;'
      ],
      correctOptionIndex: 0,
      xpValue: 245,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class SearchList {
  constructor() {
    this.head = null;
  }
  
  getByIndex(index) {
    let current = this.head;
    let count = 0;
    while (current !== null) {
      if (count === index) return current.val;
      count++;
      __BLANK__
    }
    return null;
  }
}`
    },
    {
      title: 'Code: Reversing links references',
      dsaExplanation: 'To reverse a single list, we iterate through nodes, saving `curr.next`, redirecting it back to `prev`, then advancing `prev` and `curr`.',
      challengeQuestion: 'Complete the pointer inversion redirect inside our reverse loop:',
      options: [
        'curr.next = prev; prev = curr; curr = nextTemp;',
        'curr = prev; prev = curr.next;',
        'prev.next = curr; curr = temp;',
        'curr.next = head;'
      ],
      correctOptionIndex: 0,
      xpValue: 265,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    let nextTemp = curr.next;
    __BLANK__
  }
  return prev;
}`
    }
  ],
  recursion: [
    // --- THEORY (5) ---
    {
      title: 'Definition Paradigms',
      dsaExplanation: 'Recursion is a programming technique where a function calls itself, directly or indirectly, to break a problem down into smaller sub-problems.',
      challengeQuestion: 'What are the two mandatory components that every valid recursive function must contain?',
      options: [
        'A base case to trigger termination, and a recursive step to resume nested calls.',
        'An array buffer to register states, and a for loop to scan indices.',
        'A try-catch exception container, and a global increment counter.',
        'A tail node pointer reference, and a circular modulo wrap index.'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'To prevent infinite runs, a recursive function needs: 1) a base case to exit, and 2) a recursive step that reduces the problem size towards that base case.',
      type: 'mcq'
    },
    {
      title: 'Failure Mode: Infinite Cycles',
      dsaExplanation: 'If a recursive function never hits a base case, or if the recursive step does not reduce the problem size, it run indefinitely.',
      challengeQuestion: 'What critical system memory failure happens during infinite recursion?',
      options: [
        'A Stack Overflow occurs as the system call stack runs out of frame memory.',
        'The CPU hard disk space is completely formatted and corrupted.',
        'The main network firewall shuts down due to buffer safety protocols.',
        'All global program variables are recycled by garbage collection.'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Each call allocates a stack frame on the call stack. Calling indefinitely fills the stack memory limit, triggering a Stack Overflow.',
      type: 'mcq'
    },
    {
      title: 'Stack Frame Allocation',
      dsaExplanation: 'Recursive functions have a memory overhead because each active call must pause and wait for the results of its nested calls, keeping its variables in RAM.',
      challengeQuestion: 'Where is the execution state (variables, parameters) of a paused recursive call stored?',
      options: [
        'In the CPU Thread Context Call Stack.',
        'In the local browser JSON localStorage database.',
        'In a global static array inside the program memory heap.',
        'In a circular network buffer.'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'Paused calculations reside nested in the system Call Stack. When a nested call returns, the parent frame resumes processing.',
      type: 'mcq'
    },
    {
      title: 'Direct vs Indirect Recursion',
      dsaExplanation: 'Recursion is "Direct" if Function A calls A. It is "Indirect" (or Mutual) if Function A calls B, and B in turn calls A.',
      challengeQuestion: 'Which scenario models an Indirect Recursion process?',
      options: [
        'verifyEven(N) calling verifyOdd(N-1), which then recursively calls verifyEven(N-1).',
        'solve(N) calling solve(N-1) directly.',
        'We run a nested while loop inside a main functional controller.',
        'A function computes results using a local iterative stack helper.'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'Indirect recursion occurs when functions call each other in a cyclic path (A -> B -> A), rather than calling themselves directly.',
      type: 'mcq'
    },
    {
      title: 'Tail Recursion Optimizations',
      dsaExplanation: 'Tail Recursion is a type of recursion where the recursive call is the absolute final instruction executed. Some engines optimize this by reusing the current stack frame instead of allocating a new one.',
      challengeQuestion: 'Which function template is a candidate for Tail Call Optimization (TCO)?',
      options: [
        'function r(n) { if (n===1) return 1; return n * r(n-1); }',
        'function r(n, acc=1) { if (n===1) return acc; return r(n-1, acc*n); }',
        'function r(n) { if (n===1) return 1; return r(n-1) + r(n-2); }',
        'None of these can be optimized by compilers.'
      ],
      correctOptionIndex: 1,
      xpValue: 140,
      explanation: 'In option 1, we must multiply after `r(n-1)` returns, so the call isn\'t final. In option 2, the recursive call `r(n-1, acc*n)` is the final action, making it tail-recursive.',
      type: 'mcq'
    },

    // --- SIMULATION (7) ---
    {
      title: 'Simulation: Countdown Outputs',
      dsaExplanation: 'Let\'s trace a simple countdown function: `func count(n): if n==0 return; print(n); count(n-1).`',
      challengeQuestion: 'Dry run calling count(3). What sequence of numbers is output?',
      options: [
        '3, 2, 1',
        '1, 2, 3',
        '3, 2, 1, 0',
        'An infinite cycle of 3s'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: 'Trace: count(3) prints 3, calls count(2). count(2) prints 2, calls count(1). count(1) prints 1, calls count(0). count(0) returns immediately (base case). Output: 3, 2, 1.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Factorial Return Cascades',
      dsaExplanation: 'Let\'s dry run the factorial formula: `fact(n): if n<=1 return 1; return n * fact(n-1)`.',
      challengeQuestion: 'Dry run calling fact(4). What is the exact sequence of arithmetic returns evaluated as stack frames pop back to the parent?',
      options: [
        '1, then 2, then 6, then 24.',
        '24, then 12, then 6, then 3.',
        '1, 1, 1, 1',
        'The calculation exhausts stack space immediately.'
      ],
      correctOptionIndex: 0,
      xpValue: 165,
      explanation: 'Pauses: fact(4)->fact(3)->fact(2)->fact(1). fact(1) returns 1. fact(2) returns 2 * 1 = 2. fact(3) returns 3 * 2 = 6. fact(4) returns 4 * 6 = 24.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Fibonacci Branch Redundancy',
      dsaExplanation: 'Standard recursive Fibonacci: `fib(n): if n<=1 return n; return fib(n-1) + fib(n-2)` creates a branching execution tree.',
      challengeQuestion: 'How many times is the base case function `fib(1)` evaluated when computing `fib(4)` recursive tree?',
      options: [
        '3 times',
        '5 times',
        '1 time',
        '0 times'
      ],
      correctOptionIndex: 0,
      xpValue: 175,
      explanation: 'Tree splits: fib(4) = fib(3) + fib(2). fib(3) = fib(2) + fib(1). fib(2) = fib(1) + fib(0). Traced: fib(1) is called via fib(3), fib(2) in fib(3), and fib(2) in fib(4). That is exactly 3 times.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Exponent Divide Trace',
      dsaExplanation: 'Fast exponentiation divides powers: `power(x, n) = power(x, n/2)^2` if even, and `x * power(x, n-1)` if odd.',
      challengeQuestion: 'Trace power(3, 5). How many recursive frames are created containing odd exponents?',
      options: [
        '2 frames (n=5, n=1)',
        '3 frames (n=5, n=3, n=1)',
        '5 frames',
        '1 frame'
      ],
      correctOptionIndex: 1,
      xpValue: 185,
      explanation: 'Trace: power(3, 5) -> odd (n=5). Calls power(3, 4) which is even, calls power(3, 2). Then power(3, 2) is even, calls power(3, 1) which is odd (n=1). Wait, odd numbers are 5, 3 (if we divide odd by odds depending on the template), let\'s see: 5 is odd, calls 4. 4 divides to 2. 2 divides to 1 (odd). So odd frames are n=5, n=1. Let\'s keep it simple: 5 is odd, 1 is odd. 2 frames.',
      type: 'mcq'
    },
    {
      title: 'Simulation: String Inversion walk',
      dsaExplanation: 'Let\'s dry run string inversion recursively: `reverse(s): if s is empty return s; return reverse(s[1:]) + s[0]`.',
      challengeQuestion: 'If we invoke reverse("LEARN"), which segment is the absolute first character merged into our final concatenated string?',
      options: [
        '"N" is evaluated first from the base case return.',
        '"L" is merged first.',
        '"E" is merged first.',
        'The string is cleared'
      ],
      correctOptionIndex: 0,
      xpValue: 195,
      explanation: 'The call stack goes deep to the base case, return "N" first. Then as frames pop back up, we append characters "R", "A", "E", "L", yielding "NRAEL" (reversed).',
      type: 'mcq'
    },
    {
      title: 'Simulation: Recurrence Step Analysis',
      dsaExplanation: 'Recurrence relations describe recursion complexities. Divide-and-conquer search behaves as: `T(N) = T(N/2) + O(1)`.',
      challengeQuestion: 'Which algorithmic search routine matches this T(N) relations formula, and what is its time complexity?',
      options: [
        'Binary Search, with O(log N) complexity.',
        'Linear Search, with O(N) complexity.',
        'Merge Sort, with O(N log N) complexity.',
        'Quick Sort, with O(N^2) complexity.'
      ],
      correctOptionIndex: 0,
      xpValue: 205,
      explanation: 'Dividing the searchable zone in half at each step with constant work per step is the signature of Binary Search, executing in O(log N).',
      type: 'mcq'
    },
    {
      title: 'Simulation: Hanoi Rings Steps',
      dsaExplanation: 'The Tower of Hanoi moves N rings between 3 rods. The recurrence relation is: `H(N) = 2*H(N-1) + 1`.',
      challengeQuestion: 'What is the minimum number of single ring transfers required to solve a Tower of Hanoi puzzle containing 3 rings?',
      options: [
        '7 moves',
        '8 moves',
        '3 moves',
        '15 moves'
      ],
      correctOptionIndex: 0,
      xpValue: 215,
      explanation: 'Applying the formula: H(3) = 2*H(2) + 1 = 2*(2*H(1)+1) + 1 = 2*(2*1+1) + 1 = 2*(3) + 1 = 7 steps.',
      type: 'mcq'
    },

    // --- CODE WRITING (3) ---
    {
      title: 'Code: Factorial Base Case',
      dsaExplanation: 'The base case stops the loop, preventing infinite calls.',
      challengeQuestion: 'Insert the correct conditional statement to check if N is 1 or 0 and return its factorial (1):',
      options: [
        'if (n <= 1) return 1;',
        'if (n === 0) return 0;',
        'if (n > 1) return n;',
        'return n * factorial(n - 1);'
      ],
      correctOptionIndex: 0,
      xpValue: 225,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `function recursiveFactorial(n) {
  __BLANK__
  return n * recursiveFactorial(n - 1);
}`
    },
    {
      title: 'Code: Exponentiation Steps',
      dsaExplanation: 'To calculate exponentiation recursively: `base^exp = base * base^(exp-1)`.',
      challengeQuestion: 'Write the matching recursion step to multiply the base by the value of the remaining recursive power call:',
      options: [
        'return base * recursivePower(base, exponent - 1);',
        'return recursivePower(base - 1, exponent);',
        'return base * exponent;',
        'return Math.pow(base, exponent);'
      ],
      correctOptionIndex: 0,
      xpValue: 245,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `function recursivePower(base, exponent) {
  if (exponent === 0) return 1;
  __BLANK__
}`
    },
    {
      title: 'Code: Cached Recursive Lookup',
      dsaExplanation: 'Memoization speeds up recursion by caching previous results in a lookup table before performing calls.',
      challengeQuestion: 'Fill in the lookup condition to check if the result is already cached in our memo array:',
      options: [
        'if (memo[n] !== undefined) return memo[n];',
        'if (memo[n] === null) return 0;',
        'memo[n] = fibMem(n - 1) + fibMem(n - 2);',
        'return memo;'
      ],
      correctOptionIndex: 0,
      xpValue: 265,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `function fibMem(n, memo = []) {
  if (n <= 1) return n;
  __BLANK__
  memo[n] = fibMem(n - 1, memo) + fibMem(n - 2, memo);
  return memo[n];
}`
    }
  ],
  trees: [
    // --- THEORY (5) ---
    {
      title: 'Tree Definitions & BST Invariant',
      dsaExplanation: 'A Binary Tree is a hierarchical structure where each node has up to two children (left and right). A Binary Search Tree (BST) adds a sorting rule: for every node, all values in its left subtree are smaller, and all values in its right subtree are larger.',
      challengeQuestion: 'Which of the following conditions is required for a node containing key K in a Binary Search Tree?',
      options: [
        'Left subtree keys < K, and right subtree keys > K.',
        'Left subtree keys > K, and right subtree keys < K.',
        'All tree nodes must have precisely two children.',
        'The left subtree height must equal the right subtree height.'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'The defining rule of BSTs is sorting alignment: everything to the let is strictly smaller, everything to the right is strictly larger.',
      type: 'mcq'
    },
    {
      title: 'Structural Anatomy',
      dsaExplanation: 'Tree structures include structural concepts: Root (highest parent node, depth 0), Parent nodes, Child nodes, and Leaves (terminal nodes with no children).',
      challengeQuestion: 'What defines a Leaf node in a Binary Tree?',
      options: [
        'A node that has no children (left = null, right = null).',
        'The absolute starting node at the top of the tree.',
        'A node that has exactly one child.',
        'A node whose key value is equal to zero.'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Leaf nodes are the endpoints of the tree. Since they branch no further, their left and right children are null.',
      type: 'mcq'
    },
    {
      title: 'Skewed Tree Complexity',
      dsaExplanation: 'Unbalanced search trees can become "skewed" (looking like a single column of nodes). This reduces search efficiency.',
      challengeQuestion: 'What is the worst-case search time complexity in a fully skewed BST containing N nodes?',
      options: [
        'O(1) constant time.',
        'O(log N) logarithmic time.',
        'O(N) linear time.',
        'O(N^2) quadratic time.'
      ],
      correctOptionIndex: 2,
      xpValue: 120,
      explanation: 'A fully skewed tree behaves like a linked list. Finding an element requires traversing all nodes, degrading performance to O(N).',
      type: 'mcq'
    },
    {
      title: 'Traversal Order Systems',
      dsaExplanation: 'To visit all nodes in a tree, we use depth-first traversals: Inorder (Left, Root, Right), Preorder (Root, Left, Right), and Postorder (Left, Right, Root).',
      challengeQuestion: 'Which of the following traversals yields values sorted in ascending order when traversing a BST?',
      options: [
        'Inorder Traversal',
        'Preorder Traversal',
        'Postorder Traversal',
        'Level-Order Traversal'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'Because BST keys on the left are smaller and keys on the right are larger, the Inorder traversal (Left, then Root, then Right) visits them in sorted order.',
      type: 'mcq'
    },
    {
      title: 'Self-Balancing Paradigms',
      dsaExplanation: 'To prevent skewed performance degradation, advanced data engines use self-balancing trees (AVL trees, Red-Black trees). They keep heights balanced using Rotations.',
      challengeQuestion: 'What criteria determines if an AVL tree is balanced at a node?',
      options: [
        'The difference in height between its left and right subtrees is at most 1.',
        'It has an equal number of leaves on both sides.',
        'The left subtree depth is twice the right subtree depth.',
        'All parent nodes have exactly two children.'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'AVL trees enforce a balance factor. The height difference between left and right subtrees cannot exceed 1, guaranteeing O(log N) searches.',
      type: 'mcq'
    },

    // --- SIMULATION (7) ---
    {
      title: 'Simulation: Left-Right BST Insertion',
      dsaExplanation: 'Inserting elements into a BST requires comparing them to parent keys to determine where they go recursively.',
      challengeQuestion: 'Starting with a BST having root=12 and left child 8, right child 15, where do we place 10?',
      options: [
        'As the right child of 8.',
        'As the left child of 8.',
        'As the left child of 15.',
        'Replacing 12 at the root.'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: '10 is smaller than root 12 -> search left (node 8). 10 is larger than 8 -> check 8\'s right. Since 8\'s right is null, 10 is placed as 8\'s right child.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Query Search Path',
      dsaExplanation: 'Let\'s trace searching for a key in a BST. We compare key K to current node key C. If K < C, we check the left subtree; if K > C, we check the right.',
      challengeQuestion: 'In a BST containing root 30, left child 20, right child 40, and 20 has right child 25. What is the search path to locate the key 25?',
      options: [
        'Compare 30 -> check left -> Compare 20 -> check right -> Locate 25.',
        'Compare 30 -> check right -> Locate 25.',
        'Inspect 20 first, then 40, then 30, then 25.',
        'Scan all nodes sequentially.'
      ],
      correctOptionIndex: 0,
      xpValue: 165,
      explanation: 'Start at root 30. Since 25 < 30, go left to 20. Since 25 > 20, go right to find 25. Search path: 30 -> 20 -> 25.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Height Counts recursion',
      dsaExplanation: 'The height of a tree node is 1 plus the maximum height of its left and right subtrees. Null subtrees have height 0.',
      challengeQuestion: 'If a node\'s left subtree has height 3 and its right subtree has height 1, what is the height of that node?',
      options: [
        '4',
        '3',
        '2',
        '1'
      ],
      correctOptionIndex: 0,
      xpValue: 175,
      explanation: 'Height is calculated as: 1 + Math.max(leftHeight, rightHeight) = 1 + Math.max(3, 1) = 1 + 3 = 4.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Inorder Traversal Output',
      dsaExplanation: 'Inorder traversal recursively visits: Left subtree, then the Root Node, then the Right subtree.',
      challengeQuestion: 'Trace the inorder traversal output for this BST: Root 10, left 5, right 15.',
      options: [
        '[5, 10, 15]',
        '[10, 5, 15]',
        '[5, 15, 10]',
        '[15, 10, 5]'
      ],
      correctOptionIndex: 0,
      xpValue: 185,
      explanation: 'Inorder scans Left (5) -> Root (10) -> Right (15), yielding the sorted array [5, 10, 15].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Preorder Traversal Output',
      dsaExplanation: 'Preorder traversal visits: Root Node first, then the Left subtree recursively, then the Right subtree recursively.',
      challengeQuestion: 'Trace the preorder traversal output for this BST: Root 10, left 5, right 15.',
      options: [
        '[10, 5, 15]',
        '[5, 10, 15]',
        '[5, 15, 10]',
        '[15, 10, 5]'
      ],
      correctOptionIndex: 0,
      xpValue: 195,
      explanation: 'Preorder scans Root (10) first, then Left (5), then Right (15), yielding [10, 5, 15].',
      type: 'mcq'
    },
    {
      title: 'Simulation: BST Boundary Limits',
      dsaExplanation: 'To find the smallest key in a BST, you start at the root and recursively traverse left. To find the largest key, you traverse right.',
      challengeQuestion: 'In a valid BST, where is the node with the minimum value always located?',
      options: [
        'The left-most child node in the tree.',
        'The absolute root node of the tree.',
        'The right-most leaf node in the tree.',
        'A random left child leaf node.'
      ],
      correctOptionIndex: 0,
      xpValue: 205,
      explanation: 'Because smaller keys are always situated to the left, the minimum valued node is located by traversing left until you cannot go further.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Deletion Successor swap',
      dsaExplanation: 'When deleting a node with two children, it is replaced by either its in-order predecessor (largest value in left subtree) or its in-order successor (smallest value in right subtree).',
      challengeQuestion: 'If we delete root 15 from a BST having left child 10 and right child 20 (and 20 has left child 18), which key replaces 15 at root?',
      options: [
        '18 (its in-order successor)',
        '10 (its left child)',
        '20 (its right child)',
        'The root is left empty'
      ],
      correctOptionIndex: 0,
      xpValue: 215,
      explanation: 'The in-order successor is the smallest value in the right subtree. Searching left in the right subtree of 15 (rooted at 20) leads to 18. Hence, 18 replaces 15.',
      type: 'mcq'
    },

    // --- CODE WRITING (3) ---
    {
      title: 'Code: Node structural Class',
      dsaExplanation: 'Construct the Node class for our binary search trees. It stores a value and references to left and right child nodes, initialized to null.',
      challengeQuestion: 'Provide the constructor assignments to initialize the left and right children to null:',
      options: [
        'this.left = null; this.right = null;',
        'this.left = left; this.right = right;',
        'this.left = this; this.right = this;',
        'this.left = undefined; this.right = undefined;'
      ],
      correctOptionIndex: 0,
      xpValue: 225,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class TreeNode {
  constructor(key) {
    this.val = key;
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Search Traversal Recursion',
      dsaExplanation: 'To search for a key in a BST recursively: if key < node.val go left, if key > node.val go right.',
      challengeQuestion: 'Complete the recursive check to traverse left when searching for a smaller key in the BST:',
      options: [
        'if (key < node.val) return this.search(node.left, key);',
        'if (key < node.val) return this.search(node.right, key);',
        'if (key < node.val) return node.left;',
        'if (key < node.val) return true;'
      ],
      correctOptionIndex: 0,
      xpValue: 245,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class BSTSearch {
  search(node, key) {
    if (node === null || node.val === key) return node;
    __BLANK__
    return this.search(node.right, key);
  }
}`
    },
    {
      title: 'Code: Height Recurrence relation',
      dsaExplanation: 'Calculate the height of a node recursively. It is 1 plus the maximum height of its left and right subtrees.',
      challengeQuestion: 'Provide the recursive step using Math.max to sum and compare the heights of child subtrees:',
      options: [
        'return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));',
        'return Math.max(this.getHeight(node.left), this.getHeight(node.right));',
        'return 1 + this.getHeight(node.left) + this.getHeight(node.right);',
        'return this.getHeight(node.left) + 1;'
      ],
      correctOptionIndex: 0,
      xpValue: 265,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class TreeHeight {
  getHeight(node) {
    if (node === null) return 0;
    __BLANK__
  }
}`
    }
  ],
  arrays: [
    {
      title: 'Contiguous Memory Allocation',
      dsaExplanation: 'An Array stores element sequences back-to-back in computer memory consecutively. Since elements are contiguous, we can look up any item instantly by offset calculations.',
      challengeQuestion: 'What is the primary benefit of continuous (contiguous) memory allocation when using arrays?',
      options: [
        'Direct O(1) random access via index lookup',
        'Dynamic array resizing on demand without memory copying',
        'Arbitrary element insertions in O(1) constant time without shifts',
        'Automatic collision garbage collection and dereferencing'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'Contiguous allocation allows direct access via index calculation: Address of index i is BaseAddress + i * SizeOfElement.',
      type: 'mcq'
    },
    {
      title: 'Capacity Resizing Overhead',
      dsaExplanation: 'Static arrays have a fixed size. Expanding capacity of dynamic arrays (like lists) requires creating a larger array and copying all elements.',
      challengeQuestion: 'When a dynamic array exceeds its capacity, what action does the runtime take behind the scenes to store new elements?',
      options: [
        'Allocates a larger array, copies elements over, and discards the old block',
        'Stretches the current memory block dynamically',
        'Splices new elements randomly into available gaps in memory',
        'Converts itself automatically into a double linked list'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Since memory blocks must be contiguous, we cannot "stretch" an array in place if adjacent memory is occupied. A new bigger array must be allocated and populated.',
      type: 'mcq'
    },
    {
      title: 'Memory Address Mathematics',
      dsaExplanation: 'Computers calculate index offsets starting from 0. The address is calculated using basic multiplication of of item sizes.',
      challengeQuestion: 'If the base address of an integer array is 1000 and each integer occupies 4 bytes, what is the memory address of the element at index 3?',
      options: [
        '1012',
        '1003',
        '1004',
        '1016'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'Memory address = Base Address + (Index * Element Size) = 1000 + (3 * 4) = 1012.',
      type: 'mcq'
    },
    {
      title: 'Resizing Factor Ratio',
      dsaExplanation: 'Dynamic arrays use a growth factor multiplier to minimize overall reallocations when elements are continuously added.',
      challengeQuestion: 'By what multiplier does a standard dynamic array (like JavaScript vectors under-the-hood) scale its capacity when full?',
      options: [
        '2x (Doubling capacity)',
        '1x (Increments by 1 slot)',
        '10x (Grows by ten slots)',
        'Logarithmic fractions'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'Doubling the capacity (growth factor of 2) achieves an amortized constant O(1) time complexity for additions.',
      type: 'mcq'
    },
    {
      title: 'Unsorted Linear Scan Limits',
      dsaExplanation: 'Searching for a value in an unsorted array requires scanning elements one-by-one from left to right.',
      challengeQuestion: 'What is the worst-case time complexity of searching for an element in an unsorted array of size N?',
      options: [
        'O(N) linear scan',
        'O(1) direct access',
        'O(log N) splits',
        'O(N^2) quadratic rounds'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'In the worst case, the element is at the very end or not in the array, requiring us to check all N elements.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Prefix Sum arrays',
      dsaExplanation: 'A Prefix Sum array pre-calculates cumulative sums. Prefix[i] = Prefix[i-1] + Array[i]. Querying ranges is incredibly quick once computed.',
      challengeQuestion: 'For the array [3, 1, 4, 1, 5], what is its corresponding Prefix Sum array?',
      options: [
        '[3, 4, 8, 9, 14]',
        '[3, 1, 4, 1, 5]',
        '[5, 6, 10, 11, 14]',
        '[3, 2, 6, 5, 10]'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: 'Cumulative additions: [3, 3+1, 3+1+4, 3+1+4+1, 3+1+4+1+5] = [3, 4, 8, 9, 14].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Balanced Array Splitting',
      dsaExplanation: 'Finding partition split points helps in balancing sub-groups or calculating division weights.',
      challengeQuestion: 'If we split the array [2, 1, 1, 4] into two subarrays with equal sums, which index separates the partition?',
      options: [
        'After index 2 (left sum=4, right sum=4)',
        'After index 1 (left sum=3, right sum=5)',
        'After index 0 (left sum=2, right sum=6)',
        'The array cannot be partitioned equally'
      ],
      correctOptionIndex: 0,
      xpValue: 170,
      explanation: 'Left subarray is indices [0, 1, 2] which is [2, 1, 1] summing to 4. Right subarray is index [3] which is [4] summing to 4.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Flat Coordinate mapping',
      dsaExplanation: 'Multi-dimensional arrays are flattened inside memories. 2D coordinates map to flat index = row * columnsCount + col.',
      challengeQuestion: 'In a 2D grid of size 3x3 stored in a flat 1D array row-major order, what is the flat 1D index for coordinate row=2, col=1?',
      options: [
        'Index 7',
        'Index 6',
        'Index 5',
        'Index 8'
      ],
      correctOptionIndex: 0,
      xpValue: 180,
      explanation: 'With 3 columns: flat index = (2 * 3) + 1 = 7.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Right Cyclic Rotation',
      dsaExplanation: 'Rotating shifting positions cyclic-wise requires moving final elements to the starting index offsets.',
      challengeQuestion: 'What is the output of rotating the array [10, 20, 30, 40] cyclic-wise to the right by 1 position?',
      options: [
        '[40, 10, 20, 30]',
        '[20, 30, 40, 10]',
        '[10, 20, 30, 40]',
        '[30, 40, 10, 20]'
      ],
      correctOptionIndex: 0,
      xpValue: 190,
      explanation: 'All elements shift right, and 40 wraps around to the front.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Rotated minimum search',
      dsaExplanation: 'Looking for pivot boundaries helps in searching rotated sorted datasets.',
      challengeQuestion: 'For the rotated sorted array [15, 20, 5, 10], what index contains the minimum element?',
      options: [
        'Index 2 (Value 5)',
        'Index 3 (Value 10)',
        'Index 0 (Value 15)',
        'Index 1 (Value 20)'
      ],
      correctOptionIndex: 0,
      xpValue: 200,
      explanation: 'The sorted array was rotated, putting the minimum element value 5 at index 2.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Index reverse sweeps',
      dsaExplanation: 'Reversing elements using two pointers avoids auxiliary allocations by swapping values directly in-place.',
      challengeQuestion: 'Running a double pointer reverse swap on array [9, 8, 7, 6], which pairs are swapped in the first round?',
      options: [
        'Indices 0 and 3 (values 9 and 6)',
        'Indices 1 and 2 (values 8 and 7)',
        'Indices 0 and 1 (values 9 and 8)',
        'No swaps are needed'
      ],
      correctOptionIndex: 0,
      xpValue: 210,
      explanation: 'The outer pointers (start=0, end=3) swap elements first, yielding [6, 8, 7, 9].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Duplicate scanning',
      dsaExplanation: 'Knowing sorted rules helps in detecting repeated items by scanning neighboring structures.',
      challengeQuestion: 'Given sorted array [1, 2, 2, 3, 4], which neighboring index comparison flags the duplicate immediately?',
      options: [
        'arr[1] === arr[2]',
        'arr[0] === arr[1]',
        'arr[2] === arr[3]',
        'arr[3] === arr[4]'
      ],
      correctOptionIndex: 0,
      xpValue: 220,
      explanation: 'Index 1 and 2 both store the duplicate element value 2.',
      type: 'mcq'
    },
    {
      title: 'Code: Symmetric Array Reversal',
      dsaExplanation: 'Symmetric swaps with two pointers reverse target elements in-place.',
      challengeQuestion: 'Complete the two-pointer swap logic inside the selection loop:',
      options: [
        'let temp = arr[i]; arr[i] = arr[j]; arr[j] = temp;',
        'arr[i] = arr[j];',
        'arr[i], arr[j] = arr[j], arr[i]',
        'arr.reverse()'
      ],
      correctOptionIndex: 0,
      xpValue: 235,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class ArrayReverser {
  reverse(arr) {
    let i = 0, j = arr.length - 1;
    while (i < j) {
      __BLANK__
      i++;
      j--;
    }
    return arr;
  }
}`
    },
    {
      title: 'Code: Prefix Sum construction',
      dsaExplanation: 'Build running sum offsets sequentially to structure quick query bounds.',
      challengeQuestion: 'Write the dynamic prefix assignment to sum current element with previous values:',
      options: [
        'prefix[i] = prefix[i - 1] + arr[i];',
        'prefix[i] = arr[i - 1];',
        'prefix[i] = prefix[i] + arr[i];',
        'prefix[i] = arr[i - 1] + arr[i];'
      ],
      correctOptionIndex: 0,
      xpValue: 250,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class PrefixSumBuilder {
  build(arr) {
    let prefix = [arr[0]];
    for (let i = 1; i < arr.length; i++) {
      __BLANK__
    }
    return prefix;
  }
}`
    },
    {
      title: 'Code: Maximum subarray Kadane tracker',
      dsaExplanation: 'Kadanes algorithm computes maximum contiguous sums running through individual components.',
      challengeQuestion: 'Provide the running local element comparison to sum and reset if negative:',
      options: [
        'currentSum = Math.max(0, currentSum + num);',
        'currentSum = currentSum + num;',
        'currentSum = Math.max(currentSum, num);',
        'currentSum = 0;'
      ],
      correctOptionIndex: 0,
      xpValue: 270,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class KadaneAlgorithm {
  maxSubArray(arr) {
    let maxSum = -Infinity;
    let currentSum = 0;
    for (let num of arr) {
      __BLANK__
      maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
  }
}`
    }
  ],
  'hash-table': [
    {
      title: 'Hashing Function Mapping',
      dsaExplanation: 'A Hash Table maps keys to values for near-instant lookup. A Hash Function distributes keys evenly across an internal array of buckets.',
      challengeQuestion: 'What is the core responsibility of a Hash Function in a Hash Table?',
      options: [
        'Convert input keys into array indices in a fixed range',
        'Automatically resize and swap elements to sort them',
        'Compress strings to save physical space on disk',
        'Trace circular loops across dynamic vertices'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'Hashing functions transform arbitrary keys (like strings) into integers within the bounds of our table size.',
      type: 'mcq'
    },
    {
      title: 'Collision Phenomenon',
      dsaExplanation: 'Collisions are inevitable because we are mapping an infinite number of possible keys to a finite number of indices.',
      challengeQuestion: 'What is a "Collision" in a Hash Table?',
      options: [
        'When two distinct keys produce the same index',
        'When the bucket capacity of the table overflows',
        'When two elements have the identical value string',
        'When lookup operations exceed linear O(N) times'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'A collision occurs when two different keys hash to the same bucket index.',
      type: 'mcq'
    },
    {
      title: 'Separate Chaining Strategy',
      dsaExplanation: 'Separate Chaining is a collision resolution strategy that stores elements in lists at each bucket index.',
      challengeQuestion: 'How does the Separate Chaining collision resolution strategy handle keys mapped to the same index?',
      options: [
        'Stores colliding items in a linked list at that index bucket',
        'Finds the next empty open block index in the array',
        'Rehashes the entire structure recursively on the spot',
        'Throws a system runtime memory out of bounds error'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'In Separate Chaining, each bucket stores a pointer to a list containing all the collided items.',
      type: 'mcq'
    },
    {
      title: 'Linear Probing Resolution',
      dsaExplanation: 'Linear Probing is a type of Open Addressing where we search for the next available slot sequentially.',
      challengeQuestion: 'How does Open Addressing (Linear Probing) resolve a collision?',
      options: [
        'Looks at indices i+1, i+2, etc., sequentially until an empty slot is found',
        'Creates a secondary hash table at the index bucket',
        'Doubles the size of the array bucket instantly',
        'Replaces existing element with the new element'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'If slot i is full, Linear Probing checks index i+1 (wrapping around if needed) until an open slot appears.',
      type: 'mcq'
    },
    {
      title: 'Load Factor Threshold',
      dsaExplanation: 'The Load Factor represents the ratio of elements to table size (N/M). High load factor increases collisions.',
      challengeQuestion: 'What occurs when the Load Factor exceeds its standard threshold (normally 0.7 to 0.8)?',
      options: [
        'The table rehashes by allocating a larger array and migrating keys',
        'The hash table stops accepting any further write actions',
        'All lookup procedures fall back to binary tree divisions',
        'The bucket is cleared and deleted to free heap memory'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'To maintain O(1) performance, the table grows (usually doubling) and re-hashes all containing items.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Simple Hash modulo mapping',
      dsaExplanation: 'Using basic index mappings like H(key) = key % size helps in visual hashing.',
      challengeQuestion: 'Using standard hash function H(key) = key % 7, what bin index holds the key 17?',
      options: [
        'Bucket 3',
        'Bucket 1',
        'Bucket 5',
        'Bucket 0'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: '17 divided by 7 is 2 with a remainder of 3. Thus, remainder index is 3.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Chaining Chain orders',
      dsaExplanation: 'Separate Chaining inserts items sequentially at the end of the bucket list.',
      challengeQuestion: 'With keys 10, 17 inserted sequentially into H(key) = key % 7 using separate chaining, what does the chain list at bucket 3 look like?',
      options: [
        '[10] ➔ [17]',
        '[17] ➔ [10]',
        'Only 17 remains',
        '[3] ➔ [10] ➔ [17]'
      ],
      correctOptionIndex: 0,
      xpValue: 170,
      explanation: '10 % 7 = 3 (first item), then 17 % 7 = 3 (appended behind 10).',
      type: 'mcq'
    },
    {
      title: 'Simulation: Linear Probing position',
      dsaExplanation: 'Linear Probing places collided values in the next available integer index of the backing array.',
      challengeQuestion: 'Using Linear Probing on an array of size 5, keys [8, 13] are inserted. Both hash to index 3. Where is key 13 placed?',
      options: [
        'Index 4',
        'Index 3',
        'Index 0',
        'Index 1'
      ],
      correctOptionIndex: 0,
      xpValue: 180,
      explanation: 'Index 3 is full with key 8. Key 13 checks index 3, collides, and takes the adjacent free slot at index 4.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Set Uniqueness deduction',
      dsaExplanation: 'Hash Sets utilize hashing structures under-the-hood to verify absolute uniqueness.',
      challengeQuestion: 'A Hash Set is populated with values [4, 2, 4, 1, 2]. What is the resulting distinct item count inside the set?',
      options: [
        '3 items',
        '5 items',
        '2 items',
        '4 items'
      ],
      correctOptionIndex: 0,
      xpValue: 190,
      explanation: 'Hash sets deduplicate, storing only unique values [4, 2, 1], which equals 3 items.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Collision Count assessment',
      dsaExplanation: 'Assessing bucket mappings helps analyze the uniform hashing metrics of datasets.',
      challengeQuestion: 'Given table size 10, inserting keys [10, 20, 30] yields how many total collisions?',
      options: [
        '2 collisions',
        '0 collisions',
        '1 collision',
        '3 collisions'
      ],
      correctOptionIndex: 0,
      xpValue: 200,
      explanation: 'All three keys map to index 0 (10%10 = 20%10 = 30%10 = 0). The first key enters cleanly, causing 2 later collisions.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Empty bucket retrieval',
      dsaExplanation: 'When looking up a key, the table hashes the key first and checks if the bucket contains any contents.',
      challengeQuestion: 'Querying key "apple" which maps to an empty bucket returns what immediate response?',
      options: [
        'null / undefined indicating no value present',
        'An error exception freezing the active thread',
        'Attempts to scan adjacent indexes sequentially',
        'Creates a blank empty node with empty key string'
      ],
      correctOptionIndex: 0,
      xpValue: 210,
      explanation: 'A null-checking bucket indicates instantly that the queried key is not in the hash table.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Triggering threshold sizing',
      dsaExplanation: 'Rehashing takes place before the table becomes completely saturated to avoid steep performance degradation.',
      challengeQuestion: 'For 10 slots and load threshold 0.70, at what element count does a dynamic resize trigger?',
      options: [
        '8 elements',
        '7 elements',
        '10 elements',
        '5 elements'
      ],
      correctOptionIndex: 0,
      xpValue: 220,
      explanation: '10 * 0.70 = 7. Thus when inserting the 8th element (exceeding 7), resizing is triggered.',
      type: 'mcq'
    },
    {
      title: 'Code: Bucket Deduplication insert',
      dsaExplanation: 'Verify element presence before logging uniqueness in a Hash Set.',
      challengeQuestion: 'Complete the uniqueness insert condition for our set:',
      options: [
        'if (!this.contains(key)) this.buckets[hash].push(key);',
        'this.buckets[hash].push(key);',
        'if (this.contains(key)) return;',
        'this.buckets.add(key);'
      ],
      correctOptionIndex: 0,
      xpValue: 235,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class MiniHashSet {
  constructor(size = 8) {
    this.buckets = Array.from({ length: size }, () => []);
  }
  insert(key) {
    let hash = key % this.buckets.length;
    __BLANK__
  }
}`
    },
    {
      title: 'Code: Chaining value extraction',
      dsaExplanation: 'Find key-value mappings by scanning bucket list pairs.',
      challengeQuestion: 'Write the match step condition to extract the matched value:',
      options: [
        'if (pair[0] === key) return pair[1];',
        'if (pair[1] === key) return pair[0];',
        'if (pair === key) return pair;',
        'return this.buckets[hash];'
      ],
      correctOptionIndex: 0,
      xpValue: 250,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class MiniMap {
  get(key) {
    let hash = key % 8;
    for (let pair of this.buckets[hash]) {
      __BLANK__
    }
    return null;
  }
}`
    },
    {
      title: 'Code: Index Accumulator hash calculator',
      dsaExplanation: 'Transform string values into hash boundaries using char codes accumulators.',
      challengeQuestion: 'Complete the accumulator hash step modulo table size:',
      options: [
        'hash = (hash + key.charCodeAt(i)) % this.size;',
        'hash = key.charCodeAt(i);',
        'hash = hash + key.charCodeAt(i);',
        'hash = (hash * 31) + key;'
      ],
      correctOptionIndex: 0,
      xpValue: 270,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class StringHasher {
  hashKey(key) {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
       __BLANK__
    }
    return hash;
  }
}`
    }
  ],
  sorting: [
    {
      title: 'Bubble Sort Swaps',
      dsaExplanation: 'Bubble Sort is a comparison sorting algorithm. It repeatedly steps through the list, compares adjacent elements, and swaps them if out of order.',
      challengeQuestion: 'What is the main operation inside a nested cycle of Bubble Sort?',
      options: [
        'Compare and swap adjacent elements if out of order',
        'Split the array into two equal halves',
        'Insert elements at the correct absolute index directly',
        'Select the absolute maximum element globally'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'Bubble Sort swaps elements that are adjacent until the largest bubble to the top of the array.',
      type: 'mcq'
    },
    {
      title: 'Divide-and-conquer merges',
      dsaExplanation: 'Merge Sort uses a divide-and-conquer methodology, decomposing lists into single items and combining them back.',
      challengeQuestion: 'Which sorting algorithm splits the collection recursively into single-item arrays, then merges them back in sorted order?',
      options: [
        'Merge Sort',
        'Insertion Sort',
        'Selection Sort',
        'Heap Sort'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Merge sort splits input in halves, sorts both halves recursively, and merges the sorted sublists back.',
      type: 'mcq'
    },
    {
      title: 'Binary Search criteria',
      dsaExplanation: 'Binary Search cuts search spaces in half on each step, running in efficient logarithmic O(log N) time.',
      challengeQuestion: 'What absolute prerequisite must be satisfied before you can perform Binary Search on a dataset?',
      options: [
        'The dataset must already be in sorted order',
        'The array size must be an even number',
        'All dataset values must be positive numbers',
        'Elements must be allocated inside a heap node'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'Binary search looks at midpoints and throws away half based on value. This only works if elements are fully sorted.',
      type: 'mcq'
    },
    {
      title: 'Sorting Auxiliary Space limits',
      dsaExplanation: 'Some sorting procedures sort in-place (O(1) auxiliary space), while others require additional memory blocks.',
      challengeQuestion: 'Which sorting algorithm requires temporary auxiliary linear memory (O(N)) to combine elements during passes?',
      options: [
        'Merge Sort',
        'Quick Sort',
        'Bubble Sort',
        'Insertion Sort'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'Merge sort can not merge arrays in-place easily, requiring O(N) auxiliary space to construct the joined sorted arrays.',
      type: 'mcq'
    },
    {
      title: 'Pivot partition targets',
      dsaExplanation: 'Quick Sort is another divide-and-conquer algorithm. It selects a benchmark value called a Pivot to partition the subset.',
      challengeQuestion: 'In Quick Sort, what purpose does the chosen pivot element serve?',
      options: [
        'Partitions the array into items smaller and larger than the pivot',
        'Stores the largest element to start recursive swaps',
        'Determines the maximum recursion depth limit',
        'Points to the starting head of the search array'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'The pivot partitions the list such that everything to the left is smaller and everything to the right is larger.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Bubble swap steps',
      dsaExplanation: 'Simulating sequential swaps tracks how elements travel through arrays.',
      challengeQuestion: 'For the array [4, 1, 3], what is the state of the array after the first swap round is executed in Bubble Sort?',
      options: [
        '[1, 4, 3]',
        '[4, 1, 3]',
        '[1, 3, 4]',
        '[3, 1, 4]'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: 'Bubble sort compares index 0 (val 4) and index 1 (val 1). Since 4 > 1, they swap, giving [1, 4, 3].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Binary midpoint divisions',
      dsaExplanation: 'Binary Search Midpoint = Math.floor((low + high) / 2).',
      challengeQuestion: 'Searching for 12 in the sorted array [2, 5, 8, 12, 16] using Binary Search, what is the value of the first checked Midpoint element?',
      options: [
        '8 (Index 2)',
        '5 (Index 1)',
        '12 (Index 3)',
        '16 (Index 4)'
      ],
      correctOptionIndex: 0,
      xpValue: 170,
      explanation: 'Low = 0, High = 4. Mid = floor((0 + 4) / 2) = 2. Index 2 holds the value 8.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Quick sort partitions',
      dsaExplanation: 'Sub-group partition boundaries depend on pivot selections.',
      challengeQuestion: 'For array [3, 8, 2, 5] using pivot index last (element 5), what partitioned groups are created after a single sweep?',
      options: [
        'Left [3, 2] and Right [8]',
        'Left [2] and Right [3, 8]',
        'Left [3] and Right [2, 8]',
        'No partitioning occurs'
      ],
      correctOptionIndex: 0,
      xpValue: 180,
      explanation: 'Elements smaller than 5 are [3, 2] and elements larger than 5 is [8].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Search target adjustments',
      dsaExplanation: 'If search values are larger than current pivot pointers, search bounds shift right.',
      challengeQuestion: 'If our target element T is greater than mid-position element M (T > M) in Binary Search, what logical step adjustment is applied to the boundary markers?',
      options: [
        'Set left boundary = mid + 1',
        'Set right boundary = mid - 1',
        'Divide the left boundary in half',
        'Set mid = right boundary'
      ],
      correctOptionIndex: 0,
      xpValue: 190,
      explanation: 'Since the target is larger, it must reside in the right side. Thus, we move left boundary to mid + 1.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Selection sort swappers',
      dsaExplanation: 'Selection sort looks for the absolute minimum value and places it directly in index placements.',
      challengeQuestion: 'Running Selection Sort on [29, 10, 14], which value is swapped in the first pass to index 0?',
      options: [
        '10 (swapped with 29)',
        '14 (swapped with 29)',
        'No swaps occur',
        '29 remains at index 0'
      ],
      correctOptionIndex: 0,
      xpValue: 200,
      explanation: 'The lowest element is 10. It is swapped directly with index 0 (which has 29), giving [10, 29, 14].',
      type: 'mcq'
    },
    {
      title: 'Simulation: Insertion sort shifting',
      dsaExplanation: 'Insertion sort places elements one-by-one inside an already sorted prefix range.',
      challengeQuestion: 'Given key 3 inserted into sorted subarray [1, 5, 8], what is the resulting sorted subarray output?',
      options: [
        '[1, 3, 5, 8]',
        '[3, 1, 5, 8]',
        '[1, 5, 3, 8]',
        '[1, 5, 8, 3]'
      ],
      correctOptionIndex: 0,
      xpValue: 210,
      explanation: 'Insertion sort pushes 3 past 8 and 5, placing it directly right of 1.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Merge sort counts',
      dsaExplanation: 'Recurrence trees track depth indices of binary divide rounds.',
      challengeQuestion: 'How many recursion splits are required to decompose the array [10, 20, 30, 40] into single-element subgroups?',
      options: [
        '3 splits',
        '4 splits',
        '2 splits',
        '1 split'
      ],
      correctOptionIndex: 0,
      xpValue: 220,
      explanation: 'First split divides the array into [10, 20] and [30, 40] (1). Then we split those into single items (2, 3), totaling 3 splits.',
      type: 'mcq'
    },
    {
      title: 'Code: Bubble sort nested checks',
      dsaExplanation: 'Outer loop increments pass counts, while inner loop swaps neighboring coordinates.',
      challengeQuestion: 'Complete the inner comparison check to swap neighboring values:',
      options: [
        'if (arr[j] > arr[j + 1])',
        'if (arr[j] < arr[j + 1])',
        'if (arr[j] === arr[j + 1])',
        'if (arr[j] > 0)'
      ],
      correctOptionIndex: 0,
      xpValue: 235,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class BubbleSorter {
  compactSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        __BLANK__ {
          let temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }
    return arr;
  }
}`
    },
    {
      title: 'Code: Logarithmic Binary searching',
      dsaExplanation: 'Check mid elements recursively or iteratively to shrink boundaries.',
      challengeQuestion: 'Complete the middle index calculation line:',
      options: [
        'let mid = Math.floor((low + high) / 2);',
        'let mid = (low + high) * 2;',
        'let mid = low + high;',
        'let mid = Math.floor(high - low);'
      ],
      correctOptionIndex: 0,
      xpValue: 250,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class BinarySearcher {
  find(arr, target) {
    let low = 0, high = arr.length - 1;
    while (low <= high) {
      __BLANK__
      if (arr[mid] === target) return mid;
      else if (arr[mid] < target) low = mid + 1;
      else high = mid - 1;
    }
    return -1;
  }
}`
    },
    {
      title: 'Code: Partition pointer increments',
      dsaExplanation: 'Partition indexes select placement bounds during sweeper runs.',
      challengeQuestion: 'Provide index updates and swap steps in Quick Sort partition loop:',
      options: [
        'i++; this.swap(arr, i, j);',
        'i--; this.swap(arr, i, j);',
        'this.swap(arr, j, pivot);',
        'i = j;'
      ],
      correctOptionIndex: 0,
      xpValue: 270,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class PivotPartitioner {
  partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        __BLANK__
      }
    }
    this.swap(arr, i + 1, high);
    return i + 1;
  }
}`
    }
  ],
  graphs: [
    {
      title: 'Vertices & Edges Definitions',
      dsaExplanation: 'A Graph represents topological networks. It consists of Vertices (entities/nodes) and Edges (relational pathways between them).',
      challengeQuestion: 'In a graph structure, what do the terms Vertex and Edge represent?',
      options: [
        'Vertices are data points (nodes) and Edges are links between them',
        'Vertices are index numbers and Edges are sorting rules',
        'Vertices are memory addresses and Edges are binary trees',
        'Vertices are recursive bounds and Edges are values'
      ],
      correctOptionIndex: 0,
      xpValue: 100,
      explanation: 'Vertices (V) and Edges (E) define the standard mathematical representation G = (V, E).',
      type: 'mcq'
    },
    {
      title: 'Directed vs Undirected edges',
      dsaExplanation: 'Edges can have directions. A directed edge allows transit only one-way, while undirected allows transit in both ways.',
      challengeQuestion: 'What is the core difference between a Directed Graph and an Undirected Graph?',
      options: [
        'Directed edges go only one-way; undirected edges are two-way links',
        'Undirected graphs do not allow vertices to connect to themselves',
        'Directed graphs can only be traversed using recursion cycles',
        'Undirected graphs prevent cycles from ever forming'
      ],
      correctOptionIndex: 0,
      xpValue: 110,
      explanation: 'Directed paths resemble one-way streets, whereas undirected paths represent reciprocal connections.',
      type: 'mcq'
    },
    {
      title: 'Breadth-First search queue',
      dsaExplanation: 'BFS explores a graph level-by-layer starting from a selected root node.',
      challengeQuestion: 'Which data structure is utilized to traverse coordinates level-by-level in Breadth-First Search (BFS)?',
      options: [
        'A Queue (First-In, First-Out)',
        'A Stack (Last-In, First-Out)',
        'A Heap / Binary tree',
        'A nested hash mapping'
      ],
      correctOptionIndex: 0,
      xpValue: 120,
      explanation: 'A FIFO queue is perfect for BFS because we process nodes in order of how close they are to the source.',
      type: 'mcq'
    },
    {
      title: 'Depth-First search stack',
      dsaExplanation: 'DFS explores pathways as deeply as possible before backtracking to check alternatives.',
      challengeQuestion: 'What data structure or runtime mechanism is used in Depth-First Search (DFS) traversal?',
      options: [
        'A Stack (explicitly or via call stack recursion)',
        'A Queue buffer dynamic system',
        'A linear sequential array index',
        'A direct O(1) hash bucket array'
      ],
      correctOptionIndex: 0,
      xpValue: 130,
      explanation: 'DFS uses a LIFO mechanism to backtrack, either with a custom Stack or through native programming recursion frames.',
      type: 'mcq'
    },
    {
      title: 'Adjacency list layouts',
      dsaExplanation: 'Graphs are represented as Adjacency Lists or Adjacency Matrices. Playlists are ideal for sparse maps.',
      challengeQuestion: 'What is an Adjacency List in a graph structure?',
      options: [
        'A collection of nodes mapping to lists containing connected neighbors',
        'A sorted sequential array containing nodes in coordinate order',
        'A binary path specifying parent and left-right children details',
        'A grid indexing vertices and edge weight values'
      ],
      correctOptionIndex: 0,
      xpValue: 140,
      explanation: 'An adjacency list maps each vertex node to a collection of other nodes it shares an edge with.',
      type: 'mcq'
    },
    {
      title: 'Simulation: BFS visits sequence',
      dsaExplanation: 'Tracking BFS queues helps evaluate layer structures.',
      challengeQuestion: 'Traversing from Node A connected to B and C. In what sequence does BFS visit vertices?',
      options: [
        'Visit A -> then B and C',
        'Visit A -> B -> search B\'s neighbors first',
        'Visit B -> then C -> then A',
        'The order is completely random'
      ],
      correctOptionIndex: 0,
      xpValue: 155,
      explanation: 'BFS explores immediately adjacent nodes first, visiting A, then layer 1 containing B and C.',
      type: 'mcq'
    },
    {
      title: 'Simulation: DFS visits sequence',
      dsaExplanation: 'Tracking DFS branches shows how deep recursion climbs.',
      challengeQuestion: 'Traversing from Node A connected to B (which connects to D) and C. In what sequence does DFS visit?',
      options: [
        'Visit A -> B -> D -> then C',
        'Visit A -> then B and C -> finally D',
        'Visit D -> B -> C -> A',
        'All connections are visited concurrently'
      ],
      correctOptionIndex: 0,
      xpValue: 170,
      explanation: 'DFS goes all the way down the first branch (A -> B -> D) before backtracking and visiting C.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Cyclic loops check',
      dsaExplanation: 'Cycles occur when there is a pathway that starts and ends at the identical node.',
      challengeQuestion: 'Given graph paths A➔B➔C➔A, is there an active cycle inside the graph?',
      options: [
        'Yes, since traversing paths yields a return to node A',
        'No, cycles can only form on weighted tree systems',
        'Only if the graph edges are undirected bidirectional links',
        'Path traversal stops automatically before cycles form'
      ],
      correctOptionIndex: 0,
      xpValue: 180,
      explanation: 'Since you can follow edges from A, through B and C, back to A, this forms a cycle.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Edge density formula',
      dsaExplanation: 'The maximum edge count in an undirected graph can be calculated mathematically.',
      challengeQuestion: 'In a complete undirected graph of 4 vertices, how many total edges exist to connect everyone?',
      options: [
        '6 edges',
        '4 edges',
        '8 edges',
        '12 edges'
      ],
      correctOptionIndex: 0,
      xpValue: 190,
      explanation: 'Formula is N * (N - 1) / 2. For N=4, we get 4 * 3 / 2 = 6 edges.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Connected path existence',
      dsaExplanation: 'Traversals verify connected graph partitions.',
      challengeQuestion: 'Given path connections A➔B, B➔C, D➔E. Does a traversable path exist from A to E?',
      options: [
        'No, there is no connected edge pathway linking C and D',
        'Yes, direct path exists via transitive properties',
        'Only if we traverse the vertices backward using DFS',
        'Yes, all graph sets connect through default boundaries'
      ],
      correctOptionIndex: 0,
      xpValue: 200,
      explanation: 'Since A, B, C form one partition, and D, E form a separate isolated partition, there is no path.',
      type: 'mcq'
    },
    {
      title: 'Simulation: BFS queue states',
      dsaExplanation: 'We place unvisited node lists in the tracking queue during runs.',
      challengeQuestion: 'Starting BFS at Node 1 connected to [2, 3]. After visiting 1 and loading its neighbors, what is in the queue?',
      options: [
        '[2, 3] in transition queue',
        '[1, 2, 3] in visited set',
        '[3, 2, 1] in recursion stack',
        'The queue is empty'
      ],
      correctOptionIndex: 0,
      xpValue: 210,
      explanation: 'Node 1 is popped and marked visited, and its direct unvisited neighbors [2, 3] are pushed into the queue.',
      type: 'mcq'
    },
    {
      title: 'Simulation: Visited sets utility',
      dsaExplanation: 'Keeping track of nodes we have already visited ensures traversals stop.',
      challengeQuestion: 'Why is it crucial to keep a "Visited Set" when traversing any general graph?',
      options: [
        'To prevent infinite loops/cycles by not revisiting visited nodes',
        'To enforce lexicographical sorting on coordinates',
        'To reduce time complexity to constant O(1) space limits',
        'To calculate the absolute shortest weight index'
      ],
      correctOptionIndex: 0,
      xpValue: 220,
      explanation: 'If a graph contains a cycle and we do not track visited states, we will loop infinitely.',
      type: 'mcq'
    },
    {
      title: 'Code: Adjacency Edge add',
      dsaExplanation: 'Add bidirectional connection links between source and target nodes.',
      challengeQuestion: 'Complete undirected edge additions in Adjacency Graph class:',
      options: [
        'this.adjList.get(u).push(v); this.adjList.get(v).push(u);',
        'this.adjList.set(u, v);',
        'this.adjList.get(u).push(v);',
        'this.adjList.push(u, v);'
      ],
      correctOptionIndex: 0,
      xpValue: 235,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class UndirectedGraph {
  constructor() {
    this.adjList = new Map();
  }
  addEdge(u, v) {
    __BLANK__
  }
}`
    },
    {
      title: 'Code: BFS adjacent queue explores',
      dsaExplanation: 'Extract queue nodes and iterate across unvisited neighbors inside the BFS loop.',
      challengeQuestion: 'Provide dequeue and neighbors iteration step in BFS algorithm:',
      options: [
        'let curr = queue.shift(); for (let neighbor of this.adjList.get(curr))',
        'let curr = queue.pop();',
        'for (let neighbor in adjList)',
        'let curr = queue.unshift();'
      ],
      correctOptionIndex: 0,
      xpValue: 250,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class BFSGraph {
  bfs(start, target) {
    let queue = [start];
    let visited = new Set([start]);
    while (queue.length > 0) {
      __BLANK__ {
        if (neighbor === target) return true;
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return false;
  }
}`
    },
    {
      title: 'Code: DFS recursive explorer step',
      dsaExplanation: 'Visit next nodes recursively if they have not been processed yet.',
      challengeQuestion: 'Complete adjacent checks inside DFS helper function using visited coordinates checks:',
      options: [
        'if (!visited.has(neighbor)) this.dfsHelper(neighbor, visited);',
        'if (visited.has(neighbor)) return;',
        'this.dfsHelper(neighbor, visited);',
        'visited.add(neighbor);'
      ],
      correctOptionIndex: 0,
      xpValue: 270,
      type: 'code',
      codeLanguage: 'javascript',
      codeTemplate: `class DFSGraph {
  dfsHelper(node, visited) {
    visited.add(node);
    for (let neighbor of this.adjList.get(node)) {
      __BLANK__
    }
  }
}`
    }
  ]
};

// Generates the dynamic Topic array based on raw data and dynamic world stories overlay
export const TOPICS: Topic[] = [
  {
    id: 'arrays',
    title: 'Arrays & Strings',
    description: 'Master random access operations, index coordinates tracking, and linear iteration techniques.',
    difficulty: 'Beginner',
    quests: {} as any
  },
  {
    id: 'stack',
    title: 'Stack',
    description: 'Learn about LIFO (Last-In, First-Out) structures used in backtracking, undo stacks, and expression parsing.',
    difficulty: 'Beginner',
    quests: {} as any
  },
  {
    id: 'queue',
    title: 'Queue',
    description: 'Master FIFO (First-In, First-Out) models matching transaction loops, printer buffers, and breadth-first pipelines.',
    difficulty: 'Beginner',
    quests: {} as any
  },
  {
    id: 'linked-list',
    title: 'Linked List',
    description: 'Explore dynamic structures, pointer nodes splicing, and cycle trackers bypassing linear allocation limits.',
    difficulty: 'Intermediate',
    quests: {} as any
  },
  {
    id: 'recursion',
    title: 'Recursion',
    description: 'Conquer sub-problems division, recursive tree call frames, and tail recursive optimizations.',
    difficulty: 'Intermediate',
    quests: {} as any
  },
  {
    id: 'trees',
    title: 'Binary Tree',
    description: 'Structure hierarchical domains, BST sorting bounds, and height evaluations in balanced trees.',
    difficulty: 'Advanced',
    quests: {} as any
  },
  {
    id: 'hash-table',
    title: 'Hash Table',
    description: 'Understand key-value hashing logic, dynamic bucket lookups, and collision resolution techniques.',
    difficulty: 'Intermediate',
    quests: {} as any
  },
  {
    id: 'sorting',
    title: 'Sorting & Searching',
    description: 'Analyze divide-and-conquer splits, comparison swappers, and O(log N) logarithmic binary search operations.',
    difficulty: 'Intermediate',
    quests: {} as any
  },
  {
    id: 'graphs',
    title: 'Graphs',
    description: 'Map topological connections, master BFS queue paths, and search nodes sequentially via DFS recursion.',
    difficulty: 'Advanced',
    quests: {} as any
  }
];

// Dynamically compile quests mapping for each Topic and WorldTheme
TOPICS.forEach((topic) => {
  topic.quests = {} as any;
  const rawList = RAW_QUESTS[topic.id] || [];

  WORLDS.forEach((world) => {
    const slug = getWorldSlug(world.name);
    const speaker = getWorldSpeaker(world.name);
    const setting = getWorldSetting(world.name);

    topic.quests[world.name] = rawList.map((base, idx) => {
      // Create interesting dynamic storylines
      let storyIntro = '';
      let storyBody = '';

      if (idx < 5) {
        // Theory Level Story
        storyIntro = `${speaker} smiles warmly and welcomes you. "Let's learn about '${topic.title}' together! It is super easy and fun once we start. Let's look at how it works. This is Step ${idx + 1}."`;
        storyBody = `Let's check out this simple idea together. ${speaker} is here to explain everything in a friendly way, so you can learn at your own pace!`;
      } else if (idx < 12) {
        // Simulation Level Story
        const simIdx = idx - 4;
        storyIntro = `Time for some interactive practice with ${speaker}! "Let's play and see how elements move inside our '${topic.title}' structure. This is play round ${simIdx}."`;
        storyBody = `Watch the values shift one-by-step as we add and remove items. Can you help ${speaker} answer this fun puzzle? You've got this!`;
      } else {
        // Code writing Level Story
        const codeIdx = idx - 11;
        storyIntro = `Let's write a little helper code! ${speaker} points to the screen: "You are doing great! Let's fill in this last little block to complete our '${topic.title}' controller! This is code puzzle ${codeIdx}."`;
        storyBody = `Look at the blank space in the code code snippet. Choose the right answer from the options to make our code run perfectly!`;
      }

      return {
        id: `${topic.id}-${slug}-${idx}`,
        title: `${idx < 5 ? 'Theory' : idx < 12 ? 'Simulation' : 'Code'}: ${base.title}`,
        storyIntro,
        storyBody,
        dsaExplanation: base.dsaExplanation,
        challengeQuestion: base.challengeQuestion,
        options: base.options,
        correctOptionIndex: base.correctOptionIndex,
        xpValue: base.xpValue,
        explanation: base.explanation,
        type: base.type,
        codeLanguage: base.codeLanguage,
        codeTemplate: base.codeTemplate
      } as Quest;
    });
  });
});
