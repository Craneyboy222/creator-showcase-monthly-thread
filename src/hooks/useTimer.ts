import { useState, useEffect, useRef } from 'react';

function useTimer(initialSeconds: number = 0): [number, () => void, () => void, () => void] {
  const [seconds, setSeconds] = useState(initialSeconds);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const stop = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const reset = () => {
    stop();
    setSeconds(initialSeconds);
  };

  useEffect(() => {
    return stop;
  }, []);

  return [seconds, start, stop, reset];
}

export default useTimer;