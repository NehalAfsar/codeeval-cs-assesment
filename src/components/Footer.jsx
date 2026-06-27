import React from 'react';
import { Mail, Shield, Heart } from 'lucide-react';
import { useTheme } from '../App';

export default function Footer() {
  const { dark } = useTheme();
  const borderCls = dark ? 'border-slate-900' : 'border-slate-200';
  const bgCls     = dark ? 'bg-slate-950/40' : 'bg-white/60';
  const textMuted = dark ? 'text-slate-500' : 'text-slate-400';
  const textMain  = dark ? 'text-slate-200' : 'text-slate-700';
  const cardBg    = dark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100 border-slate-200';

  return (
    <footer className={`border-t ${borderCls} ${bgCls} py-10 mt-auto`} style={{ transition: 'background 0.4s' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b ${borderCls} pb-8`}>
          {/* Developer profile */}
          <div className="flex flex-col items-start space-y-2">
            <span className={`text-xs font-bold tracking-widest uppercase ${textMuted}`}>Developer</span>
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className={`text-sm font-semibold ${textMain}`}>Nehal</span>
            </div>
            <a
              href="mailto:afsarnehal786@gmail.com"
              className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              afsarnehal786@gmail.com
            </a>
          </div>

          {/* Pitch text */}
          <div className="text-center">
            <p className={`text-xs ${textMuted} italic max-w-md mx-auto leading-relaxed`}>
              "A fast, interactive tool to assess students' understanding of programming logic, syntax, and data structures with instant visual analytics."
            </p>
          </div>

          {/* Compliance + Status */}
          <div className="flex flex-col items-end space-y-3">
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              id="compliance-btn-footer"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-lg shadow-indigo-600/15 hover:shadow-indigo-600/30 transition-all"
            >
              Built for Digital Heroes
            </a>
            <div className={`flex items-center gap-1.5 text-xs ${textMuted}`}>
              <Shield className="h-3 w-3 text-emerald-500" />
              <span>System Online</span>
            </div>
          </div>
        </div>

        <div className={`flex flex-col sm:flex-row justify-between items-center pt-6 text-xs ${textMuted}`}>
          <p>© {new Date().getFullYear()} CodeEval. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Crafted for CS Education with <Heart className="h-3 w-3 text-pink-500 fill-pink-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
