// FIX: Removed incorrect import of ReducerAction which is not exported from "react".
export enum TimerState {
  Idle,
  Running,
  Paused,
}

export interface Exercise {
  id: string; // Use a unique ID for React keys
  name: string;
  icon: string; // Use a specific icon name instead of a system emoji
  duration: number; // in seconds
}

export interface Toast {
  id: number;
  message: string;
  emoji: string;
}

// Types for useTimer reducer
export interface TimerReducerState {
  state: TimerState;
  duration: number;
  remainingTime: number;
}

export type TimerAction =
  | { type: 'START'; payload: { duration: number } }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESET' }
  | { type: 'TICK'; payload: { newRemainingTime: number } }
  | { type: 'COMPLETE' }
  | { type: 'SET_DURATION'; payload: { newDuration: number } };

export type TimerDispatch = (action: TimerAction) => void;