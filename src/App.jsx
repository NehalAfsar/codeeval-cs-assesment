import React, { useState, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TopicSelector from './components/TopicSelector';
import LanguagePage from './components/LanguagePage';
import QuizEngine from './components/QuizEngine';
import Analytics from './components/Analytics';
import confetti from 'canvas-confetti';

// ── Theme Context ──────────────────────────────────────────────────────────────
export const ThemeContext = createContext({ dark: true, toggleTheme: () => {}, screen: 'LOBBY', onGoHome: () => {} });
export const useTheme = () => useContext(ThemeContext);

export default function App() {
  const [dark, setDark] = useState(true);
  // Screens: LOBBY | LANGUAGE | QUIZ | RESULTS
  const [screen, setScreen]           = useState('LOBBY');
  const [activeLanguage, setActiveLanguage] = useState(null);
  const [activeQuiz, setActiveQuiz]   = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [timeSpent, setTimeSpent]     = useState(0);

  const toggleTheme = () => setDark(p => !p);

  // LOBBY → LANGUAGE
  const handleSelectLanguage = (lang) => {
    setActiveLanguage(lang);
    setScreen('LANGUAGE');
  };

  // LANGUAGE → QUIZ
  const handleSelectTopic = (quiz) => {
    setActiveQuiz(quiz);
    setQuizAnswers({});
    setScreen('QUIZ');
  };

  // QUIZ → RESULTS
  const handleQuizSubmit = (answers, remainingTime) => {
    setQuizAnswers(answers);
    setTimeSpent(remainingTime);
    setScreen('RESULTS');

    let correct = 0;
    activeQuiz.questions.forEach(q => { if (answers[q.id] === q.correctIndex) correct++; });
    if ((correct / activeQuiz.questions.length) >= 0.75) triggerConfetti();
  };

  const triggerConfetti = () => {
    const end = Date.now() + 2500;
    const defs = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const rand = (a, b) => Math.random() * (b - a) + a;
    const iv = setInterval(() => {
      const left = end - Date.now();
      if (left <= 0) return clearInterval(iv);
      const n = 50 * (left / 2500);
      confetti({ ...defs, particleCount: n, origin: { x: rand(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defs, particleCount: n, origin: { x: rand(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleRetake   = () => { setQuizAnswers({}); setScreen('QUIZ'); };
  const handleGoHome   = () => { setActiveQuiz(null); setQuizAnswers({}); setScreen('LOBBY'); };
  const handleGoBack   = () => setScreen('LANGUAGE');   // from quiz back to language page
  const handleLangBack = () => setScreen('LOBBY');       // from language back to home

  const rootCls = dark
    ? 'flex flex-col min-h-screen bg-[#0B0F19] text-slate-100'
    : 'flex flex-col min-h-screen bg-slate-100 text-slate-900';

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme, screen, onGoHome: handleGoHome }}>
      <div className={rootCls} style={{ transition: 'background 0.4s, color 0.3s' }}>
        <Navbar />
        <main className="flex-grow mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">

          {screen === 'LOBBY' && (
            <TopicSelector onSelectLanguage={handleSelectLanguage} />
          )}

          {screen === 'LANGUAGE' && activeLanguage && (
            <LanguagePage
              language={activeLanguage}
              onSelectTopic={handleSelectTopic}
              onBack={handleLangBack}
            />
          )}

          {screen === 'QUIZ' && activeQuiz && (
            <QuizEngine
              quiz={activeQuiz}
              onSubmit={handleQuizSubmit}
              onExit={handleGoBack}
            />
          )}

          {screen === 'RESULTS' && activeQuiz && (
            <Analytics
              quiz={activeQuiz}
              answers={quizAnswers}
              timeSpent={timeSpent}
              onRetake={handleRetake}
              onGoHome={handleGoHome}
            />
          )}
        </main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}
