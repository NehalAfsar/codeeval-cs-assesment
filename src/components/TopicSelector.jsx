import React from 'react';
import { ArrowRight, BookOpen, Zap } from 'lucide-react';
import { LANGUAGES } from '../data/curriculum';
import { getQuestionsForTopic } from '../data/questions';
import { useTheme } from '../App';

export default function TopicSelector({ onSelectLanguage }) {
  const { dark } = useTheme();

  const heading  = dark ? 'text-white' : 'text-slate-900';
  const subText  = dark ? 'text-slate-400' : 'text-slate-500';
  const cardBase = dark
    ? 'bg-slate-900/50 border-slate-800/80 hover:border-indigo-500/40 hover:bg-slate-900/80'
    : 'bg-white border-slate-200 hover:border-indigo-400/60 hover:bg-indigo-50/20';

  return (
    <div className="py-12 animate-slide-up">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold px-4 py-1.5 rounded-full mb-5 tracking-wider uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Interactive Assessment Platform
        </div>
        <h1 className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 leading-tight ${heading}`}>
          Pick a Subject,{' '}
          <span className="text-gradient">Ace the Quiz</span>
        </h1>
        <p className={`text-lg ${subText} leading-relaxed max-w-2xl mx-auto`}>
          Choose a language or subject below to browse all topics. Each topic has a focused quiz with instant performance analytics.
        </p>
      </div>

      {/* Language Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {LANGUAGES.map(lang => {
          // Count available quizzes
          const totalTopics = lang.chapters.reduce((s, ch) => s + ch.topics.length, 0);
          const readyTopics = lang.chapters.reduce((s, ch) =>
            s + ch.topics.filter(t => getQuestionsForTopic(t.id) !== null).length, 0);

          return (
            <div
              key={lang.id}
              onClick={() => onSelectLanguage(lang)}
              className={`group relative flex flex-col rounded-2xl border cursor-pointer transition-all duration-300 shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1.5 ${cardBase}`}
            >
              {/* Top color bar — 95% width so it stays inside the rounded corners */}
              <div className={`h-[3px] w-[95%] mx-auto rounded-full bg-gradient-to-r ${lang.color}`} />

              <div className="p-6 flex flex-col flex-1">
                {/* Icon row */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br ${lang.color} shadow-md overflow-hidden p-1.5`}>
                    <img
                      src={lang.logo}
                      alt={`${lang.title} logo`}
                      className="h-full w-full object-contain drop-shadow-sm"
                    />
                  </div>
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${lang.bgAccent} ${lang.textColor}`}>
                    {lang.shortTitle}
                  </span>
                </div>

                {/* Title and description */}
                <h3 className={`text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors ${dark ? 'text-slate-100' : 'text-slate-800'}`}>
                  {lang.title}
                </h3>
                <p className={`text-sm leading-relaxed flex-1 mb-5 ${subText}`}>
                  {lang.description}
                </p>

                {/* Stats */}
                <div className={`border-t pt-4 ${dark ? 'border-slate-800' : 'border-slate-200'}`}>
                  <div className={`flex justify-between text-xs mb-4 ${subText}`}>
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {lang.chapters.length} Chapters · {totalTopics} Topics
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <Zap className="h-3.5 w-3.5" />
                      {readyTopics} Quizzes
                    </span>
                  </div>

                  {/* Progress bar showing how many quizzes are ready */}
                  <div className={`w-full rounded-full h-1.5 overflow-hidden mb-4 ${dark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div
                      className={`h-full bg-gradient-to-r ${lang.color} transition-all`}
                      style={{ width: `${(readyTopics / totalTopics) * 100}%` }}
                    />
                  </div>

                  <button className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r ${lang.color} hover:brightness-110 active:scale-[0.98] transition-all shadow-md cursor-pointer`}>
                    Browse Topics
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature strip */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { icon: '⚡', label: 'Focused Quizzes', desc: 'Each topic has targeted questions so you can pinpoint weak areas' },
          { icon: '📊', label: 'Radar Analytics', desc: 'Instant breakdown across 4 skill dimensions after every quiz' },
          { icon: '📄', label: 'PDF Report Card', desc: 'Download a professional report to track your progress over time' },
        ].map(f => (
          <div key={f.label} className={`rounded-2xl border p-5 text-center ${dark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className={`text-sm font-bold mb-1 ${dark ? 'text-slate-200' : 'text-slate-800'}`}>{f.label}</div>
            <div className={`text-xs ${subText}`}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
