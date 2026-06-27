import React, { useState } from 'react';
import {
  Award, RotateCcw, Home, Download, BookOpen, ThumbsUp,
  Loader, CheckCircle2, XCircle, ChevronDown, ChevronUp, Eye,
  TrendingUp, AlertTriangle, Star, Target, ArrowRight
} from 'lucide-react';
import { Radar } from 'react-chartjs-2';
import jsPDF from 'jspdf';
import {
  Chart as ChartJS, RadialLinearScale, PointElement,
  LineElement, Filler, Tooltip, Legend,
} from 'chart.js';
import CodeHighlighter from './CodeHighlighter';
import { useTheme } from '../App';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

// ── grade helper ──────────────────────────────────────────────────────────────
function grade(pct) {
  if (pct === 100) return { title: 'Master Class', color: 'text-indigo-400', bar: 'from-indigo-400 to-purple-500' };
  if (pct >= 80)  return { title: 'Proficient',   color: 'text-emerald-400', bar: 'from-emerald-400 to-teal-500' };
  if (pct >= 50)  return { title: 'Competent',    color: 'text-amber-400',   bar: 'from-amber-400 to-orange-500' };
  return             { title: 'Needs Focus',       color: 'text-rose-400',    bar: 'from-rose-400 to-pink-500' };
}

// ── Detect language from topic id prefix ─────────────────────────────────────
function detectLanguage(topicId) {
  if (!topicId) return 'general';
  if (topicId.startsWith('c-'))    return 'c';
  if (topicId.startsWith('py-'))   return 'python';
  if (topicId.startsWith('js-'))   return 'javascript';
  if (topicId.startsWith('html-')) return 'html';
  if (topicId.startsWith('css-'))  return 'css';
  if (topicId.startsWith('dsa-'))  return 'dsa';
  return 'general';
}

// ── Smart topic-aware recommendations ────────────────────────────────────────
function buildRecommendations(topicId, topicTitle, catStats, pct) {
  const lang = detectLanguage(topicId);
  const recs = [];

  // Helper: check if a category is weak (< 60% score)
  const weak = (cat) => {
    const s = catStats[cat];
    if (!s || s.total === 0) return false;
    return (s.correct / s.total) < 0.6;
  };
  const moderate = (cat) => {
    const s = catStats[cat];
    if (!s || s.total === 0) return false;
    const r = s.correct / s.total;
    return r >= 0.6 && r < 0.8;
  };

  // ── Language-specific + category-specific advice ──────────────────────────
  const langRecs = {
    c: {
      syntax: {
        title: '📘 Review C Syntax Fundamentals',
        desc: `You struggled with syntax rules in "${topicTitle}". Focus on: C data types & their sizes, printf/scanf format specifiers, correct header inclusions, and the exact grammar of declarations (e.g., int *ptr vs int* ptr). Practice writing 5-10 small programs from scratch without IDE hints.`,
        next: 'Try: C Variables & Data Types → C Operators → C Control Structures'
      },
      logic: {
        title: '🔄 Strengthen C Control Flow',
        desc: `Loop and logic questions tripped you up. In C, trace every loop iteration on paper. Key areas: for/while/do-while exit conditions, break vs continue vs goto, nested loop complexity, and bitwise operations in conditions. Draw execution flowcharts for complex conditionals.`,
        next: 'Try: C for & while Loops → C do-while & Jump → C if/switch Statements'
      },
      ds: {
        title: '🧩 Master C Pointers & Memory',
        desc: `Data structures & pointers are weak. C memory management is crucial: understand stack vs heap, pointer arithmetic, malloc/free lifecycle, struct vs typedef struct, and linked list traversal. Draw memory diagrams for every pointer operation.`,
        next: 'Try: C Pointers → C Structs & Unions → C Dynamic Memory'
      },
      bigo: {
        title: '⏱️ Analyse C Algorithm Complexity',
        desc: `Work on Big-O analysis for C algorithms. Count operations inside nested loops, understand array traversal O(n) vs binary search O(log n). Practice calculating the complexity of sorting algorithms (bubble = O(n²), merge = O(n log n)) step by step.`,
        next: 'Try: C Recursion → C 1D & 2D Arrays → C Sorting Algorithms'
      }
    },
    python: {
      syntax: {
        title: '🐍 Brush Up Python Syntax',
        desc: `You had syntax issues in "${topicTitle}". Python's indentation-based blocks, f-strings, comprehensions, and decorator syntax can be tricky. Review: correct use of colons, type conversion (int/str/float/bool), walrus operator :=, and proper method chaining. Write 10 small Python scripts.`,
        next: 'Try: Python Variables & Data Types → Python Functions → Python OOP Basics'
      },
      logic: {
        title: '🔁 Deepen Python Logic & Loops',
        desc: `Your loop/logic performance needs work. Focus on Python-specific control flow: list/dict/set comprehensions, generator expressions, for-else and while-else clauses, unpacking in loops, and enumerate/zip patterns. Trace through recursive function calls step by step.`,
        next: 'Try: Python Loops & Control Flow → Python Functions → Python Generators'
      },
      ds: {
        title: '📦 Strengthen Python Data Structures',
        desc: `You need more practice with Python built-in data structures. Master: list vs tuple vs set vs dict differences, when to use each, dict comprehensions, defaultdict, Counter, deque from collections, and slicing syntax (arr[::2], arr[::-1]).`,
        next: 'Try: Python Lists & Tuples → Python Dicts & Sets → Python Collections Module'
      },
      bigo: {
        title: '⚡ Work on Algorithmic Thinking',
        desc: `Big-O questions were challenging. Understand: why list append is O(1) amortized, dict lookup O(1) vs list search O(n), sorting O(n log n), and how recursion adds O(n) stack space. Use Python's timeit to experimentally verify complexity for small programs.`,
        next: 'Try: Python DSA → Sorting Algorithms → Recursion & Memoization'
      }
    },
    javascript: {
      syntax: {
        title: '🌐 Review JavaScript Syntax & APIs',
        desc: `You had syntax accuracy issues in "${topicTitle}". Key JS syntax to review: var/let/const scoping, arrow functions vs regular functions (this binding), template literals, optional chaining (?.), nullish coalescing (??), and destructuring. Read MDN docs for each operator you missed.`,
        next: 'Try: JS Variables & Scope → JS Functions → JS ES6+ Features'
      },
      logic: {
        title: '🔄 Master JS Async & Event Loop',
        desc: `JavaScript's unique event loop, Promises, async/await, and closure behaviour are common pitfalls. Trace call stack + microtask queue execution for Promise chains. Understand: when callbacks fire, how setTimeout(fn, 0) works, and why closures capture references not values.`,
        next: 'Try: JS Closures → JS Promises & Async → JS Event Loop'
      },
      ds: {
        title: '🏗️ Strengthen JS Data Structures',
        desc: `Work on JS object and array manipulation: shallow vs deep clone, Map vs Object, Set operations, prototype chain and inheritance, WeakMap/WeakRef for memory management, and efficient array methods (reduce, flatMap, filter chaining) without mutation.`,
        next: 'Try: JS Arrays & Methods → JS Objects & Prototypes → JS Map & Set'
      },
      bigo: {
        title: '📊 Improve JS Performance Thinking',
        desc: `Big-O in JS: understand why arr.includes() is O(n) vs Set.has() O(1), why sorting is O(n log n), and generator functions give O(1) space. Practice identifying the bottleneck in interview-style JS coding problems and propose optimised solutions.`,
        next: 'Try: JS Generators → JS Proxy & Reflect → JS Advanced Patterns'
      }
    },
    html: {
      syntax: {
        title: '🏷️ Review HTML Tags & Attributes',
        desc: `Syntax accuracy was low in "${topicTitle}". Revisit: correct attribute names (href vs src, alt vs title), void elements that don't need closing tags (br, img, input), Boolean attributes (required, disabled, checked), and the difference between class vs id usage.`,
        next: 'Try: HTML Text Tags → HTML Links & Images → HTML Forms'
      },
      logic: {
        title: '🧠 Understand HTML Document Flow',
        desc: `Focus on how browsers parse and render HTML: DOM construction order, how scripts block rendering (defer/async), how link preload works, and how invalid HTML is handled by browsers. Study the critical rendering path and what triggers reflow/repaint.`,
        next: 'Try: HTML Meta & SEO → HTML Accessibility → HTML Embed & Media'
      },
      ds: {
        title: '🏛️ Learn HTML Structure & Semantics',
        desc: `Master semantic HTML elements: when to use article vs section vs div, nav vs menu, figure vs picture. Understand ARIA roles and why they matter for accessibility. Study HTML landmark elements and how they map to ARIA roles for screen reader users.`,
        next: 'Try: HTML Semantic Elements → HTML Accessibility (ARIA) → HTML Forms Advanced'
      },
      bigo: {
        title: '⚡ Improve HTML Performance Knowledge',
        desc: `Learn HTML performance techniques: lazy loading images (loading="lazy"), async/defer script loading, responsive images with srcset and sizes, using preconnect/prefetch link hints, and the impact of excessive DOM depth on rendering speed.`,
        next: 'Try: HTML Meta Tags → HTML Images & Media → HTML Embed Elements'
      }
    },
    css: {
      syntax: {
        title: '🎨 Strengthen CSS Property Knowledge',
        desc: `You had syntax accuracy issues in "${topicTitle}". Review core CSS properties: the exact shorthand order for margin/padding/border, how flexbox justify-content vs align-items differ, what box-sizing: border-box changes, and CSS custom property (--var) syntax. Build 3-5 UI components from scratch.`,
        next: 'Try: CSS Box Model → CSS Flexbox → CSS Grid Basics'
      },
      logic: {
        title: '🧮 Master CSS Layout Logic',
        desc: `Layout logic was challenging. Understand: how the normal flow works, block formatting context, stacking contexts and z-index, how flex-grow/flex-shrink/flex-basis work together, grid line numbering and auto-placement algorithm. Debug layouts in browser DevTools.`,
        next: 'Try: CSS Flexbox Items → CSS Grid Placement → CSS Positioning'
      },
      ds: {
        title: '🏗️ Learn CSS Architecture',
        desc: `Deepen knowledge of CSS specificity, the cascade algorithm, and inheritance chains. Study CSS custom properties (variables) and how they cascade, CSS layers (@layer), and the difference between display: none, visibility: hidden, and opacity: 0 in terms of layout impact.`,
        next: 'Try: CSS Selectors & Specificity → CSS Variables & calc() → CSS Modern Features'
      },
      bigo: {
        title: '⚡ Study CSS Performance',
        desc: `For CSS performance: understand which properties trigger layout (width, margin), paint (color, background), or only composite (transform, opacity). Learn why transform animations are GPU-accelerated, what will-change does, and how to use CSS containment for performance.`,
        next: 'Try: CSS Transitions & Animations → CSS Media Queries → CSS Modern Features'
      }
    },
    dsa: {
      syntax: {
        title: '🐍 Review Python DSA Syntax',
        desc: `Syntax issues affected your "${topicTitle}" score. Ensure you can write DSA code correctly in Python: proper class/node definitions, using deque from collections, heapq module syntax (heappush/heappop), and defaultdict patterns for graph adjacency lists.`,
        next: 'Try: Python collections module → heapq → Graph representations in Python'
      },
      logic: {
        title: '🔁 Strengthen Algorithmic Logic',
        desc: `Core algorithm logic needs work in "${topicTitle}". Practice tracing algorithms step-by-step on paper: follow each pointer assignment in linked list reversal, trace two-pointer movement on arrays, and draw recursion trees for divide-and-conquer algorithms. Understand loop invariants.`,
        next: 'Try: Two Pointer & Sliding Window → Recursion & Backtracking → DP Patterns'
      },
      ds: {
        title: '📦 Deep Dive into Data Structures',
        desc: `Data structure concepts were weak. Study: when to use a heap vs BST vs hash map, how Trie nodes are structured, why doubly-linked lists enable O(1) deletion, and the internal workings of Python's dict (open addressing/hash table). Implement each data structure from scratch.`,
        next: 'Try: Linked Lists → Stack & Queue → Hash Maps → Heap & Trie'
      },
      bigo: {
        title: '⏱️ Master Big-O Analysis',
        desc: `Time/space complexity analysis was challenging. Practice deriving Big-O from scratch: count elementary operations, identify dominant terms, understand amortized analysis (why list.append is O(1)). Compare algorithms: Dijkstra O((V+E)log V) vs Bellman-Ford O(VE). Draw complexity curves.`,
        next: 'Try: Sorting Algorithms → Graph Algorithms → DP Complexity Analysis'
      }
    },
    general: {
      syntax: {
        title: '📖 Review Syntax & Rules',
        desc: `Syntax accuracy needs improvement. Revisit the official documentation for the topic, focus on exact syntax rules, and practice writing small code snippets from memory. Use flashcards for tricky syntax patterns you keep forgetting.`,
        next: 'Review the topic documentation and write more practice code'
      },
      logic: {
        title: '🔄 Improve Logic & Reasoning',
        desc: `Logic and execution flow questions tripped you up. Practice tracing code execution step by step on paper. Draw flowcharts for complex conditions and use debugging tools to verify your mental model of how the code runs.`,
        next: 'Practice tracing code execution manually before running it'
      },
      ds: {
        title: '🏗️ Strengthen Data Structure Knowledge',
        desc: `Data structure and pointer concepts need work. Implement each data structure from scratch, draw memory diagrams, and understand the time/space trade-offs. Focus on when to use each structure based on the access patterns of the problem.`,
        next: 'Implement common data structures from scratch'
      },
      bigo: {
        title: '⏱️ Work on Complexity Analysis',
        desc: `Big-O analysis was challenging. Practice counting operations in algorithms, identify nested loop patterns, and compare the complexity of different approaches to the same problem. Use visualisation tools to see how runtime grows with input size.`,
        next: 'Analyse the complexity of 5 common algorithms in this topic'
      }
    }
  };

  const langAdvice = langRecs[lang] || langRecs.general;

  // Add recs based on weak categories
  if (weak('Syntax Accuracy'))           recs.push({ ...langAdvice.syntax,  priority: 'high' });
  if (weak('Logic & Loop Control'))      recs.push({ ...langAdvice.logic,   priority: 'high' });
  if (weak('Data Structures/Pointers')) recs.push({ ...langAdvice.ds,      priority: 'high' });
  if (weak('Time Complexity (Big O)'))  recs.push({ ...langAdvice.bigo,    priority: 'high' });

  // Add moderate-performance tips
  if (!recs.length) {
    if (moderate('Syntax Accuracy'))           recs.push({ ...langAdvice.syntax,  priority: 'medium' });
    if (moderate('Logic & Loop Control'))      recs.push({ ...langAdvice.logic,   priority: 'medium' });
    if (moderate('Data Structures/Pointers')) recs.push({ ...langAdvice.ds,      priority: 'medium' });
    if (moderate('Time Complexity (Big O)'))  recs.push({ ...langAdvice.bigo,    priority: 'medium' });
  }

  // Perfect or near-perfect
  if (!recs.length && pct >= 80) {
    recs.push({
      title: pct === 100 ? '🏆 Perfect Score — You\'re a Master!' : '🌟 Excellent Work!',
      desc: pct === 100
        ? `Outstanding! You answered every question correctly in "${topicTitle}". You have demonstrated mastery of this topic. Challenge yourself with a more advanced topic, or try explaining these concepts to a peer (the best way to solidify knowledge).`
        : `Great performance in "${topicTitle}" with ${pct}%! You clearly understand the core concepts. Review the questions you missed in the Answer Review tab, then move on to a related advanced topic to push your understanding further.`,
      next: 'Try the next chapter or a harder topic in this language',
      priority: 'success'
    });
  }

  // Fallback if no categories matched (all had 0 questions in that cat)
  if (!recs.length) {
    recs.push({
      title: '📚 Keep Practising',
      desc: `Your score of ${pct}% in "${topicTitle}" shows you are on the right track. Review the explanations for questions you missed in the Answer Review tab, and revisit the official documentation for the core concepts covered in this topic.`,
      next: 'Review missed questions and check their explanations',
      priority: 'medium'
    });
  }

  return recs;
}

// ── Pure jsPDF report generator ───────────────────────────────────────────────
function buildPDF({ quiz, correct, totalQ, pct, fb, catStats, chartLabels, recs, secsSpent }) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210;
  const margin = 16;
  const contentW = W - margin * 2;
  let y = 0;

  const text = (str, x, yy, opts = {}) => { pdf.text(str, x, yy, opts); return yy; };
  const line = (x1, yy, x2) => { pdf.line(x1, yy, x2, yy); return yy; };

  // Top bar
  pdf.setFillColor(99, 102, 241);
  pdf.rect(0, 0, W, 6, 'F');
  y = 16;

  // Header
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(22); pdf.setTextColor(15, 23, 42);
  text('CodeEval', margin, y);
  pdf.setFont('helvetica', 'normal'); pdf.setFontSize(10); pdf.setTextColor(100, 116, 139);
  text('CS & Programming Assessment Hub', margin, y + 7);
  pdf.setFontSize(8);
  text('Generated: ' + new Date().toLocaleDateString('en-IN', { dateStyle: 'long' }), W - margin, y, { align: 'right' });
  text('Built for Digital Heroes — digitalheroesco.com', W - margin, y + 6, { align: 'right' });

  y += 16;
  pdf.setDrawColor(226, 232, 240); line(margin, y, W - margin); y += 8;

  // Summary banner
  pdf.setFillColor(248, 250, 252);
  pdf.roundedRect(margin, y, contentW, 30, 3, 3, 'F');
  pdf.setDrawColor(226, 232, 240);
  pdf.roundedRect(margin, y, contentW, 30, 3, 3, 'D');
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(100, 116, 139);
  text('TOPIC', margin + 4, y + 8); text('SCORE', margin + 70, y + 8);
  text('STATUS', margin + 110, y + 8); text('TIME SPENT', margin + 150, y + 8);
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(11); pdf.setTextColor(15, 23, 42);
  const topicText = pdf.splitTextToSize(quiz.title, 60);
  pdf.text(topicText, margin + 4, y + 16);
  text(`${correct}/${totalQ}  (${pct}%)`, margin + 70, y + 16);
  if (pct >= 80) pdf.setTextColor(16, 185, 129);
  else if (pct >= 50) pdf.setTextColor(245, 158, 11);
  else pdf.setTextColor(239, 68, 68);
  text(fb.title, margin + 110, y + 16);
  pdf.setTextColor(15, 23, 42);
  text(`${Math.floor(secsSpent / 60)}m ${secsSpent % 60}s`, margin + 150, y + 16);
  y += 38;

  // Skill breakdown
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(10); pdf.setTextColor(15, 23, 42);
  text('Skill Dimension Breakdown', margin, y); y += 6;
  pdf.setFillColor(99, 102, 241);
  pdf.rect(margin, y, contentW, 7, 'F');
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(255, 255, 255);
  text('Category', margin + 3, y + 5); text('Correct', margin + 100, y + 5);
  text('Total', margin + 125, y + 5); text('Score', margin + 155, y + 5);
  y += 7;

  chartLabels.forEach((lbl, i) => {
    const stat = catStats[lbl];
    if (!stat || stat.total === 0) return;
    const p = Math.round((stat.correct / stat.total) * 100);
    const rowH = 8;
    pdf.setFillColor(i % 2 === 0 ? 248 : 255, i % 2 === 0 ? 250 : 255, i % 2 === 0 ? 252 : 255);
    pdf.rect(margin, y, contentW, rowH, 'F');
    pdf.setDrawColor(226, 232, 240); pdf.rect(margin, y, contentW, rowH, 'D');
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(30, 41, 59);
    text(lbl, margin + 3, y + 5.5); text(String(stat.correct), margin + 100, y + 5.5);
    text(String(stat.total), margin + 125, y + 5.5);
    if (p >= 80) pdf.setTextColor(16, 185, 129);
    else if (p >= 50) pdf.setTextColor(245, 158, 11);
    else pdf.setTextColor(239, 68, 68);
    pdf.setFont('helvetica', 'bold');
    text(`${p}%`, margin + 155, y + 5.5);
    pdf.setFont('helvetica', 'normal'); pdf.setTextColor(30, 41, 59);
    y += rowH;
  });

  y += 10;

  // Recommendations
  pdf.setFont('helvetica', 'bold'); pdf.setFontSize(10); pdf.setTextColor(15, 23, 42);
  text('Study Recommendations', margin, y); y += 6;

  recs.forEach((rec) => {
    const descLines = pdf.splitTextToSize(rec.desc, contentW - 16);
    const nextLines = rec.next ? pdf.splitTextToSize('Next: ' + rec.next, contentW - 16) : [];
    const blockH = 6 + descLines.length * 4.5 + (nextLines.length ? nextLines.length * 4.5 + 2 : 0) + 4;
    if (y + blockH > 275) { pdf.addPage(); y = 16; }
    const bgColor = rec.priority === 'success' ? [236, 253, 245] : rec.priority === 'high' ? [254, 242, 242] : [238, 242, 255];
    const accentColor = rec.priority === 'success' ? [16, 185, 129] : rec.priority === 'high' ? [239, 68, 68] : [99, 102, 241];
    pdf.setFillColor(...bgColor); pdf.roundedRect(margin, y, contentW, blockH, 2, 2, 'F');
    pdf.setFillColor(...accentColor); pdf.rect(margin, y, 3, blockH, 'F');
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(9); pdf.setTextColor(...accentColor);
    text(rec.title, margin + 6, y + 5.5);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(8); pdf.setTextColor(71, 85, 105);
    pdf.text(descLines, margin + 6, y + 11);
    if (nextLines.length) {
      const nextY = y + 11 + descLines.length * 4.5 + 2;
      pdf.setFont('helvetica', 'bolditalic'); pdf.setTextColor(...accentColor);
      pdf.text(nextLines, margin + 6, nextY);
    }
    y += blockH + 4;
  });

  // Footer
  const pageCount = pdf.internal.getNumberOfPages();
  for (let p = 1; p <= pageCount; p++) {
    pdf.setPage(p);
    const footerY = 285;
    pdf.setDrawColor(226, 232, 240); line(margin, footerY, W - margin);
    pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7); pdf.setTextColor(148, 163, 184);
    text(`Developer: Nehal — afsarnehal786@gmail.com`, margin, footerY + 5);
    text(`Page ${p} of ${pageCount}`, W - margin, footerY + 5, { align: 'right' });
  }

  return pdf;
}

// ─────────────────────────────────────────────────────────────────────────────
export default function Analytics({ quiz, answers, timeSpent, onRetake, onGoHome }) {
  const { dark } = useTheme();
  const [downloading, setDownloading] = useState(false);
  const [pdfError, setPdfError]       = useState('');
  const [activeTab, setActiveTab]     = useState('overview');
  const [expanded, setExpanded]       = useState({});

  // ── Compute stats dynamically from actual quiz questions ──────────────────
  const totalQ  = quiz.questions.length;
  let correct   = 0;

  // Build catStats from ONLY the categories that appear in this quiz
  const catStats = {};
  quiz.questions.forEach(q => {
    const isOk = answers[q.id] === q.correctIndex;
    if (isOk) correct++;
    const cat = q.category || 'General';
    if (!catStats[cat]) catStats[cat] = { correct: 0, total: 0 };
    catStats[cat].total++;
    if (isOk) catStats[cat].correct++;
  });

  const pct        = Math.round((correct / totalQ) * 100);
  const fb         = grade(pct);
  const secsSpent  = quiz.durationMinutes * 60 - timeSpent;

  // Chart: only categories with actual questions in this quiz
  const chartLabels = Object.keys(catStats);
  const chartVals   = chartLabels.map(l => Math.round((catStats[l].correct / catStats[l].total) * 100));

  // Build smart recommendations
  const recs = buildRecommendations(quiz.id, quiz.title, catStats, pct);

  // Code language for syntax highlighting in review
  const langMap = { c: 'c', python: 'python', javascript: 'javascript', html: 'html', css: 'css', dsa: 'python' };
  const lang    = langMap[detectLanguage(quiz.id)] || 'javascript';

  // ── Radar chart config ────────────────────────────────────────────────────
  const radarData = {
    labels: chartLabels,
    datasets: [{
      label: 'Your Score (%)',
      data: chartVals,
      backgroundColor: 'rgba(99,102,241,0.18)',
      borderColor: '#6366F1',
      borderWidth: 2,
      pointBackgroundColor: chartVals.map(v =>
        v >= 80 ? '#10B981' : v >= 50 ? '#F59E0B' : '#EF4444'
      ),
      pointBorderColor: '#fff',
      pointRadius: 5,
      pointHoverRadius: 7,
    }],
  };

  const radarOpts = {
    scales: {
      r: {
        angleLines: { color: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)' },
        grid:       { color: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)' },
        pointLabels: {
          color: dark ? '#94A3B8' : '#475569',
          font: { family: 'Inter', size: 11, weight: 'bold' },
        },
        ticks: {
          backdropColor: 'transparent',
          color: dark ? '#64748B' : '#94A3B8',
          font: { size: 9 },
          stepSize: 25,
          showLabelBackdrop: false,
        },
        min: 0, max: 100, beginAtZero: true,
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => {
            const v = ctx.raw;
            const status = v >= 80 ? '✅ Strong' : v >= 50 ? '⚠️ Moderate' : '❌ Weak';
            return ` ${status}  •  ${v}%`;
          },
        },
        backgroundColor: dark ? '#1E293B' : '#fff',
        titleColor: dark ? '#E2E8F0' : '#1E293B',
        bodyColor: dark ? '#94A3B8' : '#64748B',
        borderColor: dark ? '#334155' : '#E2E8F0',
        borderWidth: 1,
      },
    },
    maintainAspectRatio: false,
  };

  // ── Category score bar rows (below chart) ────────────────────────────────
  const catRows = chartLabels.map(lbl => {
    const s   = catStats[lbl];
    const p   = Math.round((s.correct / s.total) * 100);
    const col = p >= 80 ? 'from-emerald-500 to-teal-500' : p >= 50 ? 'from-amber-500 to-orange-500' : 'from-rose-500 to-pink-500';
    const tc  = p >= 80 ? 'text-emerald-400' : p >= 50 ? 'text-amber-400' : 'text-rose-400';
    return { lbl, correct: s.correct, total: s.total, p, col, tc };
  });

  // ── PDF download ─────────────────────────────────────────────────────────
  const handleDownloadPDF = () => {
    setPdfError('');
    setDownloading(true);
    try {
      const pdf = buildPDF({ quiz, correct, totalQ, pct, fb, catStats, chartLabels, recs, secsSpent });
      pdf.save(`CodeEval_Report_${quiz.id}_${Date.now()}.pdf`);
    } catch (err) {
      console.error('PDF error:', err);
      setPdfError('Could not generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  // ── theme helpers ─────────────────────────────────────────────────────────
  const card    = dark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200';
  const mutedTx = dark ? 'text-slate-400' : 'text-slate-500';
  const mainTx  = dark ? 'text-slate-100' : 'text-slate-800';
  const divider = dark ? 'border-slate-800' : 'border-slate-200';
  const tabInact = dark
    ? 'text-slate-400 border-transparent hover:text-slate-200 hover:border-slate-600'
    : 'text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-300';
  const tabAct = 'text-indigo-400 border-indigo-500';

  // Priority icon + colours for recommendation cards
  const recStyle = (priority) => {
    if (priority === 'success') return {
      bg: dark ? 'bg-emerald-950/30 border-emerald-500/25' : 'bg-emerald-50 border-emerald-200',
      icon: <Star className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />,
      badge: 'bg-emerald-500/15 text-emerald-400',
      badgeText: 'Excellent',
      accentBar: 'bg-emerald-500',
    };
    if (priority === 'high') return {
      bg: dark ? 'bg-rose-950/25 border-rose-500/20' : 'bg-rose-50 border-rose-200',
      icon: <AlertTriangle className="h-5 w-5 text-rose-400 flex-shrink-0 mt-0.5" />,
      badge: 'bg-rose-500/15 text-rose-400',
      badgeText: 'Priority',
      accentBar: 'bg-rose-500',
    };
    return {
      bg: dark ? 'bg-amber-950/20 border-amber-500/20' : 'bg-amber-50 border-amber-200',
      icon: <Target className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />,
      badge: 'bg-amber-500/15 text-amber-400',
      badgeText: 'Improve',
      accentBar: 'bg-amber-500',
    };
  };

  return (
    <div className="py-6 max-w-6xl mx-auto animate-fade-in">

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-8">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-widest ${mutedTx}`}>Assessment Completed</p>
          <h1 className={`text-3xl font-extrabold tracking-tight mt-1 ${mainTx}`}>
            Performance <span className="text-indigo-400">Diagnostics</span>
          </h1>
          <p className={`text-xs mt-1 ${mutedTx}`}>
            Topic: <span className="text-indigo-400 font-semibold">{quiz.title}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button onClick={onRetake} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${dark ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600' : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-400'}`}>
            <RotateCcw className="h-3.5 w-3.5" /> Retake
          </button>
          <button onClick={onGoHome} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${dark ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-slate-600' : 'bg-slate-100 border-slate-300 text-slate-600 hover:text-slate-900 hover:border-slate-400'}`}>
            <Home className="h-3.5 w-3.5" /> Topic List
          </button>
          <button onClick={handleDownloadPDF} disabled={downloading} className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer shadow-lg shadow-indigo-600/20">
            {downloading ? <><Loader className="h-3.5 w-3.5 animate-spin" /> Generating...</> : <><Download className="h-3.5 w-3.5" /> Download Report Card</>}
          </button>
        </div>
      </div>

      {pdfError && (
        <div className="mb-4 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-4 py-2">
          ⚠️ {pdfError}
        </div>
      )}

      {/* ── Tabs ────────────────────────────────────────────────────────── */}
      <div className={`flex border-b ${divider} mb-8 gap-6`}>
        {[['overview', 'Overview'], ['review', 'Answer Review']].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setActiveTab(val)}
            className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${activeTab === val ? tabAct : tabInact}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          TAB: OVERVIEW
      ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'overview' && (
        <>
          {/* Score + Chart row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-7 mb-7">

            {/* Score card + time */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className={`relative overflow-hidden rounded-2xl border p-6 shadow-xl ${card}`}>
                <div className={`absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r ${fb.bar}`} />
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-wider ${mutedTx}`}>Overall Score</p>
                    <p className="text-[10px] text-indigo-400 mt-0.5 uppercase font-semibold tracking-widest">{quiz.title}</p>
                  </div>
                  <Award className="h-10 w-10 text-indigo-400 bg-indigo-500/10 p-2 rounded-xl border border-indigo-500/10" />
                </div>
                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className={`text-5xl font-extrabold ${mainTx}`}>{correct}</span>
                  <span className={`text-lg ${mutedTx}`}>/</span>
                  <span className={`text-xl font-medium ${mutedTx}`}>{totalQ}</span>
                </div>
                <div className="mb-5">
                  <div className={`flex justify-between text-xs ${mutedTx} mb-1.5`}>
                    <span>Accuracy</span><span>{pct}%</span>
                  </div>
                  <div className={`w-full rounded-full h-2 overflow-hidden ${dark ? 'bg-slate-950' : 'bg-slate-200'}`}>
                    <div className={`h-full bg-gradient-to-r ${fb.bar} transition-all duration-1000`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className={`border-t ${divider} pt-4`}>
                  <span className={`text-xs font-bold uppercase tracking-wider ${fb.color}`}>{fb.title}</span>
                </div>
              </div>

              {/* Time stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Time Spent', `${Math.floor(secsSpent / 60)}m ${secsSpent % 60}s`],
                  ['Avg / Question', `${Math.round(secsSpent / totalQ)}s`],
                ].map(([lbl, val]) => (
                  <div key={lbl} className={`rounded-xl border p-4 ${card}`}>
                    <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${mutedTx}`}>{lbl}</span>
                    <span className={`text-lg font-bold font-mono ${mainTx}`}>{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Radar chart — dynamic: only shows categories present in this quiz */}
            <div className={`lg:col-span-3 rounded-2xl border p-6 flex flex-col ${card}`}>
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/60">
                <h3 className={`text-sm font-bold ${mainTx}`}>
                  Skill Breakdown — <span className="text-indigo-400">{quiz.title}</span>
                </h3>
                <TrendingUp className="h-4 w-4 text-indigo-400" />
              </div>

              {/* Radar */}
              <div className="relative flex-1" style={{ minHeight: 220 }}>
                <Radar data={radarData} options={radarOpts} />
              </div>

              {/* Per-category score bars */}
              <div className="mt-5 space-y-2.5">
                {catRows.map(({ lbl, correct: c, total: t, p, col, tc }) => (
                  <div key={lbl}>
                    <div className="flex justify-between items-center mb-1">
                      <span className={`text-xs font-semibold ${mutedTx}`}>{lbl}</span>
                      <span className={`text-xs font-bold ${tc}`}>{c}/{t} &nbsp;({p}%)</span>
                    </div>
                    <div className={`w-full h-1.5 rounded-full ${dark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${col} transition-all duration-700`}
                        style={{ width: `${p}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Study Recommendations ─────────────────────────────────────── */}
          <div className={`rounded-2xl border p-6 ${card}`}>
            <div className="flex items-center gap-2.5 mb-2">
              <BookOpen className="h-4 w-4 text-indigo-400" />
              <h3 className={`text-sm font-bold ${mainTx}`}>Study Recommendations</h3>
              <span className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${dark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                Based on your {quiz.title} results
              </span>
            </div>
            <p className={`text-xs mb-5 ${mutedTx}`}>
              Personalised advice based on your per-category performance in this assessment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recs.map((r, i) => {
                const s = recStyle(r.priority);
                return (
                  <div key={i} className={`relative flex gap-4 p-4 rounded-xl border overflow-hidden ${s.bg}`}>
                    {/* left accent bar */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 ${s.accentBar}`} />
                    <div className="pl-1">
                      {s.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <p className={`text-sm font-bold leading-snug ${mainTx}`}>{r.title}</p>
                        <span className={`flex-shrink-0 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${s.badge}`}>
                          {s.badgeText}
                        </span>
                      </div>
                      <p className={`text-xs leading-relaxed mb-3 ${mutedTx}`}>{r.desc}</p>
                      {r.next && (
                        <div className={`flex items-start gap-1.5 text-xs font-semibold ${dark ? 'text-indigo-300' : 'text-indigo-600'}`}>
                          <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
                          <span>{r.next}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════════════════════════════
          TAB: ANSWER REVIEW
      ══════════════════════════════════════════════════════════════════ */}
      {activeTab === 'review' && (
        <div className="space-y-4">
          <p className={`text-sm ${mutedTx} mb-6`}>
            Review every question below. <span className="text-emerald-400 font-semibold">Green</span> = correct answer;{' '}
            <span className="text-rose-400 font-semibold">Red</span> = your incorrect selection. Tap a question to see the full explanation.
          </p>

          {quiz.questions.map((q, qi) => {
            const userAns   = answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            const skipped   = userAns === undefined;
            const open      = expanded[q.id];

            let statusBadge, borderAccent;
            if (skipped)       { statusBadge = <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-500/15 ${mutedTx}`}>Skipped</span>;  borderAccent = dark ? 'border-slate-700' : 'border-slate-300'; }
            else if (isCorrect){ statusBadge = <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">Correct</span>; borderAccent = 'border-emerald-500/30'; }
            else               { statusBadge = <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400">Wrong</span>;   borderAccent = 'border-rose-500/30'; }

            return (
              <div key={q.id} className={`rounded-2xl border ${borderAccent} ${card} overflow-hidden`}>
                <button
                  className="w-full flex items-center gap-4 p-5 text-left cursor-pointer"
                  onClick={() => setExpanded(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                >
                  <span className={`flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full text-xs font-bold ${dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 text-slate-600'}`}>
                    {qi + 1}
                  </span>
                  <span className="flex-shrink-0">
                    {skipped ? <Eye className={`h-5 w-5 ${mutedTx}`} /> : isCorrect ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <XCircle className="h-5 w-5 text-rose-400" />}
                  </span>
                  <p className={`flex-1 text-sm font-semibold ${mainTx}`}>{q.text}</p>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {statusBadge}
                    {open ? <ChevronUp className={`h-4 w-4 ${mutedTx}`} /> : <ChevronDown className={`h-4 w-4 ${mutedTx}`} />}
                  </div>
                </button>

                {open && (
                  <div className={`px-5 pb-6 border-t ${divider} pt-5`}>
                    {q.code && (
                      <div className="mb-5">
                        <CodeHighlighter code={q.code} language={lang} />
                      </div>
                    )}

                    <div className="space-y-2.5 mb-5">
                      {q.options.map((opt, idx) => {
                        const isCorrectOpt = idx === q.correctIndex;
                        const isUserOpt    = idx === userAns;
                        let optStyle = dark ? 'bg-slate-950/30 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500';
                        if (isCorrectOpt) optStyle = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300';
                        if (isUserOpt && !isCorrectOpt) optStyle = 'bg-rose-500/10 border-rose-500/40 text-rose-300';
                        return (
                          <div key={idx} className={`flex items-start gap-3 p-3 rounded-xl border text-sm ${optStyle}`}>
                            <span className={`flex-shrink-0 flex items-center justify-center h-5 w-5 rounded-full text-[10px] font-bold border ${isCorrectOpt ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' : isUserOpt ? 'border-rose-500 bg-rose-500/20 text-rose-300' : dark ? 'border-slate-700 text-slate-500' : 'border-slate-300 text-slate-400'}`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="flex-1">{opt}</span>
                            {isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />}
                            {isUserOpt && !isCorrectOpt && <XCircle className="h-4 w-4 text-rose-400 flex-shrink-0 mt-0.5" />}
                          </div>
                        );
                      })}
                    </div>

                    <div className={`rounded-xl p-4 border ${dark ? 'bg-indigo-950/25 border-indigo-500/20' : 'bg-indigo-50 border-indigo-200'}`}>
                      <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1.5">💡 Explanation</p>
                      <p className={`text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{q.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
