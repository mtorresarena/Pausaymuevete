import { useState, useEffect, useCallback, useRef } from 'react';
import { Toast } from '../types';

let nextToastId = 0;

export const useNotifications = () => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const titleBlinkIntervalRef = useRef<number | null>(null);
  
  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };
  
  const addToast = useCallback((message: string, emoji: string) => {
    const id = nextToastId++;
    setToasts(prev => [...prev, { id, message, emoji }]);
    setTimeout(() => removeToast(id), 4000);
  }, []);

  const stopTitleBlinking = useCallback(() => {
    if (titleBlinkIntervalRef.current) {
      clearInterval(titleBlinkIntervalRef.current);
      titleBlinkIntervalRef.current = null;
      // The title will be restored by the main app's useEffect
    }
  }, []);

  const startTitleBlinking = useCallback((originalTitle: string) => {
    if (titleBlinkIntervalRef.current) return;
    let isBlinking = true;
    titleBlinkIntervalRef.current = window.setInterval(() => {
      document.title = isBlinking ? '🔔 ¡Alerta!' : originalTitle;
      isBlinking = !isBlinking;
    }, 1200);
  }, []);

  const sendSystemNotification = useCallback((title: string, body: string) => {
    // Only send a notification if permission is granted AND the tab is in the background.
    if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
      const notification = new Notification(title, { body, icon: './favicon.ico' });
      notification.onclick = () => {
        window.focus();
        stopTitleBlinking();
      };
      startTitleBlinking(document.title);
    }
  }, [startTitleBlinking, stopTitleBlinking]);

  useEffect(() => {
    const requestPermission = async () => {
      if (!('Notification' in window)) return;
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
    };
    // Request permission silently on load if not already determined
    requestPermission();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        stopTitleBlinking();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopTitleBlinking();
    };
  }, [stopTitleBlinking]);
  
  return { toasts, addToast, sendSystemNotification };
};