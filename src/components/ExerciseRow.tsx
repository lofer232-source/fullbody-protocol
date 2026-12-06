import React from 'react';
import type { Exercise } from '../types/program';

interface ExerciseRowProps {
  exercise: Exercise;
  weightValue: string;
  completedSets: boolean[];
  onWeightChange: (exerciseId: string, value: string) => void;
  onWeightBlur: (exerciseId: string) => void;
  onToggleSet: (exerciseId: string, setIndex: number, totalSets: number) => void;
}

export const ExerciseRow: React.FC<ExerciseRowProps> = ({
  exercise,
  weightValue,
  completedSets,
  onWeightChange,
  onWeightBlur,
  onToggleSet,
}) => {
  const inputId = `weight-${exercise.id}`;
  const setsArray = Array.from({ length: exercise.sets }, (_, idx) => Boolean(completedSets[idx]));
  const allCompleted = setsArray.length > 0 && setsArray.every(Boolean);

  return (
    <div className="px-3.5 py-3.5 sm:px-5 sm:py-4 border-b border-line last:border-b-0 xl:grid xl:grid-cols-[32px_minmax(240px,1fr)_104px_148px_168px] xl:items-center xl:gap-4">
      {/* 01. Index + Title + Technique (Mobile combined header, XL separate columns) */}
      <div className="hidden xl:block font-mono text-xs font-semibold tabular-nums text-muted">
        {exercise.number}
      </div>

      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-2.5 xl:block">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="xl:hidden font-mono text-xs font-semibold tabular-nums text-muted shrink-0">
              {exercise.number}
            </span>
            <h3
              className={`font-sans font-bold text-[15px] leading-snug tracking-heading text-left transition-colors ${
                allCompleted ? 'text-muted' : 'text-ink'
              }`}
            >
              {exercise.name}
            </h3>
          </div>

          <span className="xl:hidden font-mono text-xs font-medium tabular-nums text-ink shrink-0 bg-bg border border-line rounded px-2 py-0.5">
            {exercise.volume}
          </span>
        </div>

        <p className="mt-1 text-xs leading-relaxed text-muted text-left xl:mt-0.5">
          {exercise.technique}
        </p>
      </div>

      {/* Desktop Target Volume */}
      <div className="hidden xl:block font-mono text-xs font-medium tabular-nums text-ink">
        {exercise.volume}
      </div>

      {/* Controls Strip: Working Weight Input + Tactile Set Checkboxes */}
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2.5 xl:mt-0 xl:contents">
        <div className="w-[134px] sm:w-[152px] xl:w-full">
          <label
            htmlFor={inputId}
            className="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1 xl:sr-only"
          >
            {exercise.inputLabel}
          </label>
          <div className="relative">
            <input
              id={inputId}
              type="text"
              value={weightValue}
              onChange={(e) => onWeightChange(exercise.id, e.target.value)}
              onBlur={() => onWeightBlur(exercise.id)}
              placeholder={exercise.defaultWeight}
              aria-label={`${exercise.name} — ${exercise.inputLabel}`}
              className="w-full h-9 px-2.5 rounded bg-bg border border-line font-mono text-xs tabular-nums text-ink placeholder:text-muted hover:border-muted transition-colors"
            />
          </div>
        </div>

        <div className="xl:justify-self-start">
          <span className="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1 xl:sr-only">
            {exercise.sets === 1 ? 'Выполнение' : 'Подходы'}
          </span>
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label={`Подходы: ${exercise.name}`}
          >
            {setsArray.map((isDone, idx) => (
              <button
                key={idx}
                type="button"
                role="checkbox"
                aria-checked={isDone}
                aria-label={`${exercise.name}: подход ${idx + 1} из ${exercise.sets}`}
                onClick={() => onToggleSet(exercise.id, idx, exercise.sets)}
                className={`w-9 h-9 rounded border font-mono text-xs font-semibold tabular-nums inline-flex items-center justify-center select-none cursor-pointer active:translate-y-[1px] transition-colors ${
                  isDone
                    ? 'bg-accent border-accent text-ink'
                    : 'bg-bg border-line text-muted hover:text-ink hover:border-ink'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
