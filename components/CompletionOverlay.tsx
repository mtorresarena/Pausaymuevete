import React, { useState, useEffect, useRef } from 'react';
import { Exercise } from '../types';
import { playExerciseCompletionSound } from '../services/audioService';
import { renderIcon } from './Icons';

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

interface CompletionOverlayProps {
  isOpen: boolean;
  exercise: Exercise | null;
  onClose: () => void;
  isSoundEnabled: boolean;
}

export const CompletionOverlay: React.FC<CompletionOverlayProps> = ({ isOpen, exercise, onClose, isSoundEnabled }) => {
  const [remainingTime, setRemainingTime] = useState<number | null>(null);
  const intervalRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);

  const handleFinish = React.useCallback(() => {
    if (isSoundEnabled) {
      playExerciseCompletionSound();
    }
    onClose();
  }, [onClose, isSoundEnabled]);

  useEffect(() => {
    if (isOpen && exercise) {
      setRemainingTime(exercise.duration);
      targetTimeRef.current = Date.now() + exercise.duration * 1000;

      const tick = () => {
        const remaining = Math.round((targetTimeRef.current - Date.now()) / 1000);
        if (remaining <= 0) {
          setRemainingTime(0);
          handleFinish();
        } else {
          setRemainingTime(remaining);
        }
      };
      
      tick();
      intervalRef.current = window.setInterval(tick, 250);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isOpen, exercise, handleFinish]);
  
  if (!isOpen || !exercise) {
    return null;
  }
  
  // Circular Progress Bar Calculation
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const progress = remainingTime !== null && exercise.duration > 0 ? remainingTime / exercise.duration : 0;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="overlay-title" className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center max-w-sm w-full">
        <h2 id="overlay-title" className="text-2xl font-bold mb-2">⏰ ¡Muévete!</h2>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">Tu sesión ha terminado. Es hora de un descanso.</p>
        <div className="bg-slate-100 dark:bg-slate-700 rounded-lg p-6 mb-6">
          <p className="text-lg font-medium text-slate-700 dark:text-slate-200">Haz:</p>
          <div className="text-4xl font-bold mt-2 flex items-center justify-center gap-3">
            <span className="w-10 h-10">{renderIcon(exercise.icon)}</span>
            <span>{exercise.name}</span>
          </div>
          {remainingTime !== null && (
            <div className="relative flex items-center justify-center my-4 w-40 h-40 mx-auto">
              <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 140 140">
                <circle className="stroke-current text-slate-200 dark:text-slate-600" cx="70" cy="70" r={radius} strokeWidth="10" fill="transparent" />
                <circle
                  className="stroke-current text-blue-600 dark:text-blue-400"
                  style={{ transition: 'stroke-dashoffset 0.25s linear' }}
                  cx="70"
                  cy="70"
                  r={radius}
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="relative text-4xl font-mono font-bold text-blue-600 dark:text-blue-400">
                {formatTime(remainingTime)}
              </span>
            </div>
          )}
        </div>
        <button onClick={onClose} className="w-full px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-800 focus-visible:ring-blue-500 transition-colors">
          Saltar Ejercicio
        </button>
      </div>
    </div>
  );
};