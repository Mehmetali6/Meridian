import { useLang } from '@/lib/i18n';
import type { MarketState } from '@/lib/markets';
import { formatUsd } from '@/lib/format';

const OZ_GRAMS = 31.1035;

const WEIGHTS: { label: string; grams: number }[] = [
  { label: '1 Gram', grams: 1 },
  { label: '1 Troy Ounce', grams: OZ_GRAMS },
  { label: '10 Grams', grams: 10 },
  { label: '100 Grams', grams: 100 },
  { label: '1 Kilogram', grams: 1000 },
];

export function GoldWeightTable({ state }: { state: MarketState }) {
  const { t } = useLang();

  const usdPerGram = state.xauUsd / OZ_GRAMS;
  const eurPerUsd = state.fx.EURUSD || 1.0842; // USD per EUR inverted
  const gbpPerUsd = state.fx.GBPUSD || 1.289;
  const usdPerEur = 1 / eurPerUsd;

  const value = (grams: number) => ({
    usd: grams * usdPerGram,
    eur: (grams * usdPerGram) * usdPerEur,
    gbp: (grams * usdPerGram) * gbpPerUsd,
  });

  return (
    <div className="rounded-2xl border border-amber-800/40 bg-slate-900/70 p-5">
      <h2 className="font-display text-base font-bold text-white">{t.weightTable.title}</h2>
      <p className="mt-1 text-xs text-slate-400">{t.weightTable.subtitle}</p>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-left text-[10px] uppercase tracking-widest text-slate-500">
              <th className="py-2 pr-4 font-semibold">{t.weightTable.weight}</th>
              <th className="py-2 px-4 text-right font-semibold text-amber-300">{t.weightTable.usd}</th>
              <th className="py-2 px-4 text-right font-semibold">{t.weightTable.eur}</th>
              <th className="py-2 pl-4 text-right font-semibold">{t.weightTable.gbp}</th>
            </tr>
          </thead>
          <tbody>
            {WEIGHTS.map((w) => {
              const v = value(w.grams);
              return (
                <tr key={w.label} className="border-b border-slate-800/50 last:border-0">
                  <td className="py-2.5 pr-4 font-medium text-white">{w.label}</td>
                  <td className="py-2.5 px-4 text-right font-semibold tabular-nums text-amber-300">
                    {formatUsd(v.usd)}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-slate-300">
                    €{formatUsd(v.eur).replace('$', '')}
                  </td>
                  <td className="py-2.5 pl-4 text-right tabular-nums text-slate-300">
                    £{formatUsd(v.gbp).replace('$', '')}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
