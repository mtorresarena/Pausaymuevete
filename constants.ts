import { Exercise } from './types';

export const DURATION_OPTIONS: number[] = [1, 5, 10, 15, 20, 25, 30, 45, 60];
export const HYDRATION_INTERVAL_SECONDS: number = 15 * 60; // 15 minutes

export const EXERCISES: Exercise[] = [
  // FIX: Changed icon names to match the new, more descriptive icon set.
  { id: '1', name: 'Sentadillas', icon: 'squat', duration: 45 },
  { id: '2', name: 'Flexiones suelo', icon: 'pushup', duration: 30 },
  { id: '3', name: 'Plancha', icon: 'plank', duration: 30 },
  { id: '4', name: 'Estiramiento de cuello', icon: 'stretch', duration: 25 },
  { id: '5', name: 'Círculos de hombros', icon: 'rotateCw', duration: 20 },
  { id: '6', name: 'Estiramiento de muñecas', icon: 'hand', duration: 20 },
  { id: '7', name: 'Giros de torso', icon: 'wind', duration: 25 },
  { id: '8', name: 'Elevación de talones', icon: 'heelLift', duration: 30 },
];