import { useState } from 'react';
import { Calculator, ArrowLeftRight, Building2, LineChart } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { useMarkets, useFearGreed } from '@/lib/markets';
import { MarketGrid } from '@/components/MarketGrid';
import { CurrencyConverter } from '@/components/CurrencyConverter';
import { MarketSessions } from '@/components/MarketSessions';
import { GoldWeightTable } from '@/components/GoldWeightTable';
import { FearGreedGauge } from '@/components/FearGreedGauge';
import { TrustBar } from '@/components/TrustBar';
import { AdSlot } from '@/components/AdSlot';
import { SiteFooter } from '@/components/SiteFooter';
import { InstitutionalDeskModal } from '@/components/InstitutionalDeskModal';
import { ProfitLossCalculator } from '@/components/ProfitLossCalculator';
import { AverageCostCalculator } from '@/components/AverageCostCalculator';
import { RiskRewardCalculator } from '@/components/RiskRewardCalculator';
import { GoldSavingsCalculator } from '@/components/GoldSavingsCalculator';
import { ProfitLossPercentCalculator } from '@/components/ProfitLossPercentCalculator';
import { CompoundInterestCalculator } from '@/components/CompoundInterestCalculator';

type View = 'markets' | 'converter' | 'calculators';
type CalcTab = 'bullion' | 'profitpct' | 'compound' | 'profit' | 'average' | 'risk';

const views: { id: View; icon: typeof LineChart }[] = [
  { id: 'markets', icon: LineChart },
  { id: 'converter', icon: ArrowLeftRight },
  { id: 'calculators', icon: Calculator },
];

function MeridianLogo() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-label="Meridian Bullion logo">
      <circle cx="20" cy="20" r="15" fill="none" stroke="#d4af37" strokeWidth="2" />
      <ellipse cx="20" cy="20" rx="6.5" ry="15" fill="none" stroke="#d4af37" strokeWidth="1.4" />
      <line x1="5" y1="20" x2="35" y2="20" stroke="#d4af37" strokeWidth="1.4" />
      <rect x="12" y="24" width="16" height="5.5" rx="1" fill="#d4af37" />
    </svg>
  );
}

function Header() {
  const { t } = useLang();
  return (
    <header className="mx-auto w-full max-w-5xl px-4 pt-5">
      <div className="flex items-center gap-3">
        <MeridianLogo />
        <div>
          <h1 className="font-display text-xl font-bold leading-tight text-white">{t.appName}</h1>
          <p className="text-[11px] uppercase tracking-widest text-slate-500">{t.tagline}</p>
        </div>
      </div>
    </header>
  );
}

function CalculatorsView({ state }: { state: ReturnType<typeof useMarkets> }) {
  const { t } = useLang();
  const [tab, setTab] = useState<CalcTab>('bullion');

  const calcTabs: { id: CalcTab; label: string; primary: boolean }[] = [
    { id: 'bullion', label: t.calc.goldSavings, primary: true },
    { id: 'profitpct', label: t.calc.profit, primary: true },
    { id: 'compound', label: t.calc.compound, primary: true },
    { id: 'profit', label: t.calc.profitOld, primary: false },
    { id: 'average', label: t.calc.average, primary: false },
    { id: 'risk', label: t.calc.risk, primary: false },
  ];

  return (
    <div>
      <div className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-800 bg-slate-900/60 p-1">
        {calcTabs.map(({ id, label, primary }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-selected={active}
              role="tab"
              className={`rounded-xl px-2 py-3 text-xs font-semibold transition ${
                active
                  ? 'bg-amber-500 text-[#0a0f1c] shadow-md shadow-amber-500/25'
                  : primary
                    ? 'text-slate-200 hover:bg-slate-800/70 hover:text-white'
                    : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-300'
              }`}
            >
              <span className="text-center leading-tight">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {tab === 'bullion' && <GoldSavingsCalculator state={state} />}
        {tab === 'profitpct' && <ProfitLossPercentCalculator />}
        {tab === 'compound' && <CompoundInterestCalculator />}
        {tab === 'profit' && <ProfitLossCalculator />}
        {tab === 'average' && <AverageCostCalculator />}
        {tab === 'risk' && <RiskRewardCalculator />}
      </div>
    </div>
  );
}

function DeskSection({ onOpen }: { onOpen: () => void }) {
  const { t } = useLang();
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-6">
      <div className="rounded-2xl border border-amber-800/40 bg-gradient-to-br from-amber-500/10 to-slate-900/60 p-6 text-center sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 ring-1 ring-amber-500/30">
          <Building2 className="h-6 w-6 text-amber-400" />
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-white">{t.desk.title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-400">{t.desk.subtitle}</p>
        <button
          onClick={onOpen}
          className="mt-5 rounded-xl bg-amber-500 px-6 py-3 font-display text-sm font-bold text-[#0a0f1c] shadow-lg shadow-amber-500/20 transition hover:bg-amber-400 active:scale-[0.98]"
        >
          {t.desk.cta}
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState<View>('markets');
  const [deskOpen, setDeskOpen] = useState(false);
  const markets = useMarkets();
  const fg = useFearGreed();
  const { t } = useLang();

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0f1c]">
      <TrustBar />
      <Header />

      <div className="mt-4">
        <AdSlot size="banner" />
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-4">
        <nav
          role="tablist"
          aria-label="Terminal views"
          className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-800 bg-slate-900/60 p-1"
        >
          {views.map(({ id, icon: Icon }) => {
            const active = view === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => setView(id)}
                className={`flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-xs font-semibold transition sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${
                  active
                    ? 'bg-amber-500 text-[#0a0f1c] shadow-md shadow-amber-500/25'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="text-center leading-tight">{t.tabs[id]}</span>
              </button>
            );
          })}
        </nav>

        <section className="mt-5">
          {view === 'markets' && (
            <div className="space-y-6">
              <MarketGrid state={markets} onRefresh={markets.refresh} />
              <AdSlot size="banner" />
              <MarketSessions />
              <GoldWeightTable state={markets} />
              <FearGreedGauge value={fg.value} />
            </div>
          )}
          {view === 'converter' && (
            <div className="space-y-6">
              <CurrencyConverter state={markets} />
              <MarketSessions />
              <GoldWeightTable state={markets} />
            </div>
          )}
          {view === 'calculators' && <CalculatorsView state={markets} />}
        </section>
      </main>

      <DeskSection onOpen={() => setDeskOpen(true)} />

      <div className="pb-4">
        <AdSlot size="large" />
      </div>

      <SiteFooter onOpenDesk={() => setDeskOpen(true)} />

      {deskOpen && <InstitutionalDeskModal onClose={() => setDeskOpen(false)} />}
    </div>
  );
}
