import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { formatCurrency, formatQuantity, parseAmount } from '@/lib/format';
import { useLang } from '@/lib/i18n';

type State = {
  initialQty: string;
  initialPrice: string;
  addedQty: string;
  addedPrice: string;
};

const empty: State = { initialQty: '', initialPrice: '', addedQty: '', addedPrice: '' };

export function AverageCostCalculator() {
  const { t } = useLang();
  const [state, setState] = useState<State>(empty);
  const set = (key: keyof State) => (value: string) => setState((s) => ({ ...s, [key]: value }));

  const initialQty = parseAmount(state.initialQty);
  const initialPrice = parseAmount(state.initialPrice);
  const addedQty = parseAmount(state.addedQty);
  const addedPrice = parseAmount(state.addedPrice);

  const isValid =
    initialQty !== null &&
    initialPrice !== null &&
    addedQty !== null &&
    addedPrice !== null &&
    initialQty + addedQty > 0;

  let totalQty: number | null = null;
  let totalCost: number | null = null;
  let average: number | null = null;

  if (isValid && initialQty !== null && initialPrice !== null && addedQty !== null && addedPrice !== null) {
    totalQty = initialQty + addedQty;
    totalCost = initialQty * initialPrice + addedQty * addedPrice;
    average = totalCost / totalQty;
  }

  return (
    <div>
      <div className="space-y-4">
        <Field label={t.calc.initialQty} value={state.initialQty} onChange={set('initialQty')} placeholder="100" suffix={t.calc.units} />
        <Field label={t.calc.initialPrice} value={state.initialPrice} onChange={set('initialPrice')} placeholder="50.00" suffix="$" />
        <Field label={t.calc.addedQty} value={state.addedQty} onChange={set('addedQty')} placeholder="50" suffix={t.calc.units} />
        <Field label={t.calc.addedPrice} value={state.addedPrice} onChange={set('addedPrice')} placeholder="62.50" suffix="$" />
      </div>

      <button
        disabled={!isValid}
        className="mt-6 w-full rounded-xl bg-emerald-500 py-3.5 font-display text-base font-semibold text-[#0a0f1c] shadow-lg shadow-emerald-500/20 transition enabled:hover:bg-emerald-400 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
      >
        {t.calc.calculate}
      </button>

      {average !== null && totalQty !== null && totalCost !== null && (
        <ResultPanel>
          <ResultRow label={t.calc.newAverage} value={formatCurrency(average)} />
          <ResultRow label={t.calc.totalQty} value={`${formatQuantity(totalQty)} ${t.calc.units}`} />
          <ResultRow label={t.calc.totalCost} value={formatCurrency(totalCost)} />
        </ResultPanel>
      )}

      {!isValid && <Hint text={t.calc.hintAverage} />}
    </div>
  );
}
