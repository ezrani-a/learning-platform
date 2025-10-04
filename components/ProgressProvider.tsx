'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type LessonProgress = Record<string, number>; // lessonId -> percent 0..100

interface ProgressContextValue {
  lessonProgress: LessonProgress;
  setLessonProgress: (lessonId: string, percent: number) => void;
  incrementLesson: (lessonId: string, delta?: number) => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [lessonProgress, setLessonProgressState] = useState<LessonProgress>({});

  const setLessonProgress = (lessonId: string, percent: number) => {
    setLessonProgressState(prev => ({ ...prev, [lessonId]: Math.max(0, Math.min(100, percent)) }));
  };

  const incrementLesson = (lessonId: string, delta: number = 10) => {
    setLessonProgressState(prev => {
      const next = (prev[lessonId] ?? 0) + delta;
      return { ...prev, [lessonId]: Math.max(0, Math.min(100, next)) };
    });
  };

  const value = useMemo<ProgressContextValue>(() => ({
    lessonProgress,
    setLessonProgress,
    incrementLesson,
  }), [lessonProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}


