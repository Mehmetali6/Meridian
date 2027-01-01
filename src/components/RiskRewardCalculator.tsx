import { useState } from 'react';
import { Field, ResultPanel, ResultRow, Hint } from './ui';
import { formatPercent, formatRatio, parseAmount } from '@/lib/format';
import { useLang } from '@/lib/i18n';

type State = { entry: string; stopLoss: string; takeProfit: string };

const empty: State = { entry: '', stopLoss: '', takeProfit: '' };

export function RiskRewardCalculator() {
  const { t } = useLang();
  const [state, setState] = useState<State>(empty);
  const set = (key: keyof State) => (value: string) => setState((s) => ({ ...s, [key]: value }));

  const entry = parseAmount(state.entry);
  const stopLoss = parseAmount(state.stopLoss);
  const takeProfit = parseAmount(state.takeProfit);

  const inputsValid = entry !== null && stopLoss !== null && takeProfit !== null;

  let valid = false;
  let riskPerUnit = 0;
  let rewardPerUnit = 0;
  let ratio: number | null = null;
  let lossPct: number | null = null;
  let gainPct: number | null = null;

  if (inputsValid && entry !== null && stopLoss !== null && takeProfit !== null) {
    riskPerUnit = entry - stopLoss;
    rewardPerUnit = takeProfit - entry;
    valid = riskPerUnit > 0 && rewardPerUnit > 0;
    if (valid) {
      ratio = rewardPerUnit / riskPerUnit;
      lossPct = (riskPerUnit / entry) * 100;
      gainPct = (rewardPerUnit / entry) * 100;
    }
  }

  return (
    <div>
      <div className="space-y-4">
        <Field label={t.calc.entry} value={state.entry} onChange={set('entry')} placeholder="100.00" suffix="$" />
        <Field label={t.calc.stopLoss} value={state.stopLoss} onChange={set('stopLoss')} placeholder="95.00" suffix="$" />
        <Field label={t.calc.takeProfit} value={state.takeProfit} onChange={set('takeProfit')} placeholder="115.00" suffix="$" />
      </div>

      <button
        disabled={!valid}
        className="mt-6 w-full rounded-xl bg-emerald-500 py-3.5 font-display text-base font-semibold text-[#0a0f1c] shadow-lg shadow-emerald-500/20 transition enabled:hover:bg-emerald-400 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
      >
        {t.calc.calculate}
      </button>

      {ratio !== null && lossPct !== null && gainPct !== null && (
        <ResultPanel>
          <ResultRow label={t.calc.rrRatio} value={formatRatio(ratio)} />
          <ResultRow label={t.calc.potLoss} value={formatPercent(Math.abs(lossPct))} tone="negative" />
          <ResultRow label={t.calc.potGain} value={formatPercent(gainPct)} tone="positive" />
        </ResultPanel>
      )}

      {!valid && <Hint text={t.calc.hintRisk} />}
    </div>
  );
}
