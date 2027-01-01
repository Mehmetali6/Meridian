import { useLang } from '@/lib/i18n';

function labelFor(value: number, labels: Record<string, string>): string {
  if (value < 25) return labels.extremeFear;
  if (value < 45) return labels.fear;
  if (value < 56) return labels.neutral;
  if (value < 76) return labels.greed;
  return labels.extremeGreed;
}

function colorFor(value: number): string {
  if (value < 25) return '#ef4444';
  if (value < 45) return '#f97316';
  if (value < 56) return '#eab308';
  if (value < 76) return '#84cc16';
  return '#22c55e';
}

export function FearGreedGauge({ value }: { value: number | null }) {
  const { t } = useLang();

  const angle = value !== null ? (value / 100) * 180 - 90 : -90;
  const color = value !== null ? colorFor(value) : '#475569';

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <h2 className="font-display text-base font-bold text-white">{t.fearGreed}</h2>

      {value === null ? (
        <p className="mt-6 text-sm text-slate-400">{t.fgLoading}</p>
      ) : (
        <div className="mt-4 flex flex-col items-center">
          <svg viewBox="0 0 200 110" className="w-full max-w-[260px]">
            <path d="M 15 100 A 85 85 0 0 1 185 100" fill="none" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" />
            <path
              d="M 15 100 A 85 85 0 0 1 185 100"
              fill="none"
              stroke={color}
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={`${(value / 100) * 267} 267`}
              style={{ transition: 'stroke-dasharray 0.6s ease, stroke 0.6s ease' }}
            />
            <g transform={`rotate(${angle} 100 100)`} style={{ transition: 'transform 0.6s ease' }}>
              <line x1="100" y1="100" x2="100" y2="32" stroke={color} strokeWidth="4" strokeLinecap="round" />
              <circle cx="100" cy="100" r="7" fill={color} />
            </g>
          </svg>
          <p className="mt-2 font-display text-3xl font-bold tabular-nums" style={{ color }}>
            {value}
          </p>
          <p className="mt-1 text-sm font-semibold" style={{ color }}>
            {labelFor(value, t.fgLabels as unknown as Record<string, string>)}
          </p>
        </div>
      )}
    </div>
  );
}
