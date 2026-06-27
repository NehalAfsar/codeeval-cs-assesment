// Consolidated curriculum — each chapter has 1-3 combined topics (quiz-ready)
export const LANGUAGES = [
  {
    id: 'c-programming', title: 'C Programming', shortTitle: 'C', emoji: '⚙️',
    logo: '/logos/c-logo.png',
    color: 'from-blue-500 to-cyan-500', textColor: 'text-blue-400',
    bgAccent: 'bg-blue-500/10 border-blue-500/20',
    description: 'Master C fundamentals: pointers, memory management, arrays, and system-level programming.',
    chapters: [
      { title: '1. C Language Introduction', topics: [
        { id: 'c-intro-basics', title: 'Intro, History, Features & Program Structure' },
        { id: 'c-keywords-tokens', title: 'Keywords, Tokens & Execution Flow' },
      ]},
      { title: '2. Basic Concepts', topics: [
        { id: 'c-variables-datatypes', title: 'Variables, Data Types & Modifiers' },
        { id: 'c-io-escape', title: 'Input/Output Functions & Escape Sequences' },
      ]},
      { title: '3. Operators & Expressions', topics: [
        { id: 'c-arith-relational', title: 'Arithmetic & Relational Operators' },
        { id: 'c-logical-bitwise', title: 'Logical, Bitwise & Special Operators' },
        { id: 'c-expressions-precedence', title: 'Expressions, Precedence & Associativity' },
      ]},
      { title: '4. Control Structures (Loops)', topics: [
        { id: 'c-for-while', title: 'for & while Loops' },
        { id: 'c-dowhile-jump', title: 'do-while, break, continue & goto' },
      ]},
      { title: '5. Decision-Making Statements', topics: [
        { id: 'c-if-switch', title: 'if, if-else, Nested if & Ladder' },
        { id: 'c-switch-case', title: 'switch-case Statement' },
      ]},
      { title: '6. Math.h Library', topics: [
        { id: 'c-math', title: 'Math Functions (abs, sqrt, pow, floor, ceil, log)' },
      ]},
      { title: '7. Arrays', topics: [
        { id: 'c-1d-array', title: '1D Arrays — Declaration, Access & Operations' },
        { id: 'c-2d-array', title: '2D Arrays (Matrices)' },
      ]},
      { title: '8. string.h Library', topics: [
        { id: 'c-strings', title: 'String Functions (strlen, strcpy, strcat, strcmp, etc.)' },
      ]},
      { title: '9. Functions', topics: [
        { id: 'c-functions', title: 'Function Types, Definition & Calling' },
        { id: 'c-call-by', title: 'Call by Value vs Call by Reference' },
      ]},
      { title: '10. Recursion', topics: [
        { id: 'c-recursion', title: 'Recursive Programs (factorial, GCD, power, Fibonacci)' },
      ]},
      { title: '11. Storage Classes', topics: [
        { id: 'c-storage', title: 'auto, static, extern & register' },
      ]},
      { title: '12. User-Defined Datatypes', topics: [
        { id: 'c-struct', title: 'Structures (struct)' },
        { id: 'c-union-enum', title: 'Union, enum & typedef' },
      ]},
      { title: '13. Pointers', topics: [
        { id: 'c-pointer-basics', title: 'Pointer Types & Pointer Arithmetic' },
        { id: 'c-pointer-advanced', title: 'Array of Pointers, Pointer to Pointer' },
      ]},
      { title: '14. Dynamic Memory Allocation', topics: [
        { id: 'c-dma', title: 'malloc, calloc, realloc & free' },
      ]},
      { title: '15. File Handling', topics: [
        { id: 'c-files', title: 'File Concepts, Modes & I/O Functions' },
      ]},
      { title: '16. Others', topics: [
        { id: 'c-misc', title: 'Preprocessor Directives, const & Command-Line Args' },
      ]},
    ],
  },

  {
    id: 'python', title: 'Python Programming', shortTitle: 'Python', emoji: '🐍',
    logo: '/logos/python-logo.png',
    color: 'from-yellow-500 to-green-500', textColor: 'text-yellow-400',
    bgAccent: 'bg-yellow-500/10 border-yellow-500/20',
    description: 'From basics to advanced Python: OOP, file handling, generators, decorators, and more.',
    chapters: [
      { title: '1. Python Introduction', topics: [
        { id: 'py-intro', title: 'Intro, History, Features & First Program' },
      ]},
      { title: '2. Basic Syntax', topics: [
        { id: 'py-variables-types', title: 'Variables, Data Types & Type Casting' },
        { id: 'py-io-comments', title: 'Input/Output, Comments & Indentation' },
      ]},
      { title: '3. Operators', topics: [
        { id: 'py-operators', title: 'All Operators (Arithmetic, Comparison, Logical, Bitwise, Identity)' },
      ]},
      { title: '4. Control Flow', topics: [
        { id: 'py-if-else', title: 'if, elif, else' },
        { id: 'py-loops', title: 'for & while Loops' },
        { id: 'py-loop-control', title: 'break, continue & pass' },
      ]},
      { title: '5. Data Structures', topics: [
        { id: 'py-lists', title: 'Lists — Methods & Operations' },
        { id: 'py-tuples', title: 'Tuples' },
        { id: 'py-dicts', title: 'Dictionaries' },
        { id: 'py-sets-comp', title: 'Sets & Comprehensions' },
      ]},
      { title: '6. Functions', topics: [
        { id: 'py-functions', title: 'Functions, *args & **kwargs' },
        { id: 'py-lambda-closures', title: 'Lambda, Closures & Scope (LEGB)' },
        { id: 'py-decorators', title: 'Decorators' },
        { id: 'py-generators', title: 'Generators & yield' },
      ]},
      { title: '7. OOP in Python', topics: [
        { id: 'py-classes', title: 'Classes & Objects' },
        { id: 'py-inheritance', title: 'Inheritance & Polymorphism' },
        { id: 'py-encap-dunder', title: 'Encapsulation & Dunder Methods' },
      ]},
      { title: '8. File Handling', topics: [
        { id: 'py-files', title: 'File Modes, Reading/Writing & Context Manager' },
        { id: 'py-csv-json', title: 'CSV & JSON Handling' },
      ]},
      { title: '9. Exception Handling', topics: [
        { id: 'py-exceptions', title: 'try, except, finally & Custom Exceptions' },
      ]},
      { title: '10. Modules & Packages', topics: [
        { id: 'py-modules', title: 'import, Standard Library & pip' },
      ]},
      { title: '11. Advanced Topics', topics: [
        { id: 'py-iterators', title: 'Iterators, Context Managers & Threading Basics' },
        { id: 'py-regex', title: 'Regular Expressions (re module)' },
      ]},
    ],
  },

  {
    id: 'javascript', title: 'JavaScript', shortTitle: 'JS', emoji: '⚡',
    logo: '/logos/js-logo.png',
    color: 'from-amber-400 to-yellow-500', textColor: 'text-amber-400',
    bgAccent: 'bg-amber-400/10 border-amber-400/20',
    description: 'Core JS through modern ES6+: closures, async/await, DOM, prototypes, and the event loop.',
    chapters: [
      { title: '1. JS Introduction', topics: [
        { id: 'js-intro', title: 'Introduction, History & ES5 vs ES6+' },
      ]},
      { title: '2. Variables & Types', topics: [
        { id: 'js-var-let-const', title: 'var, let, const & Hoisting' },
        { id: 'js-datatypes-coercion', title: 'Data Types, Type Coercion & Conversion' },
      ]},
      { title: '3. Operators', topics: [
        { id: 'js-operators', title: 'Arithmetic, Comparison, Logical & Nullish Operators' },
      ]},
      { title: '4. Control Flow', topics: [
        { id: 'js-control-flow', title: 'if/else, switch, Loops (for, while, for-of, for-in)' },
      ]},
      { title: '5. Functions', topics: [
        { id: 'js-functions', title: 'Declarations, Expressions & Arrow Functions' },
        { id: 'js-closures', title: 'Closures, Scope & IIFE' },
        { id: 'js-hof', title: 'Higher-Order Functions (map, filter, reduce)' },
      ]},
      { title: '6. Objects & Prototypes', topics: [
        { id: 'js-objects', title: 'Objects, Property Descriptors & Destructuring' },
        { id: 'js-prototype', title: 'Prototype Chain & ES6 Classes' },
      ]},
      { title: '7. Arrays', topics: [
        { id: 'js-arrays', title: 'Array Methods (map, filter, find, flat, sort, reduce)' },
      ]},
      { title: '8. Asynchronous JS', topics: [
        { id: 'js-event-loop', title: 'Event Loop, Call Stack & Task Queue' },
        { id: 'js-promises', title: 'Promises (.then, .catch, Promise.all)' },
        { id: 'js-async-await', title: 'async/await & fetch API' },
      ]},
      { title: '9. DOM Manipulation', topics: [
        { id: 'js-dom', title: 'DOM Selection & Modification' },
        { id: 'js-events', title: 'Events, Listeners & Event Delegation' },
      ]},
      { title: '10. Modern JS Features', topics: [
        { id: 'js-modules', title: 'ES6 Modules, Symbol, Map & Set' },
        { id: 'js-generators-proxy', title: 'Generators, Iterators & Proxy' },
      ]},
    ],
  },

  {
    id: 'html', title: 'HTML', shortTitle: 'HTML', emoji: '🌐',
    logo: '/logos/html-logo.png',
    color: 'from-orange-500 to-red-500', textColor: 'text-orange-400',
    bgAccent: 'bg-orange-500/10 border-orange-500/20',
    description: 'From basic tags to HTML5 semantics, forms, accessibility, and multimedia elements.',
    chapters: [
      { title: '1. Introduction', topics: [
        { id: 'html-intro', title: 'What is HTML, Document Structure & Editors' },
      ]},
      { title: '2. Basic Tags & Text', topics: [
        { id: 'html-text-tags', title: 'Headings, Paragraphs, Formatting & Comments' },
      ]},
      { title: '3. Links & Media', topics: [
        { id: 'html-links', title: 'Anchor Tags & Hyperlinks' },
        { id: 'html-images', title: 'Images (img, src, alt)' },
        { id: 'html-audio-video', title: 'Audio & Video Tags (HTML5)' },
      ]},
      { title: '4. Lists & Tables', topics: [
        { id: 'html-lists-tables', title: 'Lists (ol, ul, dl) & Tables (tr, td, colspan)' },
      ]},
      { title: '5. Forms', topics: [
        { id: 'html-forms', title: 'Form Basics, Input Types & Validation' },
        { id: 'html-form-elements', title: 'Select, Textarea, Button & Label' },
      ]},
      { title: '6. HTML5 Semantics', topics: [
        { id: 'html-semantic', title: 'header, nav, main, section, article, aside, footer' },
        { id: 'html-semantic2', title: 'figure, details, time, mark, progress & meter' },
      ]},
      { title: '7. Multimedia & Embedding', topics: [
        { id: 'html-embed', title: 'iframes, canvas & SVG Basics' },
      ]},
      { title: '8. Accessibility & Meta', topics: [
        { id: 'html-accessibility', title: 'ARIA Roles, tabindex & Semantic Accessibility' },
        { id: 'html-meta', title: 'meta tags, viewport, og tags & Linking Resources' },
      ]},
    ],
  },

  {
    id: 'css', title: 'CSS', shortTitle: 'CSS', emoji: '🎨',
    logo: '/logos/css-logo.png',
    color: 'from-pink-500 to-purple-600', textColor: 'text-pink-400',
    bgAccent: 'bg-pink-500/10 border-pink-500/20',
    description: 'Style the web: selectors, box model, flexbox, grid, animations, and responsive design.',
    chapters: [
      { title: '1. CSS Introduction', topics: [
        { id: 'css-intro', title: 'CSS Types, Cascade, Specificity & Inheritance' },
      ]},
      { title: '2. Selectors', topics: [
        { id: 'css-selectors-basic', title: 'Basic & Combinator Selectors' },
        { id: 'css-pseudo', title: 'Pseudo-classes, Pseudo-elements & Attribute Selectors' },
      ]},
      { title: '3. Box Model', topics: [
        { id: 'css-box-model', title: 'margin, padding, border, box-sizing & display' },
      ]},
      { title: '4. Flexbox', topics: [
        { id: 'css-flex-container', title: 'Flex Container — direction, wrap & alignment' },
        { id: 'css-flex-items', title: 'flex-grow, flex-shrink, flex-basis & align-self' },
      ]},
      { title: '5. CSS Grid', topics: [
        { id: 'css-grid-basics', title: 'Grid Template, gap & fr Unit' },
        { id: 'css-grid-placement', title: 'Grid Item Placement & Named Areas' },
      ]},
      { title: '6. Positioning', topics: [
        { id: 'css-position', title: 'static, relative, absolute, fixed, sticky & z-index' },
      ]},
      { title: '7. Typography & Colors', topics: [
        { id: 'css-typography', title: 'font-family, size, weight, color & text properties' },
      ]},
      { title: '8. Responsive Design', topics: [
        { id: 'css-media-queries', title: 'Media Queries, Breakpoints & Mobile-First' },
        { id: 'css-units', title: 'CSS Units (px, em, rem, vw, vh, %)' },
      ]},
      { title: '9. Animations & Transitions', topics: [
        { id: 'css-transitions', title: 'transition & transform' },
        { id: 'css-animations', title: '@keyframes & animation properties' },
      ]},
      { title: '10. Modern CSS', topics: [
        { id: 'css-variables', title: 'CSS Custom Properties (--variables) & calc()' },
        { id: 'css-modern', title: 'Container Queries, @layer & filter' },
      ]},
    ],
  },

  {
    id: 'python-dsa', title: 'Python DSA', shortTitle: 'DSA', emoji: '🧠',
    logo: '/logos/dsa-logo.png',
    color: 'from-violet-500 to-indigo-600', textColor: 'text-violet-400',
    bgAccent: 'bg-violet-500/10 border-violet-500/20',
    description: 'Data structures and algorithms in Python: arrays, trees, graphs, sorting, and complexity.',
    chapters: [
      { title: '1. Complexity Analysis', topics: [
        { id: 'dsa-complexity', title: 'Big-O, Omega, Theta — Time & Space Complexity' },
      ]},
      { title: '2. Arrays & Strings', topics: [
        { id: 'dsa-arrays', title: 'Array Operations & Complexity' },
        { id: 'dsa-two-pointer-sliding', title: 'Two-Pointer & Sliding Window Techniques' },
      ]},
      { title: '3. Linked Lists', topics: [
        { id: 'dsa-linked-list', title: 'Singly & Doubly Linked Lists' },
        { id: 'dsa-ll-problems', title: 'Linked List Problems (cycle, reverse, merge)' },
      ]},
      { title: '4. Stacks & Queues', topics: [
        { id: 'dsa-stack', title: 'Stack (LIFO) — Operations & Applications' },
        { id: 'dsa-queue', title: 'Queue, Deque & Priority Queue' },
      ]},
      { title: '5. Hashing', topics: [
        { id: 'dsa-hashing', title: 'Hash Maps, Hash Sets & Collision Resolution' },
      ]},
      { title: '6. Trees', topics: [
        { id: 'dsa-binary-tree', title: 'Binary Tree Traversals (in, pre, post, level)' },
        { id: 'dsa-bst', title: 'Binary Search Tree — Operations & Balancing' },
        { id: 'dsa-heap-trie', title: 'Heaps & Trie (Prefix Tree)' },
      ]},
      { title: '7. Graphs', topics: [
        { id: 'dsa-graph-bfs-dfs', title: 'Graph Representation, BFS & DFS' },
        { id: 'dsa-graph-advanced', title: "Dijkstra's, Bellman-Ford & Topological Sort" },
      ]},
      { title: '8. Sorting Algorithms', topics: [
        { id: 'dsa-basic-sorts', title: 'Bubble, Selection & Insertion Sort' },
        { id: 'dsa-advanced-sorts', title: 'Merge Sort, Quick Sort & Heap Sort' },
      ]},
      { title: '9. Searching', topics: [
        { id: 'dsa-searching', title: 'Linear Search & Binary Search Variants' },
      ]},
      { title: '10. Dynamic Programming', topics: [
        { id: 'dsa-dp-intro', title: 'Memoization vs Tabulation' },
        { id: 'dsa-dp-classic', title: 'Classic DP Problems (Knapsack, LCS, LIS)' },
      ]},
      { title: '11. Greedy & Backtracking', topics: [
        { id: 'dsa-greedy', title: 'Greedy Strategy & Classic Problems' },
        { id: 'dsa-backtracking', title: 'Backtracking (N-Queens, Subsets, Permutations)' },
      ]},
    ],
  },
];
