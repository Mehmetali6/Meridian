import type { ReactNode } from 'react';

export function Field({
  label,
  value,
  onChange,
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-400">{label}</span>
      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3.5 text-base font-medium text-white placeholder:text-slate-600 outline-none transition focus:border-emerald-500/70 focus:ring-2 focus:ring-emerald-500/20"
        />
        {suffix && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-500">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

export function ResultRow({
  label,
  value,
  tone = 'neutral',
}: {
  label: string;
  value: string;
  tone?: 'neutral' | 'positive' | 'negative';
}) {
  const toneClass =
    tone === 'positive' ? 'text-emerald-400' : tone === 'negative' ? 'text-rose-400' : 'text-white';
  return (
    <div className="flex items-center justify-between border-b border-slate-800/70 py-3 last:border-0">
      <span className="text-sm text-slate-400">{label}</span>
      <span className={`font-display text-base font-semibold tabular-nums ${toneClass}`}>{value}</span>
    </div>
  );
}

export function ResultPanel({ children }: { children: ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 animate-fade-up">
      {children}
    </div>
  );
}

export function Hint({ text }: { text: string }) {
  return (
    <p className="mt-6 rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 px-4 py-4 text-sm leading-relaxed text-slate-500">
      {text}
    </p>
  );
}
