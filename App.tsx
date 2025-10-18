import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TimerControlCard } from './components/TimerControlCard';
import { StatsCard } from './components/StatsCard';
import { ExerciseListCard } from './components/ExerciseListCard';
import { CompletionOverlay } from './components/CompletionOverlay';
import { ToastContainer } from './components/Toast';
import { useTimer } from './hooks/useTimer';
import { useExercises } from './hooks/useExercises';
import { useStreak } from './hooks/useStreak';
import { useTheme } from './hooks/useTheme';
import { useNotifications } from './hooks/useNotifications';
import { Exercise } from './types';
import { playCompletionSound, playHydrationSound } from './services/audioService';

const App = () => {
  const { theme, isHighContrast, isSoundEnabled, toggleTheme, toggleHighContrast, toggleSound } = useTheme();
  const { streak, recordCompletion } = useStreak();
  const { exercises, ...exerciseHandlers } = useExercises();
  const { toasts, addToast, sendSystemNotification } = useNotifications();
  const [nextExerciseIndex, setNextExerciseIndex] = useState(0);

  // Effect to safely update the next exercise index if the list changes (e.g., deletion)
  useEffect(() => {
    if (exercises.length > 0) {
      setNextExerciseIndex(prevIndex => Math.min(prevIndex, exercises.length - 1));
    } else {
      setNextExerciseIndex(0);
    }
  }, [exercises]);

  const onTimerComplete = () => {
    if (isSoundEnabled) {
      playCompletionSound();
    }
    recordCompletion();
    sendSystemNotification('¡Tiempo cumplido!', '¡Buen trabajo! Es hora de tomar un descanso y moverte un poco.');

    if (exercises.length > 0) {
      // Add a delay to allow the user to acknowledge completion before showing the exercise.
      setTimeout(() => {
        const exercise = exercises[nextExerciseIndex];
        setActiveExercise(exercise);
        setShowOverlay(true);
        // Set up the index for the next cycle, looping back to the start.
        setNextExerciseIndex(prevIndex => (prevIndex + 1) % exercises.length);
      }, 1500);
    } else {
      addToast('¡Buen trabajo! Tómate un descanso.', '🎉');
      // A small delay before restarting gives user time to process completion
      setTimeout(() => timer.start(), 1500);
    }
  };
  
  const onHydrationAlert = () => {
    addToast('¡Bebe agua!', '💧');
    if (isSoundEnabled) {
      playHydrationSound();
    }
    sendSystemNotification('💧 ¡Hora de hidratarse!', 'Toma un sorbo de agua para mantenerte con energía y enfocado.');
  };

  const timer = useTimer({ 
    onComplete: onTimerComplete, 
    onHydrationAlert: onHydrationAlert 
  });
  
  const [showOverlay, setShowOverlay] = useState<boolean>(false);
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null);

  // Update document title
  useEffect(() => {
    document.title = timer.title;
  }, [timer.title]);

  const handleOverlayClose = () => {
    setShowOverlay(false);
    setActiveExercise(null);
    timer.start();
  };

  return (
    <div className={`min-h-screen font-sans bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 ${isHighContrast ? 'contrast-more' : ''}`}>
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        isHighContrast={isHighContrast} 
        toggleHighContrast={toggleHighContrast} 
        isSoundEnabled={isSoundEnabled}
        toggleSound={toggleSound}
      />

      <main className="container mx-auto p-4 md:p-8 max-w-5xl">
        <div className="grid grid-cols-1 gap-8">
          <TimerControlCard timer={timer} />
          <StatsCard streak={streak} />
          <ExerciseListCard exercises={exercises} handlers={exerciseHandlers} />
        </div>
      </main>

      <CompletionOverlay
        isOpen={showOverlay}
        exercise={activeExercise}
        onClose={handleOverlayClose}
        isSoundEnabled={isSoundEnabled}
      />
      
      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default App;