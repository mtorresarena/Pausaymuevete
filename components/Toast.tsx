import React from 'react';
import { Toast } from '../types';

interface ToastProps {
  toast: Toast;
}

const ToastMessage: React.FC<ToastProps> = ({ toast }) => (
    <div className="max-w-sm w-full bg-slate-800 dark:bg-slate-100 shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden">
        <div className="p-4">
            <div className="flex items-start">
                <div className="flex-shrink-0 text-2xl">{toast.emoji}</div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                    <p className="text-sm font-medium text-white dark:text-slate-900">{toast.message}</p>
                </div>
            </div>
        </div>
    </div>
);

interface ToastContainerProps {
    toasts: Toast[];
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts }) => (
  <div aria-live="assertive" className="fixed inset-0 flex items-end justify-end p-4 pointer-events-none sm:p-6 z-50">
    <div className="flex flex-col items-end space-y-4">
      {toasts.map(toast => (
        <ToastMessage key={toast.id} toast={toast} />
      ))}
    </div>
  </div>
);
