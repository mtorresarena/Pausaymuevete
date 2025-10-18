import React from 'react';
import { TimerState } from '../types';
import { useTimer } from '../hooks/useTimer';

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

interface TimerControlCardProps {
  timer: ReturnType<typeof useTimer>;
}

export const TimerControlCard: React.FC<TimerControlCardProps> = ({ timer }) => {
  const { 
    state, 
    duration, 
    remainingTime, 
    hydrationTimeRemaining, 
    stateText, 
    start, 
    pause, 
    reset, 
    setDuration, 
    DURATION_OPTIONS 
  } = timer;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <label htmlFor="duration-select" className="text-sm font-medium text-slate-600 dark:text-slate-400">Duración</label>
          <select 
            id="duration-select" 
            value={duration / 60} 
            onChange={e => setDuration(Number(e.target.value))} 
            className="bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            disabled={state === TimerState.Running}
          >
            {DURATION_OPTIONS.map(min => <option key={min} value={min}>{min} min</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={start} disabled={state === TimerState.Running} className="px-4 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed transition-transform hover:translate-y-[-1px] shadow-sm">
            {state === TimerState.Paused ? 'Reanudar' : 'Iniciar'}
          </button>
          <button onClick={pause} disabled={state !== TimerState.Running} className="px-4 py-2 rounded-md bg-slate-500 text-white font-semibold hover:bg-slate-600 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-transform hover:translate-y-[-1px] shadow-sm">Pausar</button>
          <button onClick={reset} disabled={state === TimerState.Running} className="px-4 py-2 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700 disabled:bg-red-400 dark:disabled:bg-red-800 disabled:cursor-not-allowed transition-transform hover:translate-y-[-1px] shadow-sm">Reiniciar</button>
        </div>
        <div className="hidden md:block text-xs text-slate-400 dark:text-slate-500">
          <p><kbd className="font-sans font-semibold">Espacio</kbd> → Iniciar/Pausar</p>
          <p><kbd className="font-sans font-semibold">R</kbd> → Reiniciar</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-slate-50 dark:bg-slate-900/50 p-6 rounded-xl">
        <div className="text-center">
          <div className="text-slate-800 dark:text-slate-200 font-bold" style={{fontSize: 'clamp(3rem, 15vw, 6rem)', lineHeight: 1}}>{formatTime(remainingTime)}</div>
          <div className="mt-2 text-lg font-medium text-slate-500 dark:text-slate-400">{stateText}</div>
        </div>
        <div className="text-center border-t-2 md:border-t-0 md:border-l-2 border-slate-200 dark:border-slate-700 pt-6 md:pt-0 md:pl-6">
          <div className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-2">💧 Siguiente sorbo en</div>
          <div className="text-3xl md:text-5xl font-bold text-cyan-600 dark:text-cyan-400">{formatTime(hydrationTimeRemaining)}</div>
        </div>
      </div>
    </div>
  );
};
