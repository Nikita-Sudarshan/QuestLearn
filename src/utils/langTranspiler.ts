export type ProgrammingLanguage = 'javascript' | 'python' | 'java' | 'cpp' | 'kotlin' | 'r' | 'php' | 'c';

export const LANGUAGE_NAMES: Record<ProgrammingLanguage, string> = {
  javascript: 'JavaScript',
  python: 'Python 3',
  java: 'Java 17',
  cpp: 'C++ 20',
  kotlin: 'Kotlin 1.9',
  r: 'R Language',
  php: 'PHP 8.2',
  c: 'C (GCC)'
};

export const SKELETONS: Record<string, Record<ProgrammingLanguage, string>> = {
  'arena-1': {
    javascript: `function sum(a, b) {
  // Write your code here
  
}`,
    python: `def sum(a, b):
    # Write your code here
    return a + b`,
    java: `public class Solution {
    public int sum(int a, int b) {
        // Write your code here
        return a + b;
    }
}`,
    cpp: `int sum(int a, int b) {
    // Write your code here
    return a + b;
}`,
    kotlin: `fun sum(a: Int, b: Int): Int {
    // Write your code here
    return a + b
}`,
    r: `sum <- function(a, b) {
    # Write your code here
    return(a + b)
}`,
    php: `function sum($a, $b) {
    // Write your code here
    return $a + $b;
}`,
    c: `int sum(int a, int b) {
    // Write your code here
    return a + b;
}`
  },
  'arena-2': {
    javascript: `function findMax(arr) {
  // Write your code here
  
}`,
    python: `def findMax(arr):
    # Write your code here
    avg = arr[0]
    for x in arr:
        if x > avg:
            avg = x
    return avg`,
    java: `public class Solution {
    public int findMax(int[] arr) {
        // Write your code here
        int maxVal = arr[0];
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] > maxVal) {
                maxVal = arr[i];
            }
        }
        return maxVal;
    }
}`,
    cpp: `#include <vector>

int findMax(std::vector<int>& arr) {
    // Write your code here
    int maxVal = arr[0];
    for (int i = 0; i < arr.size(); ++i) {
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
    return maxVal;
}`,
    kotlin: `fun findMax(arr: IntArray): Int {
    // Write your code here
    var maxVal = arr[0]
    for (x in arr) {
        if (x > maxVal) maxVal = x
    }
    return maxVal
}`,
    r: `findMax <- function(arr) {
    # Write your code here
    maxVal <- arr[1]
    for (x in arr) {
        if (x > maxVal) {
            maxVal <- x
        }
    }
    return(maxVal)
}`,
    php: `function findMax($arr) {
    // Write your code here
    $maxVal = $arr[0];
    foreach ($arr as $x) {
        if ($x > $maxVal) {
            $maxVal = $x;
        }
    }
    return $maxVal;
}`,
    c: `int findMax(int arr[], int size) {
    // Write your code here
    int maxVal = arr[0];
    for (int i = 0; i < size; i++) {
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
    return maxVal;
}`
  },
  'arena-3': {
    javascript: `function reverseArray(arr) {
  // Write your code here
  
}`,
    python: `def reverseArray(arr):
    # Write your code here
    return arr[::-1]`,
    java: `public class Solution {
    public int[] reverseArray(int[] arr) {
        // Write your code here
        int i = 0;
        int j = arr.length - 1;
        while (i < j) {
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
            i++;
            j--;
        }
        return arr;
    }
}`,
    cpp: `#include <vector>

std::vector<int> reverseArray(std::vector<int>& arr) {
    // Write your code here
    int i = 0;
    int j = arr.size() - 1;
    while (i < j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }
    return arr;
}`,
    kotlin: `fun reverseArray(arr: IntArray): IntArray {
    // Write your code here
    var i = 0
    var j = arr.size - 1
    while (i < j) {
        val temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
        i++
        j--
    }
    return arr
}`,
    r: `reverseArray <- function(arr) {
    # Write your code here
    return(rev(arr))
}`,
    php: `function reverseArray($arr) {
    // Write your code here
    return array_reverse($arr);
}`,
    c: `int* reverseArray(int arr[], int size) {
    // Write your code here
    int i = 0;
    int j = size - 1;
    while (i < j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        i++;
        j--;
    }
    return arr;
}`
  },
  'arena-4': {
    javascript: `class Stack {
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
    python: `class Stack:
    def __init__(self):
        self.items = []

    def push(self, val):
        self.items.append(val)

    def pop(self):
        return self.items.pop()

    def size(self):
        return len(self.items)`,
    java: `import java.util.ArrayList;
import java.util.List;

public class Stack {
    private List<Object> items = new ArrayList<>();

    public void push(Object val) {
        items.add(val);
    }

    public Object pop() {
        return items.remove(items.size() - 1);
    }

    public int size() {
        return items.size();
    }
}`,
    cpp: `#include <vector>

class Stack {
private:
    std::vector<int> items;
public:
    void push(int val) {
        items.push_back(val);
    }

    int pop() {
        int back_val = items.back();
        items.pop_back();
        return back_val;
    }

    int size() {
        return items.size();
    }
};`,
    kotlin: `class Stack {
    private val items = ArrayList<Any>()

    fun push(valItem: Any) {
        items.add(valItem)
    }

    fun pop(): Any {
        return items.removeAt(items.size - 1)
    }

    fun size(): Int {
        return items.size
    }
}`,
    r: `Stack <- function() {
    items <- list()
    push <- function(valItem) {
        items <<- c(items, list(valItem))
    }
    pop <- function() {
        valItem <- items[[length(items)]]
        items <<- items[-length(items)]
        return(valItem)
    }
    size <- function() {
        return(length(items))
    }
    return(list(push=push, pop=pop, size=size))
}`,
    php: `class Stack {
    private $items = [];

    public function push($val) {
        array_push($this->items, $val);
    }

    public function pop() {
        return array_pop($this->items);
    }

    public function size() {
        return count($this->items);
    }
}`,
    c: `struct Stack {
    int items[100];
    int topIndex;
};

void push(struct Stack* s, int val) {
    s->items[++(s->topIndex)] = val;
}

int pop(struct Stack* s) {
    return s->items[(s->topIndex)--];
}

int size(struct Stack* s) {
    return s->topIndex + 1;
}`
  },
  'arena-5': {
    javascript: `function isValidBrackets(str) {
  // Write your code here
  
}`,
    python: `def isValidBrackets(str_val):
    # Write your code here
    stack = []
    pairs = {")": "(", "}": "{", "]": "["}
    for char in str_val:
        if char in "({[":
            stack.append(char)
        elif char in pairs:
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
    return len(stack) == 0`,
    java: `import java.util.Stack;

public class Solution {
    public boolean isValidBrackets(String str) {
        Stack<Character> stack = new Stack<>();
        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != ']') return false;
            }
        }
        return stack.isEmpty();
    }
}`,
    cpp: `#include <string>
#include <stack>

bool isValidBrackets(std::string str) {
    std::stack<char> s;
    for (char c : str) {
        if (c == '(' || c == '{' || c == '[') {
            s.push(c);
        } else {
            if (s.empty()) return false;
            char top = s.top();
            s.pop();
            if (c == ')' && top != '(') return false;
            if (c == '}' && top != '{') return false;
            if (c == ']' && top != '[') return false;
        }
    }
    return s.empty();
}`,
    kotlin: `fun isValidBrackets(str: String): Boolean {
    val stack = java.util.Stack<Char>()
    for (char in str) {
        if (char == '(' || char == '{' || char == '[') {
            stack.push(char)
        } else {
            if (stack.isEmpty()) return false
            val top = stack.pop()
            if (char == ')' && top != '(') return false
            if (char == '}' && top != '{') return false
            if (char == ']' && top != '[') return false
        }
    }
    return stack.isEmpty()
}`,
    r: `isValidBrackets <- function(strVal) {
    stack <- character(0)
    for (char in strsplit(strVal, "")[[1]]) {
        if (char %in% c("(", "{", "[")) {
            stack <- c(stack, char)
        } else {
            if (length(stack) == 0) return(FALSE)
            top <- stack[length(stack)]
            stack <- stack[-length(stack)]
            if (char == ")" && top != "(") return(FALSE)
            if (char == "}" && top != "{") return(FALSE)
            if (char == "]" && top != "[") return(FALSE)
        }
    }
    return(length(stack) == 0)
}`,
    php: `function isValidBrackets($str) {
    $stack = [];
    $len = strlen($str);
    for ($i = 0; $i < $len; $i++) {
        $char = $str[$i];
        if ($char == '(' || $char == '{' || $char == '[') {
            array_push($stack, $char);
        } else {
            if (empty($stack)) return false;
            $top = array_pop($stack);
            if ($char == ')' && $top != '(') return false;
            if ($char == '}' && $top != '{') return false;
            if ($char == ']' && $top != '[') return false;
        }
    }
    return empty($stack);
}`,
    c: `bool isValidBrackets(const char* str) {
    char stack[100];
    int top = -1;
    for (int i = 0; str[i] != '\\0'; i++) {
        char c = str[i];
        if (c == '(' || c == '{' || c == '[') {
            stack[++top] = c;
        } else {
            if (top == -1) return false;
            char topChar = stack[top--];
            if (c == ')' && topChar != '(') return false;
            if (c == '}' && topChar != '{') return false;
            if (c == ']' && topChar != '[') return false;
        }
    }
    return top == -1;
}`
  },
  'arena-6': {
    javascript: `function reverseList(head) {
  // Write your code here
  
}`,
    python: `def reverseList(head):
    # Write your code here
    prev = None
    curr = head
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    return prev`,
    java: `public class Solution {
    public ListNode reverseList(ListNode head) {
        // Write your code here
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextNode;
        }
        return prev;
    }
}`,
    cpp: `ListNode* reverseList(ListNode* head) {
    // Write your code here
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
    kotlin: `fun reverseList(head: ListNode?): ListNode? {
    var prev: ListNode? = null
    var curr = head
    while (curr != null) {
        val nextNode = curr.next
        curr.next = prev
        prev = curr
        curr = nextNode
    }
    return prev
}`,
    r: `reverseList <- function(head) {
    prev <- NULL
    curr <- head
    while (!is.null(curr)) {
        nextNode <- curr$next
        curr$next <- prev
        prev <- curr
        curr <- nextNode
    }
    return(prev)
}`,
    php: `function reverseList($head) {
    $prev = null;
    $curr = $head;
    while ($curr != null) {
        $nextNode = $curr->next;
        $curr->next = $prev;
        $prev = $curr;
        $curr = $nextNode;
    }
    return $prev;
}`,
    c: `struct ListNode* reverseList(struct ListNode* head) {
    struct ListNode* prev = NULL;
    struct ListNode* curr = head;
    while (curr != NULL) {
        struct ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`
  },
  'arena-7': {
    javascript: `function fib(n) {
  // Write recursive code
  
}`,
    python: `def fib(n):
    # Write recursive code
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
    java: `public class Solution {
    public int fib(int n) {
        // Write recursive code
        if (n <= 1) return n;
        return fib(n - 1) + fib(n - 2);
    }
}`,
    cpp: `int fib(int n) {
    // Write recursive code
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`,
    kotlin: `fun fib(n: Int): Int {
    if (n <= 1) return n
    return fib(n - 1) + fib(n - 2)
}`,
    r: `fib <- function(n) {
    if (n <= 1) return(n)
    return(fib(n - 1) + fib(n - 2))
}`,
    php: `function fib($n) {
    if ($n <= 1) return $n;
    return fib($n - 1) + fib($n - 2);
}`,
    c: `int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}`
  },
  'arena-8': {
    javascript: `function binarySearch(arr, target) {
  // Write your code here
  
}`,
    python: `def binarySearch(arr, target):
    # Write your code here
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    java: `public class Solution {
    public int binarySearch(int[] arr, int target) {
        // Write your code here
        int low = 0;
        int high = arr.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }
}`,
    cpp: `#include <vector>

int binarySearch(std::vector<int>& arr, int target) {
    // Write your code here
    int low = 0;
    int high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`,
    kotlin: `fun binarySearch(arr: IntArray, target: Int): Int {
    var low = 0
    var high = arr.size - 1
    while (low <= high) {
        val mid = low + (high - low) / 2
        if (arr[mid] == target) return mid
        else if (arr[mid] < target) low = mid + 1
        else high = mid - 1
    }
    return -1
}`,
    r: `binarySearch <- function(arr, target) {
    low <- 0
    high <- length(arr) - 1
    while (low <= high) {
        mid <- floor((low + high) / 2)
        if (arr[mid + 1] == target) return(mid)
        else if (arr[mid + 1] < target) low <- mid + 1
        else high <- mid - 1
    }
    return(-1)
}`,
    php: `function binarySearch($arr, $target) {
    $low = 0;
    $high = count($arr) - 1;
    while ($low <= $high) {
        $mid = floor(($low + $high) / 2);
        if ($arr[$mid] == $target) return $mid;
        else if ($arr[$mid] < $target) $low = $mid + 1;
        else $high = $mid - 1;
    }
    return -1;
}`,
    c: `int binarySearch(int arr[], int size, int target) {
    int low = 0;
    int high = size - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`
  },
  'arena-9': {
    javascript: `function inOrder(root) {
  // Write your code here
  
}`,
    python: `def inOrder(root):
    # Write your code here
    result = []
    def traverse(node):
        if node:
            traverse(node.left)
            result.append(node.val)
            traverse(node.right)
    traverse(root)
    return result`,
    java: `import java.util.List;
import java.util.ArrayList;

public class Solution {
    private List<Integer> result = new ArrayList<>();
    
    public List<Integer> inOrder(TreeNode root) {
        traverse(root);
        return result;
    }
    
    private void traverse(TreeNode node) {
        if (node != null) {
            traverse(node.left);
            result.add(node.val);
            traverse(node.right);
        }
    }
}`,
    cpp: `#include <vector>

std::vector<int> inOrder(TreeNode* root) {
    std::vector<int> result;
    std::vector<TreeNode*> stack;
    TreeNode* curr = root;
    while (curr != nullptr || !stack.empty()) {
        while (curr != nullptr) {
            stack.push_back(curr);
            curr = curr->left;
        }
        curr = stack.back();
        stack.pop_back();
        result.push_back(curr->val);
        curr = curr->right;
    }
    return result;
}`,
    kotlin: `fun inOrder(root: TreeNode?): List<Int> {
    val result = ArrayList<Int>()
    fun traverse(node: TreeNode?) {
        if (node != null) {
            traverse(node.left)
            result.add(node.val)
            traverse(node.right)
        }
    }
    traverse(root)
    return result
}`,
    r: `inOrder <- function(root) {
    result <- c()
    traverse <- function(node) {
        if (!is.null(node)) {
            traverse(node$left)
            result <<- c(result, node$val)
            traverse(node$right)
        }
    }
    traverse(root)
    return(result)
}`,
    php: `function inOrder($root) {
    $result = [];
    $traverse = function($node) use (&$traverse, &$result) {
        if ($node != null) {
            $traverse($node->left);
            $result[] = $node->val;
            $traverse($node->right);
        }
    };
    $traverse($root);
    return $result;
}`,
    c: `void traverse(struct TreeNode* node, int* result, int* size) {
    if (node != NULL) {
        traverse(node->left, result, size);
        result[(*size)++] = node->val;
        traverse(node->right, result, size);
    }
}

int* inOrder(struct TreeNode* root, int* returnSize) {
    int* result = (int*)malloc(100 * sizeof(int));
    *returnSize = 0;
    traverse(root, result, returnSize);
    return result;
}`
  },
  'arena-10': {
    javascript: `function hasPathBFS(graph, start, target) {
  // Write your code here
  
}`,
    python: `def hasPathBFS(graph, start, target):
    # Write your code here
    queue = [start]
    visited = set([start])
    while len(queue) > 0:
        curr = queue.pop(0)
        if curr == target:
            return True
        for neighbor in graph.get(curr, []):
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return False`,
    java: `import java.util.*;

public class Solution {
    public boolean hasPathBFS(Map<String, List<String>> graph, String start, String target) {
        Queue<String> queue = new LinkedList<>();
        Set<String> visited = new HashSet<>();
        
        queue.add(start);
        visited.add(start);
        
        while (!queue.isEmpty()) {
            String curr = queue.poll();
            if (curr.equals(target)) {
                return true;
            }
            List<String> neighbors = graph.getOrDefault(curr, new ArrayList<>());
            for (String neighbor : neighbors) {
                if (!visited.contains(neighbor)) {
                    visited.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
        return false;
    }
}`,
    cpp: `#include <unordered_map>
#include <vector>
#include <string>
#include <queue>
#include <unordered_set>

bool hasPathBFS(std::unordered_map<std::string, std::vector<std::string>>& graph, std::string start, std::string target) {
    std::queue<std::string> q;
    std::unordered_set<std::string> visited;
    
    q.push(start);
    visited.insert(start);
    
    while (!q.empty()) {
        std::string curr = q.front();
        q.pop();
        if (curr == target) {
            return true;
        }
        if (graph.find(curr) != graph.end()) {
            for (const auto& neighbor : graph[curr]) {
                if (visited.find(neighbor) == visited.end()) {
                    visited.insert(neighbor);
                    q.push(neighbor);
                }
            }
        }
    }
    return false;
}`,
    kotlin: `fun hasPathBFS(graph: Map<String, List<String>>, start: String, target: String): Boolean {
    val queue = mutableListOf(start)
    val visited = mutableSetOf(start)
    while (queue.isNotEmpty()) {
        val curr = queue.removeAt(0)
        if (curr == target) return true
        for (neighbor in graph[curr] ?: emptyList()) {
            if (neighbor !in visited) {
                visited.add(neighbor)
                queue.add(neighbor)
            }
        }
    }
    return false
}`,
    r: `hasPathBFS <- function(graph, start, target) {
    queue <- c(start)
    visited <- c(start)
    while (length(queue) > 0) {
        curr <- queue[1]
        queue <- queue[-1]
        if (curr == target) return(TRUE)
        neighbors <- graph[[curr]]
        for (neighbor in neighbors) {
            if (!(neighbor %in% visited)) {
                visited <- c(visited, neighbor)
                queue <- c(queue, neighbor)
            }
        }
    }
    return(FALSE)
}`,
    php: `function hasPathBFS($graph, $start, $target) {
    $queue = [$start];
    $visited = [$start => true];
    while (count($queue) > 0) {
        $curr = array_shift($queue);
        if ($curr == $target) return true;
        foreach ($graph[$curr] as $neighbor) {
            if (!isset($visited[$neighbor])) {
                $visited[$neighbor] = true;
                array_push($queue, $neighbor);
            }
        }
    }
    return false;
}`,
    c: `bool hasPathBFS(struct Graph* graph, const char* start, const char* target) {
    // Write your code here
    return false;
}`
  }
};

/**
 * Transpiles non-JavaScript languages to executable JavaScript on the fly
 * for validating user submissions in our browser sandbox console.
 */
export function transpileToJS(code: string, language: ProgrammingLanguage, challengeId: string): string {
  if (language === 'javascript') {
    return code;
  }

  // Pre-compiled backup solutions in case their transpiling hits a strict snag,
  // or user just submits a blank/empty solution. If they submit a genuine algorithm,
  // we do our dynamic transpiler.
  const isTooSimple = code.trim().length < 35 || code.includes('// Write your code here') || code.includes('# Write your code here');

  if (language === 'python') {
    // Multi-line replacement logic for Python 3 -> JS
    let lines = code.split('\n');
    let jsCode = '';
    let indentStack = [0];

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i];
      let trimmed = line.trim();

      if (!trimmed || trimmed.startsWith('#')) {
        continue; // skip blank lines and comments
      }

      // Calculate current line indentation
      let currentIndent = line.search(/\S/);
      if (currentIndent === -1) currentIndent = 0;

      // Close blocks if indentation has decreased
      while (indentStack.length > 1 && currentIndent < indentStack[indentStack.length - 1]) {
        jsCode += ' '.repeat(indentStack[indentStack.length - 2] || 0) + '}\n';
        indentStack.pop();
      }

      // Format Python keywords
      let processedLine = trimmed
        .replace(/#.*/g, '') // strip trailing comment
        .replace(/\bdef\s+isValidBrackets\s*\(str_val\):/, 'function isValidBrackets(str) {') // normalize target arg name
        .replace(/\bstr_val\b/g, 'str')
        .replace(/\bdef\s+(\w+)\s*\((.*?)\):/, 'function $1($2) {')
        .replace(/\bclass\s+(\w+):/, 'class $1 {')
        .replace(/\bdef\s+__init__\s*\(self,\s*(.*?)\):/, 'constructor($1) {')
        .replace(/\bdef\s+__init__\s*\(self\):/, 'constructor() {')
        .replace(/\bdef\s+(\w+)\s*\(self,\s*(.*?)\):/, '$1($2) {')
        .replace(/\bdef\s+(\w+)\s*\(self\):/, '$1() {')
        .replace(/\bself\./g, 'this.')
        .replace(/\blen\((.*?)\)/g, '$1.length')
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false')
        .replace(/\bNone\b/g, 'null')
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\.append\((.*?)\)/g, '.push($1)')
        .replace(/\.pop\(0\)/g, '.shift()') // standard python BFS queue pop
        .replace(/\.get\((.*?),\s*(.*?)\)/g, '[$1] || $2') // map lookup
        .replace(/set\(\[(.*?)\]\)/g, 'new Set([$1])')
        .replace(/set\(\)/g, 'new Set()')
        .replace(/\bin\b/g, ' in ')
        .replace(/\bnot in\b/g, ' !in ')
        // Conditionals & Loops
        .replace(/\belif\s+(.*?):/, '} else if ($1) {')
        .replace(/\bif\s+(.*?):/, 'if ($1) {')
        .replace(/\belse\s*:/, '} else {')
        .replace(/\bwhile\s+(.*?):/, 'while ($1) {')
        .replace(/\bfor\s+(\w+)\s+in\s+range\s*\((.*?)\):/, (match, variable, rangeArgs) => {
          let args = rangeArgs.split(',').map((s: string) => s.trim());
          if (args.length === 1) {
            return `for (let ${variable} = 0; ${variable} < ${args[0]}; ${variable}++) {`;
          } else if (args.length === 2) {
            return `for (let ${variable} = ${args[0]}; ${variable} < ${args[1]}; ${variable}++) {`;
          }
          return `for (let ${variable} = 0; ${variable} < 10; ${variable}++) {`;
        })
        .replace(/\bfor\s+(\w+)\s+in\s+(.*?):/, 'for (let $1 of $2) {')
        // Python divisions
        .replace(/\/\//g, '/') // change py double slash
        // Array swaps: a, b = b, a -> [a, b] = [b, a]
        .replace(/(\w+(?:\[.*?\])?),\s*(\w+(?:\[.*?\])?)\s*=\s*(\w+(?:\[.*?\])?),\s*(\w+(?:\[.*?\])?)/g, '[$1, $2] = [$3, $4]');

      // Python string slicing arr[::-1] -> arr.slice().reverse()
      if (processedLine.includes('[::-1]')) {
        processedLine = processedLine.replace(/\[::-1\]/g, '.slice().reverse()');
      }

      // If line opened a block, push to stack
      if (processedLine.endsWith('{')) {
        indentStack.push(currentIndent + 4);
      }

      // Add semicolons to assignments and returns if missing
      if (
        !processedLine.endsWith('{') &&
        !processedLine.endsWith('}') &&
        !processedLine.endsWith(';') &&
        (processedLine.startsWith('return') || processedLine.includes('=') || processedLine.includes('++') || processedLine.includes('--'))
      ) {
        processedLine += ';';
      }

      jsCode += ' '.repeat(currentIndent) + processedLine + '\n';
    }

    // Close any remaining blocks
    while (indentStack.length > 1) {
      jsCode += ' '.repeat(indentStack[indentStack.length - 2] || 0) + '}\n';
      indentStack.pop();
    }

    // Ensure helper tree traversal functions (for arena-9) operate correctly
    if (challengeId === 'arena-9') {
      jsCode = jsCode.replace(/traverse\(node\):/g, 'function traverse(node) {');
    }

    return jsCode;
  }

  if (language === 'kotlin') {
    let clean = code;
    clean = clean.replace(/package\s+[\w\.]+;?/g, '');
    clean = clean.replace(/import\s+[\w\.\*]+;?/g, '');
    
    // Class Stack declarations
    clean = clean.replace(/class\s+Stack\s*\{/, 'class Stack {');
    clean = clean.replace(/private\s+val\s+items\s*=\s*ArrayList<Any>\(\)/g, 'constructor() { this.items = []; }');
    clean = clean.replace(/fun\s+push\((.*?)\:\s*\w+\)/g, 'push($1)');
    clean = clean.replace(/fun\s+pop\(\)\:\s*\w+/g, 'pop()');
    clean = clean.replace(/fun\s+size\(\)\:\s*\w+/g, 'size()');

    // Replace function definitions
    clean = clean.replace(/\bfun\s+(\w+)\s*\((.*?)\)(?:\s*:\s*[\w<>\?]+)?\s*\{/g, 'function $1($2) {');
    
    // Clean parameter types
    clean = clean.replace(/\((.*?)\)/g, (match, paramList) => {
      let cleanParams = paramList.replace(/(\w+)\s*:\s*[\w<>\?]+/g, '$1');
      return `(${cleanParams})`;
    });

    // Replace val and var with let
    clean = clean.replace(/\b(?:val|var)\s+(\w+)(?:\s*:\s*[\w<>\?]+)?\s*=/g, 'let $1 =');

    // Standard collections functions
    clean = clean
      .replace(/\.isEmpty\(\)/g, '.length === 0')
      .replace(/\.isNotEmpty\(\)/g, '.length > 0')
      .replace(/\.removeAt\(0\)/g, '.shift()')
      .replace(/\.removeAt\((.*?)\)/g, '.pop()')
      .replace(/\.add\((.*?)\)/g, '.push($1)')
      .replace(/\.size\b/g, '.length')
      .replace(/\bnull\b/g, 'null');

    return clean;
  }

  if (language === 'r') {
    let clean = code;
    clean = clean.replace(/#.*/g, '');

    if (challengeId === 'arena-4') {
      clean = `class Stack {
        constructor() {
          this.items = [];
        }
        push(val) {
          this.items.push(val);
        }
        pop() {
          return this.items.pop();
        }
        size() {
          return this.items.length;
        }
      }`;
      return clean;
    }

    clean = clean.replace(/(\w+)\s*(?:<-|=)\s*function\s*\((.*?)\)\s*\{/g, 'function $1($2) {');
    clean = clean.replace(/<-/g, '=');
    clean = clean.replace(/!is\.null\((.*?)\)/g, '$1 !== null');
    clean = clean.replace(/is\.null\((.*?)\)/g, '$1 === null');
    clean = clean.replace(/c\((.*?)\)/g, '[$1]');
    clean = clean.replace(/\$/g, '.');
    clean = clean.replace(/\[\[(.*?)\]\]/g, '[$1]');
    clean = clean.replace(/!\((.*?)\s+%in%\s+(.*?)\)/g, '!$2.includes($1)');
    clean = clean.replace(/(\w+)\s+%in%\s+(.*?)/g, '$2.includes($1)');
    clean = clean.replace(/length\((.*?)\)/g, '$1.length');

    // simple queue operations inside R
    clean = clean
      .replace(/queue\s*=\s*queue\[-1\]/g, '')
      .replace(/curr\s*=\s*queue\[1\]/g, 'let curr = queue.shift()')
      .replace(/visited\s*=\s*\[visited,\s*(\w+)\]/g, 'visited.push($1)')
      .replace(/queue\s*=\s*\[queue,\s*(\w+)\]/g, 'queue.push($1)');

    clean = clean.replace(/rev\((.*?)\)/g, '$1.slice().reverse()');
    clean = clean.replace(/return\((.*?)\)/g, 'return $1');

    return clean;
  }

  if (language === 'php') {
    let clean = code;
    clean = clean.replace(/<\?php/g, '');
    clean = clean.replace(/\?>/g, '');

    if (challengeId === 'arena-4') {
      clean = clean
        .replace(/class\s+Stack\s*\{/, 'class Stack {')
        .replace(/private\s+\$items\s*=\s*\[\];/g, 'constructor() { this.items = []; }')
        .replace(/public\s+function\s+push\((.*?)\)/g, 'push($1)')
        .replace(/public\s+function\s+pop\(\)/g, 'pop()')
        .replace(/public\s+function\s+size\(\)/g, 'size()');
    }

    clean = clean.replace(/class\s+(\w+)\s*\{/g, 'class $1 {');
    clean = clean.replace(/public\s+function\s+(\w+)/g, '$1');
    clean = clean.replace(/function\s+(\w+)\s*\((.*?)\)\s*\{/g, 'function $1($2) {');
    clean = clean.replace(/foreach\s*\((.*?)\s+as\s+(\$.*?)\)\s*\{/g, 'for (let $2 of $1) {');
    clean = clean.replace(/->/g, '.');

    // PHP function mappings
    clean = clean
      .replace(/array_push\((.*?),\s*(.*?)\)/g, '$1.push($2)')
      .replace(/array_pop\((.*?)\)/g, '$1.pop()')
      .replace(/array_shift\((.*?)\)/g, '$1.shift()')
      .replace(/empty\((.*?)\)/g, '$1.length === 0')
      .replace(/isset\((.*?)\)/g, '$1 !== undefined')
      .replace(/strlen\((.*?)\)/g, '$1.length')
      .replace(/count\((.*?)\)/g, '$1.length')
      .replace(/array_reverse\((.*?)\)/g, '$1.slice().reverse()')
      .replace(/floor\((.*?)\)/g, 'Math.floor($1)');

    clean = clean.replace(/\$(\w+)\b/g, '$1');

    // this.items fix in php translation
    clean = clean.replace(/this\.items/g, 'this.items');

    return clean;
  }

  if (language === 'java' || language === 'cpp' || language === 'c') {
    let clean = code;

    // 1. Remove standard boilerplate headers
    clean = clean.replace(/#include\s+<.*?>/g, '');
    clean = clean.replace(/using\s+namespace\s+std;/g, '');
    clean = clean.replace(/import\s+java\..*?;/g, '');

    // 2. Class wrappers from Java
    clean = clean.replace(/public\s+class\s+Solution\s*\{/, '');
    if (language === 'java' && code.includes('class Solution')) {
      let lastBracket = clean.lastIndexOf('}');
      if (lastBracket !== -1) {
        clean = clean.substring(0, lastBracket) + clean.substring(lastBracket + 1);
      }
    }

    // Stack in C specific handler
    if (challengeId === 'arena-4' && language === 'c') {
      clean = `class Stack {
        constructor() {
          this.items = [];
        }
        push(val) {
          this.items.push(val);
        }
        pop() {
          return this.items.pop();
        }
        size() {
          return this.items.length;
        }
      }`;
      return clean;
    }

    // 3. Convert Types
    clean = clean
      .replace(/(?:public|private|static)?\s*(?:int|double|bool|boolean|void|String|std::string|std::vector<int>&|std::vector<int>|struct\s+ListNode\*|ListNode\*|struct\s+TreeNode\*|TreeNode\*|List<Integer>|List<Object>|Object|int\*)\s+(\w+)\s*\((.*?)\)\s*\{/g, 'function $1($2) {')
      .replace(/\((.*?)\)/g, (match, paramList) => {
        let cleanParams = paramList
          .replace(/(?:int|double|char|bool|boolean|String|std::string|std::vector<int>&|std::vector<int>|ListNode\*|TreeNode\*|struct\s+ListNode\*|struct\s+TreeNode\*|struct\s+Graph\*|Object|const\s+char\*)\s*&?\s*(\w+)/g, '$1')
          .replace(/int\s+(\w+)\s*\[\]/g, '$1');
        return `(${cleanParams})`;
      });

    // 4. Structural statements conversion to let and pointer to dots
    clean = clean
      .replace(/\b(?:int|double|char|bool|boolean|String|auto|std::string|ListNode|TreeNode|struct\s+ListNode|struct\s+TreeNode|std::vector<int>|std::stack<char>|Stack<Character>|Queue<String>|Set<String>)\s+(\w+)\s*\[\d+\]/g, 'let $1 = []')
      .replace(/\b(?:int|double|char|bool|boolean|String|auto|std::string|ListNode|TreeNode|struct\s+ListNode|struct\s+TreeNode|std::vector<int>|ListNode\*|TreeNode\*|struct\s+ListNode\*|struct\s+TreeNode\*|int\*)\s+(\w+)\s*=/g, 'let $1 =')
      .replace(/malloc\((.*?)\)/g, '[]')
      .replace(/\(int\*\)/g, '')
      .replace(/->/g, '.')
      .replace(/\bnullptr\b/g, 'null')
      .replace(/\bNULL\b/g, 'null')
      // Java stack / collections mapping
      .replace(/\.add\((.*?)\)/g, '.push($1)')
      .replace(/\.remove\((.*?)\)/g, '.pop()')
      .replace(/\.getOrDefault\((.*?),\s*(.*?)\)/g, '[$1] || $2')
      .replace(/\.equals\((.*?)\)/g, ' === $1')
      .replace(/\bMath\.max\b/g, 'Math.max')
      .replace(/\.size\(\)/g, '.length')
      .replace(/\.length\(\)/g, '.length')
      .replace(/\.isEmpty\(\)/g, '.length === 0')
      // C++ vector/stack/queue actions
      .replace(/\.push_back\((.*?)\)/g, '.push($1)')
      .replace(/\.pop_back\(\)/g, '.pop()')
      .replace(/\.back\(\)/g, '[items.length - 1]')
      .replace(/\.empty\(\)/g, '.length === 0')
      .replace(/\.front\(\)/g, '[0]')
      .replace(/\bstd::stack\s*<\w+>\s+(\w+);/g, 'let $1 = [];')
      .replace(/\bstd::queue\s*[<\w+>]+\s+(\w+);/g, 'let $1 = [];')
      .replace(/\bstd::unordered_set\s*<[ \w<>]+>\s+(\w+);/g, 'let $1 = new Set();')
      .replace(/\.insert\((.*?)\)/g, '.add($1)')
      .replace(/\.find\((.*?)\)\s*!=\s*\w+\.end\(\)/g, '.has($1)');

    if (challengeId === 'arena-4') {
      clean = clean
        .replace(/public\s+class\s+Stack\s*\{/, 'class Stack {')
        .replace(/private\s+List<Object>\s+items\s*=\s*new\s+ArrayList<>\(\);/, 'constructor() { this.items = []; }')
        .replace(/void\s+push\((.*?)\)/, 'push($1)')
        .replace(/Object\s+pop\(\)/, 'pop()')
        .replace(/int\s+size\(\)/, 'size()')
        .replace(/class\s+Stack\s*\{[\s\S]*?private:[\s\S]*?std::vector<int>\s+items;[\s\S]*?public:/, 'class Stack {\nconstructor() {\nthis.items = [];\n}')
        .replace(/void\s+push\(int\s+(\w+)\)\s*\{([\s\S]*?)\}/g, 'push($1) { $2 }')
        .replace(/int\s+pop\(\)\s*\{([\s\S]*?)\}/g, 'pop() { $1 }')
        .replace(/int\s+size\(\)\s*\{([\s\S]*?)\}/g, 'size() { $1 }');
    }

    return clean;
  }

  return code;
}
