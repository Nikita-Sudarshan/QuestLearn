export interface CodingChallenge {
  id: string;
  level: number;
  title: string;
  difficulty: 'Beginner' | 'Easy' | 'Medium' | 'Hard' | 'Advanced';
  description: string;
  instructions: string;
  codeSkeleton: string;
  testCases: {
    inputDesc: string;
    testFn: (userFn: any) => { passed: boolean; got: any; expected: any; error?: string };
  }[];
  hint: string;
  solutionKeyword: string; // for backup checks
}

export const CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'arena-1',
    level: 1,
    title: 'Sum of Two Coordinates',
    difficulty: 'Beginner',
    description: 'Establish the absolute beginning basics of calculations. Combine two key integer entities.',
    instructions: 'Write a function named `sum(a, b)` that takes two parameters and returns their mathematical sum.',
    codeSkeleton: `function sum(a, b) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'sum(3, 8)',
        testFn: (userFn: any) => {
          try {
            const res = userFn(3, 8);
            return { passed: res === 11, got: res, expected: 11 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 11, error: e.message };
          }
        }
      },
      {
        inputDesc: 'sum(-5, 5)',
        testFn: (userFn: any) => {
          try {
            const res = userFn(-5, 5);
            return { passed: res === 0, got: res, expected: 0 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 0, error: e.message };
          }
        }
      }
    ],
    hint: 'Simply return a + b;',
    solutionKeyword: 'return a + b'
  },
  {
    id: 'arena-2',
    level: 2,
    title: 'Finding the Array Maximum',
    difficulty: 'Beginner',
    description: 'Scan through sequential memory elements to extract the largest single numerical coordinate value.',
    instructions: 'Write a function named `findMax(arr)` that scans the array `arr` and returns the largest number inside it.',
    codeSkeleton: `function findMax(arr) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'findMax([1, 5, 3, 9, 2])',
        testFn: (userFn: any) => {
          try {
            const res = userFn([1, 5, 3, 9, 2]);
            return { passed: res === 9, got: res, expected: 9 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 9, error: e.message };
          }
        }
      },
      {
        inputDesc: 'findMax([-10, -5, -45])',
        testFn: (userFn: any) => {
          try {
            const res = userFn([-10, -5, -45]);
            return { passed: res === -5, got: res, expected: -5 };
          } catch (e: any) {
            return { passed: false, got: null, expected: -5, error: e.message };
          }
        }
      }
    ],
    hint: 'Initialize a max variable to arr[0] (or -Infinity), loop from index 1 through arr.length - 1, and update if arr[i] > max.',
    solutionKeyword: 'Math.max'
  },
  {
    id: 'arena-3',
    level: 3,
    title: 'In-Place Array Reversal',
    difficulty: 'Easy',
    description: 'Invert element indices using a dual-pointing linear swap with zero extra auxiliary linear memory allocation.',
    instructions: 'Write a function named `reverseArray(arr)` that takes an array `arr` and returns a new or mutated array with the elements reversed.',
    codeSkeleton: `function reverseArray(arr) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'reverseArray([1, 2, 3])',
        testFn: (userFn: any) => {
          try {
            const res = userFn([1, 2, 3]);
            const resStr = JSON.stringify(res);
            const passed = resStr === '[3,2,1]';
            return { passed, got: res, expected: [3, 2, 1] };
          } catch (e: any) {
            return { passed: false, got: null, expected: [3, 2, 1], error: e.message };
          }
        }
      },
      {
        inputDesc: 'reverseArray(["X", "Y"])',
        testFn: (userFn: any) => {
          try {
            const res = userFn(['X', 'Y']);
            const resStr = JSON.stringify(res);
            const passed = resStr === '["Y","X"]';
            return { passed, got: res, expected: ['Y', 'X'] };
          } catch (e: any) {
            return { passed: false, got: null, expected: ['Y', 'X'], error: e.message };
          }
        }
      }
    ],
    hint: 'You can use swap loops (while start < end) or return arr.map((_, i) => arr[arr.length - 1 - i]) or arr.reverse()',
    solutionKeyword: 'reverse'
  },
  {
    id: 'arena-4',
    level: 4,
    title: 'The Stack Framework',
    difficulty: 'Easy',
    description: 'Design a primitive class mapping standard LIFO rules. Push, pop, and examine elements from a single endpoint.',
    instructions: `Write a class named \`Stack\` that uses an array inside the constructor \`this.items\` to store elements. Ensure it implements these exact methods:
- \`push(val)\`: Appends val to the top.
- \`pop()\`: Removes and returns the top element of the stack.
- \`size()\`: Returns the current total elements count.`,
    codeSkeleton: `class Stack {
  constructor() {
    this.items = [];
  }
  push(val) {
    // Write code
  }
  pop() {
    // Write code
  }
  size() {
    // Write code
  }
}`,
    testCases: [
      {
        inputDesc: 'Stack operations push & size & pop',
        testFn: (userClass: any) => {
          try {
            const s = new userClass();
            s.push(10);
            s.push(20);
            const sizeCheck = s.size();
            const popVal = s.pop();
            const finalSize = s.size();
            const passed = sizeCheck === 2 && popVal === 20 && finalSize === 1;
            return {
              passed,
              got: `Initial count: ${sizeCheck}, Popped element: ${popVal}, Remaining count: ${finalSize}`,
              expected: `Initial count: 2, Popped element: 20, Remaining count: 1`
            };
          } catch (e: any) {
            return { passed: false, got: null, expected: `Valid Stack behavior`, error: e.message };
          }
        }
      }
    ],
    hint: 'Use this.items.push(val) for push, return this.items.pop() for pop, and return this.items.length for size.',
    solutionKeyword: 'pop'
  },
  {
    id: 'arena-5',
    level: 5,
    title: 'Balanced Bracket Checker',
    difficulty: 'Medium',
    description: 'Evaluate nested parenthetical states using linear scanner stacks. Match symmetry perfectly.',
    instructions: 'Write a function named `isValidBrackets(str)` that checks if brackets are balanced. Supported brackets are `()`, `{}` and `[]`. Return `true` if matched in nested sequences, otherwise `false`.',
    codeSkeleton: `function isValidBrackets(str) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'isValidBrackets("()[]{}")',
        testFn: (userFn: any) => {
          try {
            const res = userFn('()[]{}');
            return { passed: res === true, got: res, expected: true };
          } catch (e: any) {
            return { passed: false, got: null, expected: true, error: e.message };
          }
        }
      },
      {
        inputDesc: 'isValidBrackets("([)]")',
        testFn: (userFn: any) => {
          try {
            const res = userFn('([)]');
            return { passed: res === false, got: res, expected: false };
          } catch (e: any) {
            return { passed: false, got: null, expected: false, error: e.message };
          }
        }
      },
      {
        inputDesc: 'isValidBrackets("{[]}")',
        testFn: (userFn: any) => {
          try {
            const res = userFn('{[]}');
            return { passed: res === true, got: res, expected: true };
          } catch (e: any) {
            return { passed: false, got: null, expected: true, error: e.message };
          }
        }
      }
    ],
    hint: 'Iterate through characters. Push opening brackets to a stack. For closing brackets, pop from the stack and verify matching pairs.',
    solutionKeyword: 'stack'
  },
  {
    id: 'arena-6',
    level: 6,
    title: 'Singly Linked List Reverser',
    difficulty: 'Medium',
    description: 'Re-orient directional reference nodes. Reverse node pointer mappings without copying memory coordinates.',
    instructions: 'Write a function named `reverseList(head)` that takes the head of a Singly Linked List (each node contains `val` and `next`) and returns the new head of the fully reversed linked list.',
    codeSkeleton: `function reverseList(head) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'reverseList(1 ➔ 2 ➔ 3)',
        testFn: (userFn: any) => {
          try {
            // Setup list
            const n3 = { val: 3, next: null as any };
            const n2 = { val: 2, next: n3 };
            const n1 = { val: 1, next: n2 };
            
            const newHead = userFn(n1);
            const passed = newHead && newHead.val === 3 && newHead.next && newHead.next.val === 2 && newHead.next.next && newHead.next.next.val === 1 && newHead.next.next.next === null;
            return { passed, got: newHead ? `${newHead.val}➔${newHead.next?.val}➔${newHead.next?.next?.val}` : 'null', expected: '3➔2➔1' };
          } catch (e: any) {
            return { passed: false, got: null, expected: '3➔2➔1', error: e.message };
          }
        }
      }
    ],
    hint: 'Initialize three points: prev=null, curr=head, next=null. In a loop (while curr), track next = curr.next, link curr.next = prev, and slide prev=curr, curr=next.',
    solutionKeyword: 'prev'
  },
  {
    id: 'arena-7',
    level: 7,
    title: 'Recursive Fibonacci Indices',
    difficulty: 'Medium',
    description: 'Design self-referencing operations, structuring proper recursive stacks terminating in base cases.',
    instructions: 'Write a recursive function named `fib(n)` that returns the N-th Fibonacci number. Example: fib(0)=0, fib(1)=1, fib(6)=8.',
    codeSkeleton: `function fib(n) {
  // Write recursive code
  
}`,
    testCases: [
      {
        inputDesc: 'fib(4)',
        testFn: (userFn: any) => {
          try {
            const res = userFn(4);
            return { passed: res === 3, got: res, expected: 3 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 3, error: e.message };
          }
        }
      },
      {
        inputDesc: 'fib(6)',
        testFn: (userFn: any) => {
          try {
            const res = userFn(6);
            return { passed: res === 8, got: res, expected: 8 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 8, error: e.message };
          }
        }
      }
    ],
    hint: 'Establish base cases: if (n <= 1) return n; Otherwise trigger standard self recursion split: return fib(n-1) + fib(n-2);',
    solutionKeyword: 'fib'
  },
  {
    id: 'arena-8',
    level: 8,
    title: 'Logarithmic Binary Search',
    difficulty: 'Hard',
    description: 'Search structured coordinate spaces. Divide index limits recursively to locate items in logarithmic runtime.',
    instructions: 'Write a function named `binarySearch(arr, target)` that takes a sorted array `arr` and searches for `target`. Return the index integer offset if present, otherwise return `-1`.',
    codeSkeleton: `function binarySearch(arr, target) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'binarySearch([1, 4, 6, 8, 12], 8)',
        testFn: (userFn: any) => {
          try {
            const res = userFn([1, 4, 6, 8, 12], 8);
            return { passed: res === 3, got: res, expected: 3 };
          } catch (e: any) {
            return { passed: false, got: null, expected: 3, error: e.message };
          }
        }
      },
      {
        inputDesc: 'binarySearch([1, 4, 6, 8, 12], 10)',
        testFn: (userFn: any) => {
          try {
            const res = userFn([1, 4, 6, 8, 12], 10);
            return { passed: res === -1, got: res, expected: -1 };
          } catch (e: any) {
            return { passed: false, got: null, expected: -1, error: e.message };
          }
        }
      }
    ],
    hint: 'Initialize low=0, high=arr.length-1. In a while loop (low <= high), calc mid = Math.floor((low+high)/2). Shift low/high limits accordingly.',
    solutionKeyword: 'Math.floor'
  },
  {
    id: 'arena-9',
    level: 9,
    title: 'In-Order Tree Traversal',
    difficulty: 'Hard',
    description: 'Traverse nested binary tree configurations following Left-Root-Right pathways.',
    instructions: 'Write a function named `inOrder(root)` that returns an array of values visited in Left ➔ Root ➔ Right sequence. Root can be null. Each node has node.val, node.left, node.right.',
    codeSkeleton: `function inOrder(root) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'inOrder(Tree {1, null, {2, 3}})',
        testFn: (userFn: any) => {
          try {
            // Setup tree
            const n3 = { val: 3, left: null, right: null };
            const n2 = { val: 2, left: n3, right: null };
            const n1 = { val: 1, left: null, right: n2 };
            
            const res = userFn(n1);
            const passed = JSON.stringify(res) === '[1,3,2]';
            return { passed, got: res, expected: [1, 3, 2] };
          } catch (e: any) {
            return { passed: false, got: null, expected: [1, 3, 2], error: e.message };
          }
        }
      }
    ],
    hint: 'Write a helper function to recursively traverse: helper(root.left), push root.val, helper(root.right). Return compiled list.',
    solutionKeyword: 'push'
  },
  {
    id: 'arena-10',
    level: 10,
    title: 'Adjacency Graph BFS Pathway',
    difficulty: 'Advanced',
    description: 'Master topological connectivity sweeps. Navigate undirected vertices utilizing layer queues.',
    instructions: 'Write a function named `hasPathBFS(graph, start, target)` that takes a graph represented as an adjacency map (e.g. `{"A": ["B"], "B": ["C"]}`), a starting vertex, and a target vertex, returns `true` if a path links them, otherwise `false`.',
    codeSkeleton: `function hasPathBFS(graph, start, target) {
  // Write your code here
  
}`,
    testCases: [
      {
        inputDesc: 'hasPathBFS(simple linked subgraph, "A" to "D")',
        testFn: (userFn: any) => {
          try {
            const graph = {
              A: ['B', 'C'],
              B: ['A', 'D'],
              C: ['A'],
              D: ['B']
            };
            const res = userFn(graph, 'A', 'D');
            return { passed: res === true, got: res, expected: true };
          } catch (e: any) {
            return { passed: false, got: null, expected: true, error: e.message };
          }
        }
      },
      {
        inputDesc: 'hasPathBFS(segmented isolator map, "A" to "E")',
        testFn: (userFn: any) => {
          try {
            const graph = {
              A: ['B'],
              B: ['A'],
              E: ['F'],
              F: ['E']
            };
            const res = userFn(graph, 'A', 'E');
            return { passed: res === false, got: res, expected: false };
          } catch (e: any) {
            return { passed: false, got: null, expected: false, error: e.message };
          }
        }
      }
    ],
    hint: 'Initialize queue = [start] and visited = Set. While queue has elements, shift first element curr. If curr === target return true. Push unvisited neighbors.',
    solutionKeyword: 'shift'
  }
];
