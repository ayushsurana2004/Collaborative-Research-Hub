import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn-gemstone p-3 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border-white/10"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-prism-cyan animate-pulse" />
      ) : (
        <Moon className="w-5 h-5 text-prism-violet" />
      )}
    </button>
  );
};

export default ThemeToggle;
