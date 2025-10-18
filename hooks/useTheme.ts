import { useState, useEffect } from 'react';

export const useTheme = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isHighContrast, setHighContrast] = useState<boolean>(false);
  const [isSoundEnabled, setSoundEnabled] = useState<boolean>(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('pa-theme') as 'light' | 'dark' | null;
    const savedContrast = localStorage.getItem('pa-contrast') === 'true';
    const savedSound = localStorage.getItem('pa-sound');

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    setTheme(initialTheme);
    setHighContrast(savedContrast);
    setSoundEnabled(savedSound !== 'false'); // Default to true if not found
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('pa-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', String(isHighContrast));
    localStorage.setItem('pa-contrast', String(isHighContrast));
  }, [isHighContrast]);

  useEffect(() => {
    localStorage.setItem('pa-sound', String(isSoundEnabled));
  }, [isSoundEnabled]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  const toggleHighContrast = () => setHighContrast(prev => !prev);
  const toggleSound = () => setSoundEnabled(prev => !prev);

  return { theme, isHighContrast, isSoundEnabled, toggleTheme, toggleHighContrast, toggleSound };
};
