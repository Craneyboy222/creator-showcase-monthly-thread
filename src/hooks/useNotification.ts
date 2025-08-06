import { useEffect } from 'react';

function useNotification(title: string, options?: NotificationOptions) {
  useEffect(() => {
    if (Notification.permission === 'granted') {
      new Notification(title, options);
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification(title, options);
        }
      });
    }
  }, [title, options]);
}

export default useNotification;