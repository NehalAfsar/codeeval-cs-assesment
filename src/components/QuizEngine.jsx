import React, { useState, useEffect } from 'react';
import { Clock, ArrowLeft, ArrowRight, Flag, HelpCircle, CheckSquare, X } from 'lucide-react';
import CodeHighlighter from './CodeHighlighter';
import { useTheme } from '../App';

export default function QuizEngine({ quiz, onSubmit, onExit }) {
  const { dark } = useTheme();
  const [currentIdx, setCurrentIdx]       = useState(0);
  const [answers, setAnswers]             = useState({});
  const [flags, setFlags]                 = useState({});
  const [timeLeft, setTimeLeft]           = useState(quiz.durationMinutes * 60);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    if (timeLeft <= 0) { onSubmit(answers, 0); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const q = quiz.questions[currentIdx];
  const totalQ = quiz.questions.length;
  const answeredCnt = Object.keys(answers).length;
  const unansweredCnt = totalQ - answeredCnt;
  const pct = (answeredCnt / totalQ) * 100;

  const langMap = { 'js-logic': 'javascript', 'python-basics': 'python', 'c-syntax': 'c' };
  const lang = langMap[quiz.id] || 'javascript';

  // ── Theme helpers ──────────────────────────────────────────────────────────
  const card    = dark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200';
  const sidebar = dark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200';
  const mutedTx = dark ? 'text-slate-400' : 'text-slate-500';
  const mainTx  = dark ? 'text-slate-100' : 'text-slate-800';
  const divider = dark ? 'border-slate-800' : 'border-slate-200';
  const optBase = dark
    ? 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-900/60 hover:border-slate-700'
    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50 hover:border-indigo-300';
  const optSel  = dark
    ? 'bg-indigo-950/40 border-indigo-500/80 text-slate-100'
    : 'bg-indigo-50 border-indigo-500 text-indigo-900';

  return (
    <div className="py-6 max-w-6xl mx-auto animate-fade-in">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <button
          onClick={onExit}
          className={`flex items-center gap-2 text-xs font-semibold ${mutedTx} hover:text-indigo-400 transition-colors`}
        >
          <ArrowLeft className="h-4 w-4" /> Exit Assessment
        </button>

        <div className={`flex items-center gap-4 px-4 py-2 rounded-xl border text-sm font-semibold ${sidebar}`}>
          <span className={mutedTx}>Time Remaining:</span>
          <span className={`flex items-center gap-1.5 font-mono text-base ${timeLeft < 60 ? 'text-rose-500 animate-pulse' : 'text-indigo-400'}`}>
            <Clock className="h-4 w-4" />
            {fmt(timeLeft)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main question card */}
        <div className="lg:col-span-3">
          <div className={`rounded-2xl border p-6 sm:p-8 shadow-xl flex flex-col min-h-[480px] ${card}`}>
            {/* Category + index */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full">
                {q.category}
              </span>
              <span className={`text-xs font-semibold ${mutedTx}`}>Q {currentIdx + 1} / {totalQ}</span>
            </div>

            {/* Question text */}
            <h2 className={`text-lg sm:text-xl font-semibold leading-relaxed mb-6 ${mainTx}`}>{q.text}</h2>

            {/* Code block */}
            {q.code && (
              <div className="mb-6">
                <CodeHighlighter code={q.code} language={lang} />
              </div>
            )}

            {/* Options */}
            <div className="grid grid-cols-1 gap-3 mt-2 flex-1">
              {q.options.map((opt, idx) => {
                const isSel = answers[q.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setAnswers(prev => ({ ...prev, [q.id]: idx }))}
                    className={`group flex items-start text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${isSel ? optSel : optBase}`}
                  >
                    <span className={`flex items-center justify-center h-5 w-5 rounded-full border text-[10px] font-bold mr-3.5 shrink-0 transition-all ${
                      isSel
                        ? 'border-indigo-500 bg-indigo-500 text-white'
                        : `${dark ? 'border-slate-700 text-slate-400' : 'border-slate-300 text-slate-400'}`
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-medium leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Footer controls */}
            <div className={`flex justify-between items-center border-t ${divider} pt-6 mt-8`}>
              {/* Left: Flag + Clear */}
              <div className="flex gap-2">
                <button
                  onClick={() => setFlags(prev => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    flags[q.id]
                      ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                      : `${dark ? 'border-slate-800 text-slate-400 hover:text-slate-300' : 'border-slate-300 text-slate-500 hover:text-slate-700'}`
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flags[q.id] ? 'Flagged' : 'Flag'}
                </button>

                {/* ── NEW: Clear selection button ─────────────────────── */}
                {answers[q.id] !== undefined && (
                  <button
                    onClick={() => setAnswers(prev => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })}
                    className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                      dark
                        ? 'border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/40'
                        : 'border-slate-300 text-slate-500 hover:text-rose-500 hover:border-rose-400'
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
              </div>

              {/* Right: Prev / Next / Submit */}
              <div className="flex gap-3">
                <button
                  onClick={() => currentIdx > 0 && setCurrentIdx(p => p - 1)}
                  disabled={currentIdx === 0}
                  className={`flex items-center justify-center h-10 w-10 rounded-lg border transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                    dark ? 'text-slate-400 bg-slate-900 border-slate-800 hover:text-slate-200' : 'text-slate-600 bg-slate-100 border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                {currentIdx < totalQ - 1 ? (
                  <button
                    onClick={() => setCurrentIdx(p => p + 1)}
                    className={`flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-lg border transition-all ${
                      dark ? 'text-slate-200 bg-slate-900 border-slate-800 hover:border-slate-600' : 'text-slate-700 bg-slate-100 border-slate-300 hover:border-slate-500'
                    }`}
                  >
                    Next <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setShowConfirmModal(true)}
                    className="flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all"
                  >
                    Submit <CheckSquare className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col space-y-5">
          {/* Progress */}
          <div className={`rounded-2xl border p-5 ${sidebar}`}>
            <h3 className={`text-sm font-bold mb-3 ${mainTx}`}>Progress</h3>
            <div className={`flex justify-between text-xs ${mutedTx} mb-2`}>
              <span>{answeredCnt}/{totalQ} answered</span>
              <span>{Math.round(pct)}%</span>
            </div>
            <div className={`w-full rounded-full h-2 overflow-hidden mb-5 ${dark ? 'bg-slate-950' : 'bg-slate-200'}`}>
              <div
                className={`h-full bg-gradient-to-r ${quiz.color} transition-all duration-500`}
                style={{ width: `${pct}%` }}
              />
            </div>

            {/* Quick jump grid */}
            <div className="grid grid-cols-4 gap-1.5">
              {quiz.questions.map((qItem, idx) => {
                const isCur  = currentIdx === idx;
                const isAns  = answers[qItem.id] !== undefined;
                const isFlagged = flags[qItem.id];
                let cls = dark ? 'bg-slate-950/40 border-slate-800 text-slate-500' : 'bg-slate-100 border-slate-300 text-slate-400';
                if (isCur)       cls = 'bg-indigo-950/30 border-indigo-500 ring-2 ring-indigo-500/20 text-indigo-400';
                else if (isFlagged) cls = 'bg-amber-500/10 border-amber-500/40 text-amber-400';
                else if (isAns)  cls = dark ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-emerald-50 border-emerald-400 text-emerald-600';
                return (
                  <button
                    key={qItem.id}
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative h-9 rounded-lg border text-xs font-bold transition-all cursor-pointer ${cls}`}
                  >
                    {idx + 1}
                    {isFlagged && <span className="absolute top-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className={`rounded-2xl border p-5 text-xs space-y-2.5 ${sidebar} ${mutedTx}`}>
            {[
              ['bg-indigo-500/15 border-indigo-500/30', 'Current'],
              [dark ? 'bg-emerald-500/15 border-emerald-500/30' : 'bg-emerald-50 border-emerald-400', 'Answered'],
              ['bg-amber-500/15 border-amber-500/30', 'Flagged'],
              [dark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-100 border-slate-300', 'Unanswered'],
            ].map(([bg, label]) => (
              <div key={label} className="flex items-center gap-2">
                <span className={`h-3 w-3 rounded border ${bg}`} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Confirm modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className={`max-w-md w-full border rounded-2xl p-7 shadow-2xl ${dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}>
            <HelpCircle className="h-12 w-12 text-indigo-500 mb-4 mx-auto" />
            <h3 className={`text-xl font-bold text-center mb-2 ${mainTx}`}>Submit Assessment?</h3>
            <p className={`text-sm ${mutedTx} text-center mb-6 leading-relaxed`}>
              {unansweredCnt > 0
                ? `You still have ${unansweredCnt} unanswered question${unansweredCnt > 1 ? 's' : ''}. Submit anyway?`
                : 'All questions answered! Ready to view your diagnostics?'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl border transition-colors cursor-pointer ${
                  dark ? 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'
                }`}
              >
                Keep Going
              </button>
              <button
                onClick={() => onSubmit(answers, timeLeft)}
                className="flex-1 py-2.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
