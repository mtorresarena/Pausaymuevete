import { useState, useEffect, useCallback } from 'react';

interface StreakData {
  currentStreak: number;
  longestStreak: number;
  breaksToday: number;
}

export const useStreak = () => {
  const [streak, setStreak] = useState<StreakData>({
    currentStreak: 0,
    longestStreak: 0,
    breaksToday: 0,
  });

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    const breaksToday = parseInt(localStorage.getItem(`pa-count-${today}`) || '0', 10);
    let currentStreak = 0;
    let longestStreak = 0;

    try {
      const storedStreak = localStorage.getItem('pa-streak-data');
      if (storedStreak) {
        const streakData = JSON.parse(storedStreak);
        const { lastCompletionDate } = streakData;
        longestStreak = streakData.longestStreak || 0;

        if (lastCompletionDate) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().slice(0, 10);

          if (lastCompletionDate === today || lastCompletionDate === yesterdayStr) {
            currentStreak = streakData.currentStreak || 0;
          }
        }
      }
    } catch (error) {
      console.error("Failed to parse streak data from localStorage", error);
      localStorage.removeItem('pa-streak-data');
    }

    setStreak({ currentStreak, longestStreak, breaksToday });
  }, []);

  const recordCompletion = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    const newBreaksToday = streak.breaksToday + 1;
    localStorage.setItem(`pa-count-${today}`, String(newBreaksToday));

    try {
      const storedStreak = localStorage.getItem('pa-streak-data');
      const streakData = storedStreak ? JSON.parse(storedStreak) : {};
      const lastCompletion = streakData.lastCompletionDate;

      let newCurrentStreak = streak.currentStreak;

      if (lastCompletion !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().slice(0, 10);

        if (lastCompletion === yesterdayStr) {
          newCurrentStreak++;
        } else {
          newCurrentStreak = 1;
        }

        const newLongestStreak = Math.max(streak.longestStreak, newCurrentStreak);
        
        localStorage.setItem('pa-streak-data', JSON.stringify({
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            lastCompletionDate: today,
        }));
        setStreak({
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            breaksToday: newBreaksToday,
        });
      } else {
        setStreak(prev => ({ ...prev, breaksToday: newBreaksToday }));
      }
    } catch (error) {
      console.error("Failed to update streak data", error);
    }
  }, [streak]);

  return { streak, recordCompletion };
};
