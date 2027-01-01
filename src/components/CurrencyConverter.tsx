import { useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import type { MarketState } from '@/lib/markets';
import { parseAmount, formatNumber } from '@/lib/format';

type UnitId = string; // 'fx:USD' | 'gold:oz' | 'gold:gram' | 'silver:oz' | 'silver:gram'

interface UnitMeta {
  id: UnitId;
  label: string;
  group: 'bullion' | 'fx';
  toUsd: (m: MarketState) => number;
}

const UNITS: UnitMeta[] = [
  { id: 'gold:oz', label: 'Gold — Troy Ounce (XAU)', group: 'bullion', toUsd: (m) => m.xauUsd },
  { id: 'gold:gram', label: 'Gold — Gram', group: 'bullion', toUsd: (m) => m.xauUsd / 31.1035 },
  { id: 'silver:oz', label: 'Silver — Troy Ounce (XAG)', group: 'bullion', toUsd: (m) => m.xagUsd },
  { id: 'silver:gram', label: 'Silver — Gram', group: 'bullion', toUsd: (m) => m.xagUsd / 31.1035 },
  { id: 'fx:USD', label: 'US Dollar (USD)', group: 'fx', toUsd: () => 1 },
  { id: 'fx:EUR', label: 'Euro (EUR)', group: 'fx', toUsd: (m) => 1 / (m.fx.EURUSD || 1.0842) },
  { id: 'fx:GBP', label: 'British Pound (GBP)', group: 'fx', toUsd: (m) => 1 / (m.fx.GBPUSD || 1.289) },
  { id: 'fx:CHF', label: 'Swiss Franc (CHF)', group: 'fx', toUsd: (m) => 1 / (m.fx.USDCHF || 0.902) },
  { id: 'fx:CAD', label: 'Canadian Dollar (CAD)', group: 'fx', toUsd: (m) => 1 / (m.fx.USDCAD || 1.435) },
  { id: 'fx:AUD', label: 'Australian Dollar (AUD)', group: 'fx', toUsd: (m) => 1 / (m.fx.AUDUSD || 0.621) },
];

export function CurrencyConverter({ state }: { state: MarketState }) {
  const { t } = useLang();
  const [amount, setAmount] = useState('1');
  const [from, setFrom] = useState<UnitId>('gold:oz');
  const [to, setTo] = useState<UnitId>('fx:USD');

  const parsed = parseAmount(amount);

  const convert = (value: number, fromId: UnitId, toId: UnitId): number | null => {
    const f = UNITS.find((u) => u.id === fromId);
    const to = UNITS.find((u) => u.id === toId);
    if (!f || !to) return null;
    return (value * f.toUsd(state)) / to.toUsd(state);
  };

  const result = parsed !== null ? convert(parsed, from, to) : null;
  const rate = convert(1, from, to);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const findLabel = (id: UnitId) => UNITS.find((u) => u.id === id)?.label ?? id;

  const picker = (value: UnitId, onChange: (v: UnitId) => void, label: string) => (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3 text-sm font-medium text-white outline-none transition focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20"
      >
        <optgroup label={t.converter.groupsGold}>
          {UNITS.filter((u) => u.group === 'bullion').map((u) => (
            <option key={u.id} value={u.id}>{u.label}</option>
          ))}
        </optgroup>
        <optgroup label={t.converter.groupsFx}>
          {UNITS.filter((u) => u.group === 'fx').map((u) => (
            <option key={u.id} value={u.id}>{u.label}</option>
          ))}
        </optgroup>
      </select>
    </label>
  );

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <h2 className="font-display text-lg font-bold text-white">{t.converter.title}</h2>
      <p className="mt-1 text-sm text-slate-400">{t.converter.subtitle}</p>

      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-400">{t.converter.amount}</span>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-800/60 px-4 py-3.5 text-base font-medium text-white placeholder:text-slate-600 outline-none transition focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20"
          />
        </label>

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          {picker(from, setFrom, t.converter.from)}
          <button
            onClick={swap}
            aria-label={t.converter.swap}
            className="mb-0.5 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition hover:bg-slate-700 hover:text-white active:scale-95"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>
          {picker(to, setTo, t.converter.to)}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
        {parsed === null ? (
          <p className="text-sm text-rose-300">{t.converter.invalidInput}</p>
        ) : result !== null ? (
          <>
            <p className="text-xs font-medium uppercase tracking-widest text-amber-400/80">{t.converter.result}</p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums text-white">
              {formatNumber(result, 'en-US')}
            </p>
            {rate !== null && (
              <p className="mt-2 text-xs text-slate-400">
                {t.converter.rateInfo}: 1 {findLabel(from)} = {formatNumber(rate, 'en-US')}{' '}
                {findLabel(to)}
              </p>
            )}
          </>
        ) : (
          <p className="text-sm text-slate-400">{t.loading}</p>
        )}
      </div>
    </div>
  );
}
