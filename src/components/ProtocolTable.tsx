import React from 'react';
import type { ProtocolRule } from '../types/program';

interface ProtocolTableProps {
  rules: ProtocolRule[];
}

export const ProtocolTable: React.FC<ProtocolTableProps> = ({ rules }) => {
  return (
    <section aria-labelledby="protocol-heading" className="mt-10 pt-6 border-t border-line">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
        <h2
          id="protocol-heading"
          className="font-sans font-bold text-base sm:text-lg tracking-heading text-ink text-left"
        >
          Протокол и прогрессия
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted tabular-nums">
          БАЗОВЫЕ ПРАВИЛА ЦИКЛА // 01–03
        </span>
      </div>

      {/* Laconic 3-column borderless table (hairline dividers only, no card boxes) */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border-t border-b border-line text-left">
          <thead className="sr-only">
            <tr>
              {rules.map((rule) => (
                <th key={rule.code} scope="col">
                  {rule.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="grid grid-cols-1 divide-y divide-line md:table-row md:divide-y-0 md:divide-x">
              {rules.map((rule) => (
                <td
                  key={rule.code}
                  className="py-4 md:py-4 md:px-5 first:md:pl-0 last:md:pr-0 align-top md:w-1/3"
                >
                  <div className="flex items-baseline gap-2 mb-1.5">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-muted">
                      {rule.code}
                    </span>
                    <h3 className="font-sans font-bold text-sm tracking-heading text-ink text-left">
                      {rule.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted text-left">{rule.body}</p>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
