import type { LessonVisual } from '../types/curriculum';

const COLOR_STYLES = {
  green: { bg: '#EDF7E6', border: '#B9DF9C', text: '#2E5D0E' },
  teal: { bg: '#E7F6F7', border: '#A3DCDF', text: '#0B5D61' },
  amber: { bg: '#FDF5DF', border: '#F1D083', text: '#875300' },
  magenta: { bg: '#FCEBF3', border: '#EEB4CF', text: '#8C174B' },
  coral: { bg: '#FDEEE8', border: '#F4BEA9', text: '#943210' },
  slate: { bg: '#F3F5F8', border: '#D7DEE7', text: '#334155' },
};

interface LessonDiagramProps {
  visual: LessonVisual;
  accentColor: string;
}

export function LessonDiagram({ visual, accentColor }: LessonDiagramProps) {
  if (visual.type === 'sentence_blocks') {
    return (
      <figure className="rounded-2xl bg-white border border-[#E5E8E0] p-6">
        <figcaption className="font-display text-lg font-bold text-[#18222F] mb-1">
          {visual.title}
        </figcaption>
        {visual.caption && (
          <p className="text-sm text-[#526071] mb-5">{visual.caption}</p>
        )}
        <div className="space-y-4">
          {visual.rows.map((row, rIdx) => (
            <div
              key={rIdx}
              className="flex flex-wrap items-start gap-2.5 pt-2 first:pt-0"
            >
              {row.label && (
                <span className="text-xs font-semibold text-[#64748B] w-24 shrink-0 pt-2.5">
                  {row.label}
                </span>
              )}
              <div className="flex flex-wrap gap-2.5 flex-1">
                {row.tokens.map((tok, tIdx) => {
                  const palette = COLOR_STYLES[tok.color ?? 'slate'];
                  return (
                    <div
                      key={tIdx}
                      className="rounded-xl px-3.5 py-2 border text-center"
                      style={{
                        backgroundColor: palette.bg,
                        borderColor: palette.border,
                      }}
                    >
                      <div className="text-base font-bold text-[#18222F]">
                        {tok.text}
                      </div>
                      {tok.role && (
                        <div
                          className="text-xs font-semibold mt-0.5"
                          style={{ color: palette.text }}
                        >
                          {tok.role}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  if (visual.type === 'table') {
    return (
      <figure className="rounded-2xl bg-white border border-[#E5E8E0] p-6">
        <figcaption className="font-display text-lg font-bold text-[#18222F] mb-1">
          {visual.title}
        </figcaption>
        {visual.caption && (
          <p className="text-sm text-[#526071] mb-4">{visual.caption}</p>
        )}
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2E6DC]">
                {visual.headers.map((header, idx) => (
                  <th
                    key={idx}
                    className="py-2.5 px-3 font-display font-bold text-[#18222F] whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF2EC]">
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#FAFBF8] transition-colors">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2.5 px-3 ${
                        cIdx === 0
                          ? 'font-semibold text-[#18222F] whitespace-nowrap'
                          : 'text-[#334155]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    );
  }

  if (visual.type === 'word_tree') {
    return (
      <figure className="rounded-2xl bg-white border border-[#E5E8E0] p-6">
        <figcaption className="font-display text-lg font-bold text-[#18222F] mb-5">
          {visual.title}
        </figcaption>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div
            className="shrink-0 w-44 rounded-2xl p-4 text-center text-white shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            <div className="text-xs font-medium opacity-90">
              {visual.rootLabel}
            </div>
            <div className="font-display text-2xl font-extrabold mt-0.5">
              {visual.root}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 w-full">
            {visual.branches.map((branch, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E5E8E0] bg-[#FAFBF8] px-4 py-3"
              >
                <div className="font-display font-bold text-[#18222F] text-base">
                  {branch.word}
                </div>
                <div className="text-xs text-[#526071] mt-0.5">
                  {branch.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </figure>
    );
  }

  if (visual.type === 'comparison') {
    return (
      <figure className="rounded-2xl bg-white border border-[#E5E8E0] p-6">
        <figcaption className="font-display text-lg font-bold text-[#18222F] mb-5">
          {visual.title}
        </figcaption>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visual.columns.map((col, idx) => {
            const palette = COLOR_STYLES[col.accent];
            return (
              <div
                key={idx}
                className="rounded-xl p-5 border"
                style={{
                  backgroundColor: palette.bg,
                  borderColor: palette.border,
                }}
              >
                <div
                  className="font-display text-lg font-bold"
                  style={{ color: palette.text }}
                >
                  {col.heading}
                </div>
                <p className="text-xs font-medium text-[#475569] mt-0.5 mb-3">
                  {col.subtitle}
                </p>
                <ul className="space-y-1.5 text-sm text-[#18222F]">
                  {col.examples.map((ex, eIdx) => (
                    <li key={eIdx} className="leading-relaxed">
                      • {ex}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </figure>
    );
  }

  // visual.type === 'steps'
  return (
    <figure className="rounded-2xl bg-white border border-[#E5E8E0] p-6">
      <figcaption className="font-display text-lg font-bold text-[#18222F] mb-5">
        {visual.title}
      </figcaption>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visual.steps.map((step) => (
          <div
            key={step.stepNumber}
            className="rounded-xl border border-[#E5E8E0] bg-[#FAFBF8] p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center font-display text-sm font-bold text-white shrink-0"
                  style={{ backgroundColor: accentColor }}
                >
                  {step.stepNumber}
                </span>
                <h4 className="font-display font-bold text-sm text-[#18222F]">
                  {step.heading}
                </h4>
              </div>
              <p className="text-xs text-[#526071] leading-relaxed">
                {step.detail}
              </p>
            </div>
            <p className="mt-3 pt-2.5 border-t border-[#E6E9E1] text-xs font-semibold text-[#18222F]">
              {step.example}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}
