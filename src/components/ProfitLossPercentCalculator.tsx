import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { parseAmount, formatCurrency, formatPercent } from '@/lib/format';
import { useLang } from '@/lib/i18n';

type State = { buyPrice: string; sellPrice: string; qty: string };

const empty: State = { buyPrice: '', sellPrice: '', qty: '' };

export function ProfitLossPercentCalculator() {
  const { t } = useLang();
  const [state, setState] = useState<State>(empty);
  const set = (key: keyof State) => (value: string) => setState((s) => ({ ...s, [key]: value }));

  const buy = parseAmount(state.buyPrice);
  const sell = parseAmount(state.sellPrice);
  const qty = parseAmount(state.qty);

  const isValid = buy !== null && sell !== null && qty !== null && buy > 0 && qty > 0;

  let net: number | null = null;
  let pct: number | null = null;
  if (isValid && buy !== null && sell !== null && qty !== null) {
    net = (sell - buy) * qty;
    pct = ((sell - buy) / buy) * 100;
  }

  return (
    <div>
      <div className="space-y-4">
        <Field label={t.calc.buyPrice} value={state.buyPrice} onChange={set('buyPrice')} placeholder="100.00" suffix="$" />
        <Field label={t.calc.sellPrice} value={state.sellPrice} onChange={set('sellPrice')} placeholder="115.00" suffix="$" />
        <Field label={t.calc.quantity} value={state.qty} onChange={set('qty')} placeholder="10" suffix={t.calc.units} />
      </div>

      {!isValid && <Hint text={t.calc.hintProfitPct} />}

      {net !== null && pct !== null && (
        <ResultPanel>
          <ResultRow
            label={t.calc.netProfit}
            value={formatCurrency(net)}
            tone={net > 0 ? 'positive' : net < 0 ? 'negative' : 'neutral'}
          />
          <ResultRow
            label={t.calc.netProfitPct}
            value={formatPercent(pct)}
            tone={pct > 0 ? 'positive' : pct < 0 ? 'negative' : 'neutral'}
          />
        </ResultPanel>
      )}
    </div>
  );
}
