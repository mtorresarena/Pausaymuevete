import React from 'react';
import { useExercises } from '../hooks/useExercises';
import { ExerciseModal } from './ExerciseModal';
import { renderIcon, GripVerticalIcon } from './Icons';

interface ExerciseListCardProps {
  exercises: ReturnType<typeof useExercises>['exercises'];
  handlers: Omit<ReturnType<typeof useExercises>, 'exercises'>;
}

export const ExerciseListCard: React.FC<ExerciseListCardProps> = ({ exercises, handlers }) => {
  const { 
    isModalOpen, 
    editingExercise, 
    openAddModal, 
    openEditModal, 
    closeModal, 
    saveExercise, 
    deleteExercise,
    reorderExercises
  } = handlers;

  const dragItem = React.useRef<number | null>(null);
  const dragOverItem = React.useRef<number | null>(null);
  const [forceRerender, setForceRerender] = React.useState(false);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    dragItem.current = index;
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => setForceRerender(s => !s), 0);
  };

  const handleDragEnter = (e: React.DragEvent, index: number) => {
    dragOverItem.current = index;
    setForceRerender(s => !s);
  };

  const handleDragLeave = () => {
    dragOverItem.current = null;
    setForceRerender(s => !s);
  };
  
  const handleDrop = () => {
    if (dragItem.current !== null && dragOverItem.current !== null && dragItem.current !== dragOverItem.current) {
      const newExercises = [...exercises];
      const draggedItemContent = newExercises.splice(dragItem.current, 1)[0];
      newExercises.splice(dragOverItem.current, 0, draggedItemContent);
      reorderExercises(newExercises);
    }
    dragItem.current = null;
    dragOverItem.current = null;
    setForceRerender(s => !s);
  };
  
  return (
    <>
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Ejercicios Sugeridos</h2>
          <button onClick={openAddModal} className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-transform hover:translate-y-[-1px] shadow-sm">
            Añadir Ejercicio
          </button>
        </div>
        <div className="space-y-3">
          {exercises.map((ex, index) => {
            const isDragging = dragItem.current === index;
            const isDragOver = dragOverItem.current === index;
            return (
              <div 
                key={ex.id} 
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragEnter={(e) => handleDragEnter(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onDragEnd={handleDrop} // onDragEnd also triggers drop logic for cleanup
                onDragOver={(e) => e.preventDefault()}
                className={`flex items-center gap-3 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg transition-all duration-150 ${isDragging ? 'opacity-50' : 'opacity-100'} ${isDragOver ? 'border-t-2 border-blue-500' : 'border-t-2 border-transparent'}`}
              >
                <div className="cursor-move touch-none text-slate-400 dark:text-slate-500" aria-label="Arrastrar para reordenar">
                  <GripVerticalIcon />
                </div>
                <span className="text-2xl w-8 h-8 flex items-center justify-center text-slate-700 dark:text-slate-300">{renderIcon(ex.icon)}</span>
                <span className="font-medium text-slate-700 dark:text-slate-300">{ex.name}</span>
                <span className="text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded-full">{ex.duration}s</span>
                <div className="ml-auto flex items-center gap-2">
                  <button onClick={() => openEditModal(ex)} aria-label={`Editar ${ex.name}`} className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-500 dark:text-slate-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                  </button>
                  <button onClick={() => deleteExercise(ex.id)} aria-label={`Eliminar ${ex.name}`} className="p-1.5 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50 text-red-500 dark:text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                  </button>
                </div>
              </div>
            );
          })}
          {exercises.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400 py-4">No hay ejercicios. ¡Añade uno para empezar!</p>
          )}
        </div>
      </div>
      
      {isModalOpen && editingExercise && (
        <ExerciseModal
          exercise={editingExercise}
          onSave={saveExercise}
          onClose={closeModal}
        />
      )}
    </>
  );
};