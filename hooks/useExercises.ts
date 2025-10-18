import { useState, useEffect, useCallback } from 'react';
import { Exercise } from '../types';
import { v4 as uuidv4 } from 'uuid'; // Simple unique ID generator

const DEFAULT_EXERCISES: Exercise[] = [
  { id: uuidv4(), name: 'Sentadillas', icon: 'squat', duration: 45 },
  { id: uuidv4(), name: 'Flexiones suelo', icon: 'pushup', duration: 30 },
  { id: uuidv4(), name: 'Plancha', icon: 'plank', duration: 30 },
  { id: uuidv4(), name: 'Estiramiento de cuello', icon: 'stretch', duration: 25 },
  { id: uuidv4(), name: 'Círculos de hombros', icon: 'rotateCw', duration: 20 },
  { id: uuidv4(), name: 'Estiramiento de muñecas', icon: 'hand', duration: 20 },
  { id: uuidv4(), name: 'Giros de torso', icon: 'wind', duration: 25 },
  { id: uuidv4(), name: 'Elevación de talones', icon: 'heelLift', duration: 30 },
];

export const useExercises = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  
  useEffect(() => {
    try {
      const storedExercises = localStorage.getItem('pa-exercises');
      if (storedExercises) {
        setExercises(JSON.parse(storedExercises));
      } else {
        setExercises(DEFAULT_EXERCISES);
      }
    } catch (e) {
      console.error("Failed to load exercises from localStorage", e);
      setExercises(DEFAULT_EXERCISES);
    }
  }, []);

  useEffect(() => {
    // Only save if it's not the initial empty array
    if (exercises.length > 0) {
        localStorage.setItem('pa-exercises', JSON.stringify(exercises));
    }
  }, [exercises]);

  const openAddModal = useCallback(() => {
    setEditingExercise({ id: '', name: '', icon: 'squat', duration: 30 });
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((exercise: Exercise) => {
    setEditingExercise(exercise);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingExercise(null);
  }, []);

  const saveExercise = useCallback((exerciseData: Omit<Exercise, 'id'> & { id?: string }) => {
    if (exerciseData.id) { // Editing
      setExercises(prev => prev.map(ex => ex.id === exerciseData.id ? { ...ex, ...exerciseData } : ex));
    } else { // Adding
      setExercises(prev => [...prev, { ...exerciseData, id: uuidv4() }]);
    }
    closeModal();
  }, [closeModal]);

  const deleteExercise = useCallback((id: string) => {
    const exerciseToDelete = exercises.find(ex => ex.id === id);
    if (exerciseToDelete && window.confirm(`¿Estás seguro de que quieres eliminar "${exerciseToDelete.name}"?`)) {
        setExercises(prev => prev.filter(ex => ex.id !== id));
    }
  }, [exercises]);
  
  const reorderExercises = useCallback((reorderedExercises: Exercise[]) => {
    setExercises(reorderedExercises);
  }, []);

  return {
    exercises,
    isModalOpen,
    editingExercise,
    openAddModal,
    openEditModal,
    closeModal,
    saveExercise,
    deleteExercise,
    reorderExercises,
  };
};