import { useEffect, useRef, useState, useCallback } from "react";

export default function useSessionTimer() {
  const startTimeRef = useRef<number>(Date.now());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [duration, setDuration] = useState<number>(0);

  const reset = useCallback(() => {
    startTimeRef.current = Date.now();
    setDuration(0);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setDuration(Date.now() - startTimeRef.current);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    startTime: startTimeRef.current,
    duration,
    reset,
  };
}