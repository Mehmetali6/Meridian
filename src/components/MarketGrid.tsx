import type { MarketState } from '@/lib/markets';
import { buildFxQuotes, buildMetalQuotes } from '@/lib/markets';
import { formatRate, formatSigned, formatSignedPct, formatUsd } from '@/lib/format';
import { useLang } from '@/lib/i18n';
import { RefreshCw, CloudOff } from 'lucide-react';

function ChangeCell({ pct, usd }: { pct: number; usd?: number }) {
  const up = pct >= 0;
  return (
    <td className={`px-4 py-2.5 text-right tabular-nums ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
      {usd !== undefined && `${formatSigned(usd)} / `}
      {formatSignedPct(pct)}
    </td>
  );
}

export function MarketGrid({ state, onRefresh }: { state: MarketState; onRefresh: () => void }) {
  const { t } = useLang();
  const fxQuotes = buildFxQuotes(state.fx);
  const metalQuotes = buildMetalQuotes(state);

  const timeStr = state.updatedAt
    ? state.updatedAt.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    : null;

  return (
    <div className="space-y-6">
      {/* Live feed indicator */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-semibold tracking-widest text-emerald-400">
            {t.feedLabel}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {timeStr && (
            <span className="text-[11px] tabular-nums text-slate-500">
              {t.lastUpdate} {timeStr} UTC
            </span>
          )}
          <button
            onClick={onRefresh}
            aria-label="Refresh market data"
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 active:scale-95"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {state.usingFallback && (
        <p className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
          <CloudOff className="h-4 w-4 shrink-0" />
          {t.refreshError}
        </p>
      )}

      {/* FX majors */}
      <section>
        <h2 className="mb-2 px-1 font-display text-sm font-bold uppercase tracking-widest text-slate-400">
          {t.fxSection}
        </h2>
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-left text-[10px] uppercase tracking-widest text-slate-500">
                  <th className="px-4 py-2.5 font-semibold">{t.tableHeaders.instrument}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.rate}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.change24h}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.bidAsk}</th>
                </tr>
              </thead>
              <tbody>
                {fxQuotes.map((q) => (
                  <tr key={q.pair} className="border-b border-slate-800/50 transition hover:bg-slate-800/40 last:border-0">
                    <td className="px-4 py-2.5 font-display font-semibold text-white">{q.pair}</td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-white">
                      {formatRate(q.rate)}
                    </td>
                    <ChangeCell pct={q.changePct} />
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">
                      {formatRate(q.bid)} / {formatRate(q.ask)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Metals */}
      <section>
        <h2 className="mb-2 px-1 font-display text-sm font-bold uppercase tracking-widest text-slate-400">
          {t.metalsSection}
        </h2>
        <div className="overflow-hidden rounded-2xl border border-amber-800/40 bg-slate-900/70">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-left text-[10px] uppercase tracking-widest text-slate-500">
                  <th className="px-4 py-2.5 font-semibold">{t.tableHeaders.instrument}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.spot}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.change24h}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.high}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.low}</th>
                </tr>
              </thead>
              <tbody>
                {metalQuotes.slice(0, 4).map((q) => (
                  <tr key={q.name} className="border-b border-slate-800/50 transition hover:bg-slate-800/40 last:border-0">
                    <td className="px-4 py-2.5">
                      <span className="font-display font-semibold text-white">{q.name}</span>
                      <span className="ml-2 text-[10px] uppercase text-slate-500">{q.unit}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-amber-300">
                      {formatUsd(q.price)}
                    </td>
                    <ChangeCell pct={q.changePct} usd={q.changeUsd} />
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">{formatUsd(q.high)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">{formatUsd(q.low)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Energy */}
      <section>
        <h2 className="mb-2 px-1 font-display text-sm font-bold uppercase tracking-widest text-slate-400">
          {t.energySection}
        </h2>
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-left text-[10px] uppercase tracking-widest text-slate-500">
                  <th className="px-4 py-2.5 font-semibold">{t.tableHeaders.instrument}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.spot}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.change24h}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.high}</th>
                  <th className="px-4 py-2.5 text-right font-semibold">{t.tableHeaders.low}</th>
                </tr>
              </thead>
              <tbody>
                {metalQuotes.slice(4).map((q) => (
                  <tr key={q.name} className="border-b border-slate-800/50 transition hover:bg-slate-800/40 last:border-0">
                    <td className="px-4 py-2.5">
                      <span className="font-display font-semibold text-white">{q.name}</span>
                      <span className="ml-2 text-[10px] uppercase text-slate-500">{q.unit}</span>
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-white">
                      {formatUsd(q.price)}
                    </td>
                    <ChangeCell pct={q.changePct} usd={q.changeUsd} />
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">{formatUsd(q.high)}</td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">{formatUsd(q.low)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
