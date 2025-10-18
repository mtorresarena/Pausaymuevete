import { useReducer, useEffect, useRef, useCallback } from 'react';
import { TimerState, TimerReducerState, TimerAction } from '../types';

const HYDRATION_INTERVAL_SECONDS: number = 15 * 60; // 15 minutes
const DURATION_OPTIONS: number[] = [1, 5, 10, 15, 20, 25, 30, 45, 60];
const TIMER_STORAGE_KEY = 'pa-timer-state';

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const timerReducer = (state: TimerReducerState, action: TimerAction): TimerReducerState => {
  switch (action.type) {
    case 'START':
      return { ...state, state: TimerState.Running, remainingTime: action.payload.duration };
    case 'PAUSE':
      return { ...state, state: TimerState.Paused };
    case 'RESUME':
       return { ...state, state: TimerState.Running };
    case 'RESET':
      return { ...state, state: TimerState.Idle, remainingTime: state.duration };
    case 'TICK':
      return { ...state, remainingTime: action.payload.newRemainingTime };
    case 'COMPLETE':
      return { ...state, state: TimerState.Idle, remainingTime: 0 };
    case 'SET_DURATION':
      const newState = { ...state, duration: action.payload.newDuration };
      if (state.state !== TimerState.Running) {
        newState.remainingTime = action.payload.newDuration;
      }
      return newState;
    default:
      return state;
  }
};

interface UseTimerProps {
  onComplete: () => void;
  onHydrationAlert: () => void;
}

export const useTimer = ({ onComplete, onHydrationAlert }: UseTimerProps) => {
  const savedDuration = parseInt(localStorage.getItem('pa-duration') || String(DURATION_OPTIONS[3] * 60), 10);
  
  const initialState: TimerReducerState = {
    state: TimerState.Idle,
    duration: savedDuration,
    remainingTime: savedDuration,
  };

  const [timer, dispatch] = useReducer(timerReducer, initialState);
  
  const onCompleteRef = useRef(onComplete);
  const onHydrationAlertRef = useRef(onHydrationAlert);
  useEffect(() => {
    onCompleteRef.current = onComplete;
    onHydrationAlertRef.current = onHydrationAlert;
  }, [onComplete, onHydrationAlert]);

  const intervalRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const lastHydrationAlertRef = useRef<number>(0);
  
  const { state, duration, remainingTime } = timer;

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);
  
  const tick = useCallback(() => {
    const remaining = Math.round((targetTimeRef.current - Date.now()) / 1000);
    
    if (remaining <= 0) {
      dispatch({ type: 'COMPLETE' });
      onCompleteRef.current();
    } else {
      dispatch({ type: 'TICK', payload: { newRemainingTime: remaining } });
      const elapsedSeconds = duration - remaining;
      const hydrationCycles = Math.floor(elapsedSeconds / HYDRATION_INTERVAL_SECONDS);
      
      if (hydrationCycles > lastHydrationAlertRef.current && elapsedSeconds > 0) {
        lastHydrationAlertRef.current = hydrationCycles;
        onHydrationAlertRef.current();
      }
    }
  }, [duration]);

  useEffect(() => {
    if (state === TimerState.Running) {
      if (!intervalRef.current) {
        tick(); // Initial tick
        intervalRef.current = window.setInterval(tick, 250);
      }
    } else {
      stopInterval();
    }
    return stopInterval;
  }, [state, stopInterval, tick]);
  
  // Persist timer state to localStorage
  useEffect(() => {
    if (state === TimerState.Idle) {
      localStorage.removeItem(TIMER_STORAGE_KEY);
      return;
    }
    const timerStateToSave = {
      state,
      targetTime: targetTimeRef.current,
      duration,
      remainingTime, // Store remainingTime for paused state
      lastHydrationAlert: lastHydrationAlertRef.current
    };
    localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify(timerStateToSave));
  }, [state, remainingTime, duration]);

  // Restore timer state on initial load
  useEffect(() => {
    try {
      const savedTimerState = localStorage.getItem(TIMER_STORAGE_KEY);
      if (savedTimerState) {
        const { state, targetTime, duration, remainingTime, lastHydrationAlert } = JSON.parse(savedTimerState);

        // Restore duration and hydration count
        setDuration(duration / 60, false);
        lastHydrationAlertRef.current = lastHydrationAlert;

        if (state === TimerState.Running && targetTime) {
          const remaining = Math.round((targetTime - Date.now()) / 1000);
          if (remaining > 0) {
            targetTimeRef.current = targetTime;
            dispatch({ type: 'START', payload: { duration } });
            dispatch({ type: 'TICK', payload: { newRemainingTime: remaining } });
          } else {
            onCompleteRef.current(); // Timer finished while away
            reset();
          }
        } else if (state === TimerState.Paused && remainingTime) {
          dispatch({ type: 'SET_DURATION', payload: { newDuration: duration } });
          dispatch({ type: 'TICK', payload: { newRemainingTime: remainingTime } });
          dispatch({ type: 'PAUSE' });
        }
      }
    } catch (e) {
      console.error("Failed to restore timer state.", e);
      localStorage.removeItem(TIMER_STORAGE_KEY);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only once on mount

  const start = useCallback(() => {
    let newTargetTime;
    if (state === TimerState.Paused) {
      // Recalculate target time based on remaining time to avoid drift
      newTargetTime = Date.now() + remainingTime * 1000;
      dispatch({ type: 'RESUME' });
    } else {
      newTargetTime = Date.now() + duration * 1000;
      lastHydrationAlertRef.current = 0;
      dispatch({ type: 'START', payload: { duration } });
    }
    targetTimeRef.current = newTargetTime;
  }, [state, duration, remainingTime]);

  const pause = useCallback(() => {
    if (state !== TimerState.Running) return;
    dispatch({ type: 'PAUSE' });
  }, [state]);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
    lastHydrationAlertRef.current = 0;
  }, []);

  const setDuration = useCallback((minutes: number, shouldSave: boolean = true) => {
    const newDuration = Math.max(1, Math.min(60, minutes)) * 60;
    if (shouldSave) {
      localStorage.setItem('pa-duration', String(newDuration));
    }
    dispatch({ type: 'SET_DURATION', payload: { newDuration } });
  }, []);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || document.querySelector('[role="dialog"]')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (state === TimerState.Running) pause();
        else start();
      }
      if (e.key.toLowerCase() === 'r') {
        if(state !== TimerState.Running) reset();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state, start, pause, reset]);

  const hydrationTimeRemaining = HYDRATION_INTERVAL_SECONDS - ((duration - remainingTime) % HYDRATION_INTERVAL_SECONDS);
  const stateText = state === TimerState.Idle ? 'En espera' : state === TimerState.Running ? 'En marcha' : 'Pausado';
  const title = `⏱ ${formatTime(remainingTime)} · 💧 ${formatTime(hydrationTimeRemaining)} — ${stateText}`;

  return {
    state,
    duration,
    remainingTime,
    hydrationTimeRemaining,
    stateText,
    title,
    start,
    pause,
    reset,
    setDuration,
    DURATION_OPTIONS,
  };
};