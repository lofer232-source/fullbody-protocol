import React from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { TIMER_PRESETS, type RestTimerController } from '../hooks/useRestTimer';

interface RestTimerProps {
  timer: RestTimerController;
  variant: 'sidebar' | 'mobileBar';
}

export const RestTimer: React.FC<RestTimerProps> = ({ timer, variant }) => {
  const {
    preset,
    isRunning,
    isFinished,
    formattedTime,
    selectPreset,
    toggleStartPause,
    resetTimer,
  } = timer;

  const statusText = isRunning ? 'ОТСЧЕТ' : isFinished ? 'ЗАВЕРШЕН' : 'ГОТОВ';

  if (variant === 'mobileBar') {
    return (
      <aside
        aria-label="Таймер отдыха"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-line px-3.5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-muted">
              <Timer className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-wider">
                Таймер · {statusText}
              </span>
            </div>
            <div className="flex items-center gap-1" role="group" aria-label="Пресеты времени отдыха">
              {TIMER_PRESETS.map((sec) => {
                const isSelected = preset === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => selectPreset(sec)}
                    aria-pressed={isSelected}
                    className={`h-6 px-2 rounded border font-mono text-[11px] tabular-nums cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-bg border-ink text-ink font-semibold'
                        : 'bg-bg border-line text-muted hover:text-ink hover:border-muted'
                    }`}
                  >
                    {sec}с
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3">
            <div
              className="font-mono text-[28px] font-bold tabular-nums leading-none tracking-tight text-ink"
              aria-live="off"
            >
              {formattedTime}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleStartPause}
                className="h-9 px-3.5 rounded bg-accent border border-accent text-ink font-sans text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-transform"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Пауза</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Старт</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={resetTimer}
                className="h-9 px-3 rounded bg-bg border border-line text-muted hover:text-ink hover:border-ink font-sans text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Сброс</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <div className="hidden lg:block border-t border-line p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-muted">
          <Timer className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-wider">Таймер отдыха</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted tabular-nums">
          {statusText}
        </span>
      </div>

      <div className="mt-3 bg-bg border border-line rounded px-3.5 py-3 flex items-baseline justify-between">
        <span className="font-mono text-4xl font-bold tabular-nums tracking-tight text-ink leading-none">
          {formattedTime}
        </span>
        <span className="font-mono text-[11px] text-muted tabular-nums uppercase">
          {preset} сек
        </span>
      </div>

      <div
        className="mt-2.5 grid grid-cols-3 gap-1.5"
        role="group"
        aria-label="Пресеты времени отдыха"
      >
        {TIMER_PRESETS.map((sec) => {
          const isSelected = preset === sec;
          return (
            <button
              key={sec}
              type="button"
              onClick={() => selectPreset(sec)}
              aria-pressed={isSelected}
              className={`h-8 rounded border font-mono text-xs tabular-nums cursor-pointer transition-colors ${
                isSelected
                  ? 'bg-bg border-ink text-ink font-semibold'
                  : 'bg-bg border-line text-muted hover:text-ink hover:border-muted'
              }`}
            >
              {sec}с
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={toggleStartPause}
          className="h-9 rounded bg-accent border border-accent text-ink font-sans text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-transform"
        >
          {isRunning ? (
            <>
              <Pause className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Пауза</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span>Старт</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={resetTimer}
          className="h-9 rounded bg-bg border border-line text-muted hover:text-ink hover:border-ink font-sans text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer active:translate-y-[1px] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
          <span>Сброс</span>
        </button>
      </div>
    </div>
  );
};
