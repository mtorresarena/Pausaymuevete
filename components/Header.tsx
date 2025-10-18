import React from 'react';
import { SunIcon, MoonIcon, ContrastIcon, Volume2Icon, VolumeXIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  isSoundEnabled: boolean;
  toggleSound: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, isHighContrast, toggleHighContrast, isSoundEnabled, toggleSound }) => {
  const handleThemeClick = () => {
    console.log('Theme button clicked!', theme);
    toggleTheme();
  };

  const handleContrastClick = () => {
    console.log('Contrast button clicked!', isHighContrast);
    toggleHighContrast();
  };

  const handleSoundClick = () => {
    console.log('Sound button clicked!', isSoundEnabled);
    toggleSound();
  };

  return (
    <header className="sticky top-0 z-10 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto flex items-center justify-between p-4 h-16 max-w-5xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600"></div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-200">Pausa Activa</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleThemeClick}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
          <button
            onClick={handleContrastClick}
            aria-label={`Toggle high contrast mode`}
            className={`p-2 rounded-full transition-colors ${isHighContrast ? 'bg-blue-500 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'}`}
          >
            <ContrastIcon />
          </button>
          <button
            onClick={handleSoundClick}
            aria-label={`Toggle sound notifications`}
            className="p-2 rounded-full text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
          >
            {isSoundEnabled ? <Volume2Icon /> : <VolumeXIcon />}
          </button>
        </div>
      </div>
    </header>
  );
};
