import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProgressMap, Stage, StageResult } from '../data/types';
import { STAGES, nextRecommendedStage } from '../data/stages';

const STORAGE_KEY = 'paa:progress:v1';

interface ProgressContextValue {
  progress: ProgressMap;
  totalModules: number;
  completedCount: number;
  overallPercent: number;
  nextStage: Stage | null;
  markComplete: (id: string) => void;
  setProgress: (id: string, percent: number) => void;
  recordScore: (id: string, correct: number, total: number) => void;
  recordResult: (id: string, result: StageResult) => void;
  recordData: (id: string, data: unknown) => void;
  reset: (id: string) => void;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function load(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function clamp(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgressState] = useState<ProgressMap>(() => load());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // storage may be unavailable (private mode); progress still works in-memory
    }
  }, [progress]);

  const markComplete = useCallback((id: string) => {
    setProgressState((prev) => ({
      ...prev,
      [id]: { completed: true, progress: 100, completedAt: new Date().toISOString() },
    }));
  }, []);

  const setProgress = useCallback((id: string, percent: number) => {
    const p = clamp(percent);
    setProgressState((prev) => ({
      ...prev,
      [id]: { completed: p >= 100, progress: p, completedAt: p >= 100 ? new Date().toISOString() : prev[id]?.completedAt },
    }));
  }, []);

  const reset = useCallback((id: string) => {
    setProgressState((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const recordScore = useCallback((id: string, correct: number, total: number) => {
    const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
    setProgressState((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { completed: false, progress: 0 }), score: { correct, total, pct } },
    }));
  }, []);

  const recordResult = useCallback((id: string, result: StageResult) => {
    setProgressState((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { completed: false, progress: 0 }), result },
    }));
  }, []);

  const recordData = useCallback((id: string, data: unknown) => {
    setProgressState((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? { completed: false, progress: 0 }), data },
    }));
  }, []);

  const resetAll = useCallback(() => {
    setProgressState({});
  }, []);

  const value = useMemo<ProgressContextValue>(() => {
    const totalModules = STAGES.length;
    let completedCount = 0;
    let sum = 0;
    for (const s of STAGES) {
      const p = progress[s.id];
      if (p) {
        if (p.completed) completedCount += 1;
        sum += p.progress ?? 0;
      }
    }
    const overallPercent = totalModules === 0 ? 0 : Math.round(sum / totalModules);
    return {
      progress,
      totalModules,
      completedCount,
      overallPercent,
      nextStage: nextRecommendedStage(progress),
      markComplete,
      setProgress,
      recordScore,
      recordResult,
      recordData,
      reset,
      resetAll,
    };
  }, [progress, markComplete, setProgress, recordScore, recordResult, recordData, reset, resetAll]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider');
  return ctx;
}
