import { useState, useEffect, useRef, useCallback } from 'react';
import { primeAudioContext, playTimerCompleteSignal } from '../utils/audio';

export const TIMER_PRESETS = [60, 90, 120] as const;
export type TimerPreset = (typeof TIMER_PRESETS)[number];

export interface RestTimerController {
  preset: TimerPreset;
  remainingSeconds: number;
  isRunning: boolean;
  isFinished: boolean;
  formattedTime: string;
  selectPreset: (seconds: TimerPreset) => void;
  toggleStartPause: () => void;
  resetTimer: () => void;
}

export function formatTimerSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function useRestTimer(initialPreset: TimerPreset = 90): RestTimerController {
  const [preset, setPreset] = useState<TimerPreset>(initialPreset);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(initialPreset);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const endTimestampRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;

    const tick = () => {
      if (endTimestampRef.current === null) return;
      const diffMs = endTimestampRef.current - Date.now();
      if (diffMs <= 0) {
        endTimestampRef.current = null;
        setRemainingSeconds(0);
        setIsRunning(false);
        setIsFinished(true);
        playTimerCompleteSignal();
      } else {
        setRemainingSeconds(Math.ceil(diffMs / 1000));
      }
    };

    tick();
    const intervalId = window.setInterval(tick, 200);
    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const selectPreset = useCallback((seconds: TimerPreset) => {
    primeAudioContext();
    endTimestampRef.current = null;
    setPreset(seconds);
    setRemainingSeconds(seconds);
    setIsRunning(false);
    setIsFinished(false);
  }, []);

  const toggleStartPause = useCallback(() => {
    primeAudioContext();
    setIsRunning((prevRunning) => {
      if (prevRunning) {
        if (endTimestampRef.current !== null) {
          const left = Math.max(0, Math.ceil((endTimestampRef.current - Date.now()) / 1000));
          setRemainingSeconds(left);
        }
        endTimestampRef.current = null;
        return false;
      }

      const startFrom = remainingSeconds <= 0 ? preset : remainingSeconds;
      setRemainingSeconds(startFrom);
      setIsFinished(false);
      endTimestampRef.current = Date.now() + startFrom * 1000;
      return true;
    });
  }, [preset, remainingSeconds]);

  const resetTimer = useCallback(() => {
    endTimestampRef.current = null;
    setIsRunning(false);
    setIsFinished(false);
    setRemainingSeconds(preset);
  }, [preset]);

  return {
    preset,
    remainingSeconds,
    isRunning,
    isFinished,
    formattedTime: formatTimerSeconds(remainingSeconds),
    selectPreset,
    toggleStartPause,
    resetTimer,
  };
}
