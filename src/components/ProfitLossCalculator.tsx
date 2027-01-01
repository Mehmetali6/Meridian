import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { formatCurrency, formatPercent, parseAmount } from '@/lib/format';
import { useLang } from '@/lib/i18n';

type State = { investment: string; buyPrice: string; sellPrice: string };

const empty: State = { investment: '', buyPrice: '', sellPrice: '' };

export function ProfitLossCalculator() {
  const { t } = useLang();
  const [state, setState] = useState<State>(empty);
  const set = (key: keyof State) => (value: string) => setState((s) => ({ ...s, [key]: value }));

  const investment = parseAmount(state.investment);
  const buyPrice = parseAmount(state.buyPrice);
  const sellPrice = parseAmount(state.sellPrice);

  const isValid = investment !== null && buyPrice !== null && sellPrice !== null;

  let net: number | null = null;
  let roi: number | null = null;
  let total: number | null = null;

  if (isValid && investment !== null && buyPrice !== null && sellPrice !== null) {
    if (buyPrice > 0 && investment > 0) {
      const quantity = investment / buyPrice;
      total = quantity * sellPrice;
      net = total - investment;
      roi = (net / investment) * 100;
    } else {
      net = 0;
      roi = 0;
      total = 0;
    }
  }

  return (
    <div>
      <div className="space-y-4">
        <Field label={t.calc.investment} value={state.investment} onChange={set('investment')} placeholder="10000" suffix="$" />
        <Field label={t.calc.buyPrice} value={state.buyPrice} onChange={set('buyPrice')} placeholder="125.50" suffix="$" />
        <Field label={t.calc.sellPrice} value={state.sellPrice} onChange={set('sellPrice')} placeholder="140.75" suffix="$" />
      </div>

      <button
        disabled={!isValid}
        className="mt-6 w-full rounded-xl bg-emerald-500 py-3.5 font-display text-base font-semibold text-[#0a0f1c] shadow-lg shadow-emerald-500/20 transition enabled:hover:bg-emerald-400 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
      >
        {t.calc.calculate}
      </button>

      {net !== null && roi !== null && total !== null && (
        <ResultPanel>
          <ResultRow
            label={t.calc.netProfit}
            value={formatCurrency(net)}
            tone={net > 0 ? 'positive' : net < 0 ? 'negative' : 'neutral'}
          />
          <ResultRow
            label={t.calc.roi}
            value={formatPercent(roi)}
            tone={roi > 0 ? 'positive' : roi < 0 ? 'negative' : 'neutral'}
          />
          <ResultRow label={t.calc.totalValue} value={formatCurrency(total)} />
        </ResultPanel>
      )}

      {!isValid && <Hint text={t.calc.hintProfit} />}
    </div>
  );
}
