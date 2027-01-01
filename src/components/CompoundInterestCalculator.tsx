import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { parseAmount, formatCurrency, formatPercent } from '@/lib/format';
import { useLang } from '@/lib/i18n';

type State = { principal: string; monthly: string; years: string; rate: string };

const empty: State = { principal: '', monthly: '', years: '', rate: '' };

interface YearRow {
  year: number;
  contributed: number;
  balance: number;
}

export function CompoundInterestCalculator() {
  const { t } = useLang();
  const [state, setState] = useState<State>(empty);
  const set = (key: keyof State) => (value: string) => setState((s) => ({ ...s, [key]: value }));

  const principal = parseAmount(state.principal);
  const monthly = parseAmount(state.monthly) ?? 0;
  const years = parseAmount(state.years);
  const rate = parseAmount(state.rate);

  const isValid =
    principal !== null && principal >= 0 && years !== null && years > 0 && rate !== null && rate >= 0;

  const rows: YearRow[] = [];
  let finalBalance: number | null = null;
  let totalContributed: number | null = null;

  if (isValid && principal !== null && years !== null) {
    const monthlyRate = (rate ?? 0) / 100 / 12;
    let balance = principal;
    let contributed = principal;
    for (let y = 1; y <= Math.min(years, 50); y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + monthlyRate) + monthly;
        contributed += monthly;
      }
      rows.push({ year: y, contributed, balance });
    }
    finalBalance = balance;
    totalContributed = contributed;
  }

  return (
    <div>
      <div className="space-y-4">
        <Field label={t.calc.principal} value={state.principal} onChange={set('principal')} placeholder="10000" suffix="$" />
        <Field label={t.calc.monthlyAdd} value={state.monthly} onChange={set('monthly')} placeholder="500" suffix="$" />
        <Field label={t.calc.years} value={state.years} onChange={set('years')} placeholder="10" suffix={t.calc.yearsSuffix} />
        <Field label={t.calc.annualRate} value={state.rate} onChange={set('rate')} placeholder="15" suffix="%" />
      </div>

      {!isValid && <Hint text={t.calc.hintCompound} />}

      {finalBalance !== null && totalContributed !== null && (
        <ResultPanel>
          <ResultRow label={t.calc.finalBalance} value={formatCurrency(finalBalance)} tone="positive" />
          <ResultRow label={t.calc.totalContributed} value={formatCurrency(totalContributed)} />
          <ResultRow label={t.calc.totalEarnings} value={formatCurrency(finalBalance - totalContributed)} tone="positive" />
        </ResultPanel>
      )}

      {rows.length > 0 && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/70">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-medium">{t.calc.yearCol}</th>
                <th className="px-4 py-3 text-right font-medium">{t.calc.contributedCol}</th>
                <th className="px-4 py-3 text-right font-medium">{t.calc.balanceCol}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.year} className="border-b border-slate-800/50 last:border-0">
                  <td className="px-4 py-2.5 text-slate-300">{r.year}</td>
                  <td className="px-4 py-2.5 text-right tabular-nums text-slate-400">
                    {formatCurrency(r.contributed)}
                  </td>
                  <td className="px-4 py-2.5 text-right font-medium tabular-nums text-emerald-400">
                    {formatCurrency(r.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
