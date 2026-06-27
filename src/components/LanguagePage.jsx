import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Lock, ChevronRight, Zap, Search } from 'lucide-react';
import { getQuestionsForTopic } from '../data/questions';
import { useTheme } from '../App';

export default function LanguagePage({ language, onSelectTopic, onBack }) {
  const { dark } = useTheme();
  const [search, setSearch] = useState('');

  const heading   = dark ? 'text-white' : 'text-slate-900';
  const subText   = dark ? 'text-slate-400' : 'text-slate-500';
  const cardBase  = dark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200';
  const chapterBg = dark ? 'bg-slate-950/60 border-slate-800/60' : 'bg-slate-50/80 border-slate-200';
  const topicHov  = dark ? 'hover:bg-slate-800/60 hover:border-slate-700' : 'hover:bg-indigo-50 hover:border-indigo-300';
  const topicBase = dark ? 'bg-slate-900/40 border-slate-800/50 text-slate-300' : 'bg-white border-slate-200 text-slate-700';
  const inputCls  = dark ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-indigo-500' : 'bg-white border-slate-300 text-slate-800 placeholder-slate-400 focus:border-indigo-500';

  // Flatten all topics for search
  const allTopics = language.chapters.flatMap(ch =>
    ch.topics.map(t => ({ ...t, chapter: ch.title }))
  );

  const filtered = search.trim().length > 0
    ? allTopics.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.chapter.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const totalTopics = allTopics.length;
  const availableTopics = allTopics.filter(t => getQuestionsForTopic(t.id) !== null).length;

  const handleTopicClick = (topic) => {
    const questions = getQuestionsForTopic(topic.id);
    if (!questions) return; // Coming soon — no action
    onSelectTopic({
      id: topic.id,
      title: topic.title,
      description: `Quiz on "${topic.title}" from ${language.title}`,
      durationMinutes: questions.length,
      difficulty: questions.length >= 8 ? 'Advanced' : 'Intermediate',
      color: language.color,
      questions: questions.map(q => ({
        ...q,
        // ensure correctIndex is defined
        correctIndex: q.correctIndex,
      })),
    });
  };

  return (
    <div className="py-8 max-w-5xl mx-auto animate-fade-in">
      {/* Back nav */}
      <button
        onClick={onBack}
        className={`flex items-center gap-2 text-xs font-semibold mb-8 transition-colors ${subText} hover:text-indigo-400`}
      >
        <ArrowLeft className="h-4 w-4" /> Back to All Topics
      </button>

      {/* Header */}
      <div className={`relative overflow-hidden rounded-2xl border p-7 mb-8 ${cardBase}`}>
        <div className={`absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r ${language.color}`} />
        <div className="flex items-center gap-5">
          <div className={`flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br ${language.color} shadow-lg overflow-hidden p-2`}>
            <img
              src={language.logo}
              alt={`${language.title} logo`}
              className="h-full w-full object-contain drop-shadow-sm"
            />
          </div>
          <div className="flex-1">
            <h1 className={`text-3xl font-extrabold tracking-tight ${heading}`}>{language.title}</h1>
            <p className={`text-sm mt-1 ${subText}`}>{language.description}</p>
            <div className="flex items-center gap-4 mt-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${language.bgAccent} ${language.textColor}`}>
                {language.chapters.length} Chapters
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${language.bgAccent} ${language.textColor}`}>
                {totalTopics} Topics
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                {availableTopics} Quizzes Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-8">
        <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 ${subText}`} />
        <input
          type="text"
          placeholder={`Search topics in ${language.title}...`}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium outline-none transition-colors ${inputCls}`}
        />
      </div>

      {/* Search results */}
      {filtered && (
        <div className="mb-8">
          <p className={`text-xs font-bold uppercase tracking-wider mb-4 ${subText}`}>
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{search}"
          </p>
          {filtered.length === 0 ? (
            <div className={`text-center py-12 rounded-2xl border ${cardBase}`}>
              <p className={`text-lg font-semibold ${subText}`}>No topics found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filtered.map(topic => {
                const hasQuiz = getQuestionsForTopic(topic.id) !== null;
                return (
                  <TopicCard key={topic.id} topic={topic} hasQuiz={hasQuiz}
                    onClick={() => handleTopicClick(topic)} dark={dark}
                    topicBase={topicBase} topicHov={topicHov} subText={subText}
                    language={language} />
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Chapters and topics */}
      {!filtered && (
        <div className="space-y-6">
          {language.chapters.map((chapter, ci) => (
            <div key={ci} className={`rounded-2xl border overflow-hidden ${chapterBg}`}>
              {/* Chapter header */}
              <div className={`px-5 py-4 border-b ${dark ? 'border-slate-800/60' : 'border-slate-200'}`}>
                <div className="flex items-center gap-2">
                  <span className={`flex items-center justify-center h-6 w-6 rounded-full text-[10px] font-bold bg-gradient-to-br ${language.color} text-white flex-shrink-0`}>
                    {ci + 1}
                  </span>
                  <h2 className={`text-sm font-bold ${dark ? 'text-slate-200' : 'text-slate-700'}`}>{chapter.title}</h2>
                  <span className={`ml-auto text-[10px] font-semibold ${subText}`}>{chapter.topics.length} topics</span>
                </div>
              </div>

              {/* Topic list */}
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {chapter.topics.map(topic => {
                  const hasQuiz = getQuestionsForTopic(topic.id) !== null;
                  return (
                    <TopicCard key={topic.id} topic={topic} hasQuiz={hasQuiz}
                      onClick={() => handleTopicClick(topic)} dark={dark}
                      topicBase={topicBase} topicHov={topicHov} subText={subText}
                      language={language} />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TopicCard({ topic, hasQuiz, onClick, dark, topicBase, topicHov, subText, language }) {
  return (
    <button
      onClick={onClick}
      disabled={!hasQuiz}
      className={`group flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-200 w-full
        ${topicBase}
        ${hasQuiz ? `cursor-pointer ${topicHov}` : 'opacity-50 cursor-not-allowed'}
      `}
    >
      {hasQuiz ? (
        <Zap className={`h-4 w-4 flex-shrink-0 ${language.textColor} group-hover:scale-110 transition-transform`} />
      ) : (
        <Lock className={`h-4 w-4 flex-shrink-0 ${subText}`} />
      )}
      <span className="text-sm font-medium flex-1 leading-tight">{topic.title}</span>
      {hasQuiz ? (
        <ChevronRight className={`h-4 w-4 flex-shrink-0 ${subText} group-hover:translate-x-0.5 transition-transform`} />
      ) : (
        <span className={`text-[9px] font-bold uppercase tracking-wider ${subText} flex-shrink-0`}>Soon</span>
      )}
    </button>
  );
}
