import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';

interface SessionDef {
  key: string;
  label: string;
  /** open/close hours in UTC (24h) */
  openUtc: number;
  closeUtc: number;
}

const SESSIONS: SessionDef[] = [
  { key: 'newYork', label: 'New York (NYSE/COMEX)', openUtc: 14, closeUtc: 21 },
  { key: 'london', label: 'London (LBMA)', openUtc: 8, closeUtc: 17 },
  { key: 'zurich', label: 'Zurich', openUtc: 7, closeUtc: 16 },
  { key: 'tokyo', label: 'Tokyo (TGE)', openUtc: 0, closeUtc: 6 },
];

function isOpen(def: SessionDef, nowUtcHour: number): boolean {
  return nowUtcHour >= def.openUtc && nowUtcHour < def.closeUtc;
}

export function MarketSessions() {
  const { t } = useLang();
  const [nowHour, setNowHour] = useState(() => new Date().getUTCHours());

  useEffect(() => {
    const id = setInterval(() => setNowHour(new Date().getUTCHours()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <h2 className="mb-3 font-display text-xs font-bold uppercase tracking-widest text-slate-400">
        {t.sessions.title}
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SESSIONS.map((s) => {
          const open = isOpen(s, nowHour);
          return (
            <div
              key={s.key}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 ${
                open ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <span className={`truncate text-xs font-medium ${open ? 'text-emerald-300' : 'text-slate-400'}`}>
                {t.sessions[s.key as 'newYork' | 'london' | 'zurich' | 'tokyo']}
              </span>
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${open ? 'bg-emerald-400 animate-pulse-dot' : 'bg-slate-600'}`}
                aria-label={open ? t.sessions.open : t.sessions.closed}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
