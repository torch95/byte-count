import React, { useState, useEffect } from 'react';
import Editor from './components/Editor';
import Stats from './components/Stats';
import ControlPanel from './components/ControlPanel';
import { getByteStats } from './utils/byteCounter';
import { suggestEdits } from './services/aiService';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [limit, setLimit] = useState(0);
  const [stats, setStats] = useState(getByteStats(''));
  const [theme, setTheme] = useState('dark'); // Default to dark mode
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    setStats(getByteStats(text));
  }, [text]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleAiRecommend = async (apiKey) => {
    if (!limit || limit <= 0) {
      alert("Please set a target byte limit first.");
      return;
    }
    if (stats.total <= limit) {
      alert("Text is already within the limit!");
      return;
    }

    setIsAiLoading(true);
    try {
      const suggestedText = await suggestEdits(text, limit, apiKey);
      setText(suggestedText);
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Byte Counter</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>

      <main className="app-main">
        <ControlPanel
          limit={limit}
          setLimit={setLimit}
          onAiRecommend={handleAiRecommend}
          isAiLoading={isAiLoading}
        />

        <Editor
          text={text}
          setText={setText}
          limit={limit}
        />

        <Stats stats={stats} limit={limit} />
      </main>
    </div>
  );
}

export default App;
