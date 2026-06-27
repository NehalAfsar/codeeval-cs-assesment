import React, { useState } from 'react';
import { Terminal, Sun, Moon, AlertTriangle, X } from 'lucide-react';
import { useTheme } from '../App';

export default function Navbar() {
  const { dark, toggleTheme, screen, onGoHome } = useTheme();
  const [showWarning, setShowWarning] = useState(false);

  const navBg    = dark ? 'bg-slate-950/85 border-slate-800/80' : 'bg-white/90 border-slate-200';
  const brandTxt = dark ? 'text-white' : 'text-slate-900';
  const btnCls   = dark
    ? 'text-slate-400 hover:text-slate-200 bg-slate-900 border-slate-800 hover:border-slate-600'
    : 'text-slate-600 hover:text-slate-900 bg-slate-100 border-slate-300 hover:border-slate-400';
  const modalBg  = dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200';
  const mutedTx  = dark ? 'text-slate-400' : 'text-slate-500';
  const mainTx   = dark ? 'text-slate-100' : 'text-slate-800';

  const handleLogoClick = () => {
    if (screen === 'QUIZ') {
      // Show warning before abandoning quiz
      setShowWarning(true);
    } else if (screen !== 'LOBBY') {
      // On LANGUAGE or RESULTS — navigate home directly
      onGoHome();
    }
    // Already on LOBBY — do nothing
  };

  const handleConfirmLeave = () => {
    setShowWarning(false);
    onGoHome();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b ${navBg} backdrop-blur-md`}
        style={{ transition: 'background 0.4s, border-color 0.3s' }}
      >
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand — clickable logo */}
          <div
            onClick={handleLogoClick}
            className={`flex items-center gap-2.5 select-none transition-opacity duration-200
              ${screen !== 'LOBBY' ? 'cursor-pointer hover:opacity-80 active:opacity-60' : 'cursor-default'}
            `}
            title={screen !== 'LOBBY' ? 'Return to Home' : ''}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 transition-transform duration-200 hover:scale-105">
              <Terminal className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className={`font-sans text-xl font-bold tracking-tight ${brandTxt}`}>
                Code<span className="text-indigo-400">Eval</span>
              </span>
              <span className="ml-1.5 rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                v1.0
              </span>
            </div>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className={`flex items-center justify-center h-9 w-9 rounded-xl border transition-all cursor-pointer ${btnCls}`}
            >
              {dark
                ? <Sun className="h-4 w-4 text-amber-400" />
                : <Moon className="h-4 w-4 text-indigo-500" />
              }
            </button>

            {/* Compliance CTA */}
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              id="compliance-btn-nav"
              className="relative group overflow-hidden rounded-lg p-[1px] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative block px-3.5 py-1.5 text-xs font-bold text-white bg-slate-950 rounded-[7px] transition-colors duration-200 group-hover:bg-transparent whitespace-nowrap">
                Built for Digital Heroes
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* ── Quiz Exit Warning Modal ──────────────────────────────────────── */}
      {showWarning && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
          onClick={(e) => e.target === e.currentTarget && setShowWarning(false)}
        >
          <div className={`max-w-sm w-full border rounded-2xl p-7 shadow-2xl ${modalBg}`}>
            {/* Icon */}
            <div className="flex justify-center mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/10 border border-amber-500/20">
                <AlertTriangle className="h-7 w-7 text-amber-400" />
              </div>
            </div>

            <h3 className={`text-xl font-bold text-center mb-2 ${mainTx}`}>
              Leave the Quiz?
            </h3>
            <p className={`text-sm ${mutedTx} text-center mb-7 leading-relaxed`}>
              Your current progress and answers will be <span className="text-rose-400 font-semibold">permanently lost</span>. Are you sure you want to go back to the Home page?
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowWarning(false)}
                className={`flex-1 py-2.5 text-sm font-bold rounded-xl border transition-all cursor-pointer
                  ${dark ? 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-700'}
                `}
              >
                Continue Quiz
              </button>
              <button
                onClick={handleConfirmLeave}
                className="flex-1 py-2.5 text-sm font-bold bg-rose-600 hover:bg-rose-500 text-white rounded-xl shadow-lg shadow-rose-600/20 transition-all cursor-pointer"
              >
                Leave Test
              </button>
            </div>

            {/* Close X */}
            <button
              onClick={() => setShowWarning(false)}
              className={`absolute top-4 right-4 flex items-center justify-center h-7 w-7 rounded-full transition-colors cursor-pointer ${dark ? 'text-slate-500 hover:text-slate-300 hover:bg-slate-800' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
