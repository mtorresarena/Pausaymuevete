import React from 'react';
import { useStreak } from '../hooks/useStreak';

interface StatsCardProps {
  streak: ReturnType<typeof useStreak>['streak'];
}

// A new component to render a calendar-like streak visualization.
const StreakVisualizer: React.FC<{ count: number; color: string; }> = ({ count, color }) => {
  const MAX_DOTS_VISIBLE = 7;
  
  if (count === 0) {
    return <div className="h-5 flex items-center justify-center text-slate-400 dark:text-slate-500 text-xs italic">Comienza una racha</div>;
  }

  const dots = Array.from({ length: MAX_DOTS_VISIBLE }).map((_, i) => (
    <div 
      key={i} 
      className={`w-3 h-3 rounded-full ${i < count ? color : 'bg-slate-200 dark:bg-slate-600'}`}
    />
  ));

  return (
    <div className="flex justify-center items-center gap-1.5 h-5" aria-label={`${count} days streak`}>
      {dots}
      {count > MAX_DOTS_VISIBLE && (
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 ml-1">+{count - MAX_DOTS_VISIBLE}</span>
      )}
    </div>
  );
};


export const StatsCard: React.FC<StatsCardProps> = ({ streak }) => {
  const { currentStreak, longestStreak, breaksToday } = streak;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
      <h2 className="text-lg font-bold mb-4">Tu Progreso</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        
        {/* Current Streak Card */}
        <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg flex flex-col justify-between min-h-[120px]">
          <div>
            <p className="text-4xl font-bold text-slate-800 dark:text-slate-200">{currentStreak}</p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">🔥 Racha Actual (días)</p>
          </div>
          <StreakVisualizer count={currentStreak} color="bg-amber-400" />
        </div>

        {/* Longest Streak Card */}
        <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg flex flex-col justify-between min-h-[120px]">
          <div>
            <p className="text-4xl font-bold text-slate-800 dark:text-slate-200">{longestStreak}</p>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">🏆 Mejor Racha (días)</p>
          </div>
          <StreakVisualizer count={longestStreak} color="bg-sky-500" />
        </div>

        {/* Breaks Today Card */}
        <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg flex flex-col justify-center min-h-[120px]">
          <p className="text-4xl font-bold text-slate-800 dark:text-slate-200">{breaksToday}</p>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">✅ Pausas Hoy</p>
        </div>

      </div>
    </div>
  );
};