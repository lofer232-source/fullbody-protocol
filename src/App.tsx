import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { RotateCcw } from 'lucide-react';
import rawProgramData from './data/program.json';
import type {
  ProgramConfig,
  WeightsMap,
  CompletedSetsMap,
} from './types/program';
import { useRestTimer } from './hooks/useRestTimer';
import { RestTimer } from './components/RestTimer';
import { ExerciseRow } from './components/ExerciseRow';
import { ProtocolTable } from './components/ProtocolTable';

const programData = rawProgramData as ProgramConfig;

const STORAGE_KEYS = {
  activeDay: 'fb_protocol_active_day_v1',
  weights: 'fb_protocol_weights_v1',
  completed: 'fb_protocol_completed_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export const App: React.FC = () => {
  const [activeDayId, setActiveDayId] = useState<string>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.activeDay, programData.days[0].id);
    return programData.days.some((d) => d.id === saved) ? saved : programData.days[0].id;
  });

  const [weights, setWeights] = useState<WeightsMap>(() =>
    readStorage<WeightsMap>(STORAGE_KEYS.weights, {})
  );

  const [completedSets, setCompletedSets] = useState<CompletedSetsMap>(() =>
    readStorage<CompletedSetsMap>(STORAGE_KEYS.completed, {})
  );

  const timer = useRestTimer(90);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.activeDay, activeDayId);
  }, [activeDayId]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.weights, weights);
  }, [weights]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.completed, completedSets);
  }, [completedSets]);

  const activeDay = useMemo(
    () => programData.days.find((d) => d.id === activeDayId) ?? programData.days[0],
    [activeDayId]
  );

  const dayProgress = useMemo(() => {
    let total = 0;
    let done = 0;
    activeDay.exercises.forEach((ex) => {
      total += ex.sets;
      const saved = completedSets[ex.id] ?? [];
      for (let i = 0; i < ex.sets; i += 1) {
        if (saved[i]) done += 1;
      }
    });
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, done, percent };
  }, [activeDay, completedSets]);

  const handleWeightChange = useCallback((exerciseId: string, value: string) => {
    setWeights((prev) => ({
      ...prev,
      [exerciseId]: value,
    }));
  }, []);

  const handleWeightBlur = useCallback((exerciseId: string) => {
    setWeights((prev) => {
      const current = prev[exerciseId];
      if (current !== undefined && current.trim() === '') {
        const next = { ...prev };
        delete next[exerciseId];
        return next;
      }
      return prev;
    });
  }, []);

  const handleToggleSet = useCallback(
    (exerciseId: string, setIndex: number, totalSets: number) => {
      setCompletedSets((prev) => {
        const currentArr = Array.from(
          { length: totalSets },
          (_, idx) => Boolean(prev[exerciseId]?.[idx])
        );
        currentArr[setIndex] = !currentArr[setIndex];
        return {
          ...prev,
          [exerciseId]: currentArr,
        };
      });
    },
    []
  );

  const handleResetDay = useCallback(() => {
    setCompletedSets((prev) => {
      const next = { ...prev };
      activeDay.exercises.forEach((ex) => {
        delete next[ex.id];
      });
      return next;
    });
  }, [activeDay]);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="max-w-[1280px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-4 pb-32 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-5 lg:gap-8 items-start">
          {/* LEFT STICKY SIDEBAR: Program Passport + Day Tabs + Progress + Desktop Rest Timer */}
          <aside className="lg:sticky lg:top-8 bg-surface border border-line rounded">
            {/* Program Passport */}
            <div className="p-4">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted tabular-nums">
                <span>ПРОТОКОЛ // {programData.programMeta.code}</span>
                <span>{programData.programMeta.frequency}</span>
              </div>

              <h1 className="mt-1.5 font-sans font-extrabold text-2xl tracking-heading text-ink text-left leading-tight">
                {programData.programMeta.title}
              </h1>
              <p className="mt-0.5 text-xs text-muted text-left">
                {programData.programMeta.subtitle}
              </p>

              <div className="mt-3.5 pt-3 border-t border-line grid grid-cols-2 gap-3">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    Сплит-цикл
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-semibold tabular-nums text-ink">
                    {programData.programMeta.cycle}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">
                    Отдых меж подх.
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-semibold tabular-nums text-ink">
                    {programData.programMeta.restRange}
                  </span>
                </div>
              </div>
            </div>

            {/* Day Switcher Tabs */}
            <div className="border-t border-line p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Выбор тренировки
                </span>
                <span className="font-mono text-[11px] text-muted tabular-nums">
                  {activeDay.focus}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Дни тренировочной программы"
                className="grid grid-cols-3 gap-1.5"
              >
                {programData.days.map((day) => {
                  const isActive = day.id === activeDay.id;
                  return (
                    <button
                      key={day.id}
                      id={`tab-${day.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${day.id}`}
                      onClick={() => setActiveDayId(day.id)}
                      className={`h-10 rounded border font-mono text-xs font-semibold tracking-wide cursor-pointer active:translate-y-[1px] transition-colors ${
                        isActive
                          ? 'bg-accent border-accent text-ink'
                          : 'bg-bg border-line text-muted hover:text-ink hover:border-ink'
                      }`}
                    >
                      {day.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Workout Progress */}
            <div className="border-t border-line p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Прогресс тренировки
                </span>
                <span className="font-mono text-xs text-muted tabular-nums">
                  {String(dayProgress.done).padStart(2, '0')} /{' '}
                  {String(dayProgress.total).padStart(2, '0')} подх.
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-mono text-3xl font-bold tabular-nums text-ink leading-none">
                  {dayProgress.percent}%
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {dayProgress.percent === 100 ? 'ДЕНЬ ЗАКРЫТ' : 'В РАБОТЕ'}
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={dayProgress.percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Общий прогресс текущей тренировки"
                className="mt-3 h-2 w-full bg-bg border border-line rounded overflow-hidden"
              >
                <div
                  className="h-full bg-ink transition-[width] duration-200 ease-out"
                  style={{ width: `${dayProgress.percent}%` }}
                />
              </div>
            </div>

            {/* Embedded Rest Timer (Desktop) */}
            <RestTimer timer={timer} variant="sidebar" />
          </aside>

          {/* RIGHT WORKSPACE: Exercise Sheet + Bottom Reference Table */}
          <main className="min-w-0">
            <section
              id={`panel-${activeDay.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeDay.id}`}
              className="bg-surface border border-line rounded"
            >
              {/* Day Sheet Header */}
              <header className="px-3.5 py-3.5 sm:px-5 sm:py-4 border-b border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-muted tabular-nums">
                    РАБОЧИЙ ЛИСТ // {String(activeDay.exercises.length).padStart(2, '0')} УПРАЖНЕНИЙ
                  </div>
                  <h2 className="mt-0.5 font-sans font-extrabold text-lg sm:text-xl tracking-heading text-ink text-left leading-snug">
                    {activeDay.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleResetDay}
                  className="self-start sm:self-auto h-9 px-3 rounded bg-bg border border-line text-muted hover:text-ink hover:border-ink font-sans text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Сбросить день</span>
                </button>
              </header>

              {/* Desktop Table Column Header */}
              <div
                aria-hidden="true"
                className="hidden xl:grid xl:grid-cols-[32px_minmax(240px,1fr)_104px_148px_168px] xl:gap-4 px-5 py-2.5 border-b border-line bg-bg font-mono text-[10px] uppercase tracking-wider text-muted"
              >
                <span>№</span>
                <span>Упражнение и техника</span>
                <span>Объем</span>
                <span>Вес / Режим</span>
                <span>Подходы</span>
              </div>

              {/* Exercise Rows */}
              <div>
                {activeDay.exercises.map((exercise) => (
                  <ExerciseRow
                    key={exercise.id}
                    exercise={exercise}
                    weightValue={weights[exercise.id] ?? exercise.defaultWeight}
                    completedSets={completedSets[exercise.id] ?? []}
                    onWeightChange={handleWeightChange}
                    onWeightBlur={handleWeightBlur}
                    onToggleSet={handleToggleSet}
                  />
                ))}
              </div>
            </section>

            {/* Reference Protocol & Progression Table */}
            <ProtocolTable rules={programData.protocolRules} />
          </main>
        </div>
      </div>

      {/* Fixed Bottom Rest Timer Bar (Mobile) */}
      <RestTimer timer={timer} variant="mobileBar" />
    </div>
  );
};

export default App;
