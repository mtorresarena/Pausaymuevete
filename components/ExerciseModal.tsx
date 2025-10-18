import React, { useState, useEffect, useRef } from 'react';
import { Exercise } from '../types';
import { exerciseIcons } from './Icons';

interface ExerciseModalProps {
  exercise: Exercise | Omit<Exercise, 'id' | 'icon'> & { icon: string };
  onSave: (exercise: Omit<Exercise, 'id'> & { id?: string }) => void;
  onClose: () => void;
}

type FormData = Omit<Exercise, 'id'>;

export const ExerciseModal: React.FC<ExerciseModalProps> = ({ exercise, onSave, onClose }) => {
  const [formData, setFormData] = useState<FormData>({ name: '', icon: 'dumbbell', duration: 30 });
  const isEditing = 'id' in exercise && !!exercise.id;

  const modalRef = useRef<HTMLDivElement>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setFormData({
        name: exercise.name,
        icon: exercise.icon,
        duration: exercise.duration,
    });
  }, [exercise]);

  useEffect(() => {
    triggerElementRef.current = document.activeElement as HTMLElement;
    const firstInput = modalRef.current?.querySelector('input');
    setTimeout(() => firstInput?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) { // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      triggerElementRef.current?.focus();
    };
  }, [onClose]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const processedValue = name === 'duration' ? parseInt(value, 10) || 0 : value;
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  const handleIconSelect = (iconName: string) => {
    setFormData(prev => ({ ...prev, icon: iconName }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.icon && formData.duration > 0) {
      onSave({ ...formData, id: isEditing ? (exercise as Exercise).id : undefined });
    }
  };

  return (
    <div 
      ref={modalRef}
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="modal-title" 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 text-left max-w-sm w-full">
        <h2 id="modal-title" className="text-xl font-bold mb-4">{isEditing ? 'Editar Ejercicio' : 'Añadir Ejercicio'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Nombre</label>
            <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Icono</label>
            <div className="grid grid-cols-6 gap-2">
              {Object.keys(exerciseIcons).map(iconName => (
                <button
                  type="button"
                  key={iconName}
                  onClick={() => handleIconSelect(iconName)}
                  className={`flex items-center justify-center p-2 rounded-lg transition-colors ${formData.icon === iconName ? 'bg-blue-500 text-white ring-2 ring-blue-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-800' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
                  aria-label={`Select ${iconName} icon`}
                >
                  {exerciseIcons[iconName]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="duration" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Duración (segundos)</label>
            <input id="duration" name="duration" type="number" min="1" value={formData.duration} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-500">Cancelar</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  );
};