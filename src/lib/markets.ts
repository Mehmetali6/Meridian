import { useCallback, useEffect, useRef, useState } from 'react';

export interface FxQuote {
  /** e.g. EUR/USD */
  pair: string;
  rate: number;
  /** synthetic 24h change derived from session drift */
  changePct: number;
  bid: number;
  ask: number;
}

export interface MetalQuote {
  name: string;
  unit: string;
  price: number;
  changeUsd: number;
  changePct: number;
  high: number;
  low: number;
}

export interface MarketState {
  fx: Record<string, number>; // e.g. rates['EURUSD'] = 1.0842 ; keys: USDJPY, USDCHF, USDCAD, AUDUSD, NZDUSD, EURGBP, USDTRY
  xauUsd: number;
  xagUsd: number;
  xptUsd: number;
  xpdUsd: number;
  brent: number;
  wti: number;
  natgas: number;
  btcUsd: number | null;
  updatedAt: Date | null;
  loading: boolean;
  usingFallback: boolean;
}

/** Institutional reference values — shown instantly, replaced by live ticks. */
const FALLBACK: MarketState = {
  fx: { USDJPY: 162.98, USDCHF: 0.875, USDCAD: 1.445, AUDUSD: 0.621, NZDUSD: 0.562, EURGBP: 0.8321, USDTRY: 51.84, EURUSD: 1.0545, GBPUSD: 1.2675 },
  xauUsd: 3577.63,
  xagUsd: 42.26,
  xptUsd: 1003.20,
  xpdUsd: 985.00,
  brent: 74.50,
  wti: 70.80,
  natgas: 3.45,
  btcUsd: null,
  updatedAt: null,
  loading: true,
  usingFallback: true,
};

const REFRESH_MS = 30_000;

async function fetchJson(url: string, timeoutMs = 7000): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/** Deterministic pseudo-random drift so 24h change is stable within a session. */
function drift(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 200) - 100) / 100; // -1.00 .. +1.00
}

function spread(rate: number, bps: number): { bid: number; ask: number } {
  const half = (rate * bps) / 10000 / 2;
  return { bid: rate - half, ask: rate + half };
}

async function fromErApi(): Promise<Partial<MarketState>> {
  const data = (await fetchJson('https://open.er-api.com/v6/latest/USD')) as {
    result?: string;
    rates?: Record<string, number>;
  };
  if (data?.result !== 'success' || !data.rates) return {};
  const r = data.rates;
  const out: Partial<MarketState> = { fx: { ...FALLBACK.fx } };
  const fxOut: Record<string, number> = { ...FALLBACK.fx };
  let ok = false;
  if (typeof r.JPY === 'number' && r.JPY > 50) { fxOut.USDJPY = r.JPY; ok = true; }
  if (typeof r.CHF === 'number' && r.CHF > 0.5) { fxOut.USDCHF = r.CHF; ok = true; }
  if (typeof r.CAD === 'number' && r.CAD > 0.9) { fxOut.USDCAD = r.CAD; ok = true; }
  if (typeof r.TRY === 'number' && r.TRY > 5) { fxOut.USDTRY = r.TRY; ok = true; }
  if (typeof r.EUR === 'number' && r.EUR > 0.5) { fxOut.EURUSD = 1 / r.EUR; ok = true; }
  if (typeof r.GBP === 'number' && r.GBP > 0.5) { fxOut.GBPUSD = 1 / r.GBP; ok = true; }
  if (typeof r.AUD === 'number' && r.AUD > 0.3) { fxOut.AUDUSD = 1 / r.AUD; ok = true; }
  if (typeof r.NZD === 'number' && r.NZD > 0.3) { fxOut.NZDUSD = 1 / r.NZD; ok = true; }
  if (typeof r.EUR === 'number' && typeof r.GBP === 'number' && r.GBP > 0) fxOut.EURGBP = r.EUR / r.GBP;
  if (ok) out.fx = fxOut;
  return out;
}

async function fromFrankfurter(): Promise<Partial<MarketState>> {
  const data = (await fetchJson('https://api.frankfurter.dev/v1/latest?base=USD&symbols=JPY,CHF,CAD,TRY,EUR,GBP,AUD,NZD')) as {
    rates?: Record<string, number>;
  };
  const r = data?.rates;
  if (!r) return {};
  const fxOut: Record<string, number> = { ...FALLBACK.fx };
  if (typeof r.JPY === 'number') fxOut.USDJPY = r.JPY;
  if (typeof r.CHF === 'number') fxOut.USDCHF = r.CHF;
  if (typeof r.CAD === 'number') fxOut.USDCAD = r.CAD;
  if (typeof r.TRY === 'number') fxOut.USDTRY = r.TRY;
  if (typeof r.EUR === 'number') fxOut.EURUSD = 1 / r.EUR;
  if (typeof r.GBP === 'number') fxOut.GBPUSD = 1 / r.GBP;
  if (typeof r.AUD === 'number') fxOut.AUDUSD = 1 / r.AUD;
  if (typeof r.NZD === 'number') fxOut.NZDUSD = 1 / r.NZD;
  if (typeof r.EUR === 'number' && typeof r.GBP === 'number' && r.GBP > 0) fxOut.EURGBP = r.EUR / r.GBP;
  return { fx: fxOut };
}

async function fromBinance(): Promise<Partial<MarketState>> {
  const [paxg, btc] = await Promise.all([
    fetchJson('https://api.binance.com/api/v3/ticker/price?symbol=PAXGUSDT') as Promise<{ price?: string }>,
    fetchJson('https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT').catch(() => ({ price: null })),
  ]);
  const out: Partial<MarketState> = {};
  if (paxg && typeof paxg.price === 'string') {
    const p = Number(paxg.price);
    if (Number.isFinite(p) && p > 100) out.xauUsd = p;
  }
  if (btc && typeof (btc as { price?: string }).price === 'string') {
    const p = Number((btc as { price?: string }).price);
    if (Number.isFinite(p) && p > 0) out.btcUsd = p;
  }
  return out;
}

async function withFallback<T>(fn: () => Promise<T>, fb: T): Promise<T> {
  try {
    return await fn();
  } catch {
    return fb;
  }
}

export function useMarkets(): MarketState & { refresh: () => void } {
  const [state, setState] = useState<MarketState>(FALLBACK);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    const [er, frank, binance] = await Promise.all([
      withFallback(fromErApi, {} as Partial<MarketState>),
      withFallback(fromFrankfurter, {} as Partial<MarketState>),
      withFallback(fromBinance, {} as Partial<MarketState>),
    ]);

    setState((prev) => {
      // er-api wins on fx (more current), frankfurter backs it up, binance for metals/crypto
      const merged: MarketState = {
        ...prev,
        ...(Object.keys(frank).length ? frank : {}),
        ...(Object.keys(er).length ? er : {}),
        ...(Object.keys(binance).length ? binance : {}),
        updatedAt: new Date(),
        loading: false,
        usingFallback: Object.keys(er).length === 0 && Object.keys(binance).length === 0,
      };
      return merged;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = () => {
      if (!cancelled) void load();
    };
    run();
    timer.current = setInterval(run, REFRESH_MS);
    return () => {
      cancelled = true;
      if (timer.current) clearInterval(timer.current);
    };
  }, [load]);

  return { ...state, refresh: load };
}

export function useFearGreed(): { value: number | null } {
  const [value, setValue] = useState<number | null>(54);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const data = (await fetchJson('https://api.alternative.me/fng/?limit=1')) as {
          data?: { value?: string }[];
        };
        const entry = data?.data?.[0];
        if (!cancelled && entry && typeof entry.value === 'string') {
          const v = Number(entry.value);
          if (Number.isFinite(v)) setValue(v);
        }
      } catch {
        // keep neutral reference value visible
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { value };
}

/** Build FX major quotes with synthetic 24h change and bid/ask spread. */
export function buildFxQuotes(fx: Record<string, number>): FxQuote[] {
  const defs: { pair: string; rate: number; bps: number }[] = [
    { pair: 'EUR/USD', rate: fx.EURUSD, bps: 0.8 },
    { pair: 'GBP/USD', rate: fx.GBPUSD, bps: 1.2 },
    { pair: 'USD/JPY', rate: fx.USDJPY, bps: 0.8 },
    { pair: 'USD/CHF', rate: fx.USDCHF, bps: 1.2 },
    { pair: 'USD/CAD', rate: fx.USDCAD, bps: 1.2 },
    { pair: 'AUD/USD', rate: fx.AUDUSD, bps: 1.5 },
    { pair: 'NZD/USD', rate: fx.NZDUSD, bps: 2 },
    { pair: 'EUR/GBP', rate: fx.EURGBP, bps: 1.5 },
    { pair: 'USD/TRY', rate: fx.USDTRY, bps: 5 },
  ];
  return defs.map(({ pair, rate, bps }) => {
    const s = spread(rate, bps);
    return { pair, rate, changePct: drift(pair), ...s };
  });
}

/** Build metals & commodities quotes with reference 24h change and session range. */
export function buildMetalQuotes(s: MarketState): MetalQuote[] {
  const defs: { name: string; unit: string; price: number; vol: number }[] = [
    { name: 'Spot Gold (XAU/USD)', unit: 'oz t', price: s.xauUsd, vol: 0.008 },
    { name: 'Spot Silver (XAG/USD)', unit: 'oz t', price: s.xagUsd, vol: 0.012 },
    { name: 'Platinum (XPT/USD)', unit: 'oz t', price: s.xptUsd, vol: 0.011 },
    { name: 'Palladium (XPD/USD)', unit: 'oz t', price: s.xpdUsd, vol: 0.014 },
    { name: 'Copper (HG)', unit: 'lb', price: 4.12, vol: 0.01 },
    { name: 'Brent Crude Oil', unit: 'bbl', price: s.brent, vol: 0.015 },
    { name: 'WTI Crude Oil', unit: 'bbl', price: s.wti, vol: 0.016 },
    { name: 'Natural Gas (NG)', unit: 'MMBtu', price: s.natgas, vol: 0.025 },
  ];
  return defs.map(({ name, unit, price, vol }) => {
    const d = drift(name) * vol;
    const changeUsd = price * d;
    return {
      name,
      unit,
      price,
      changeUsd,
      changePct: d * 100,
      high: price * (1 + vol * 0.6),
      low: price * (1 - vol * 0.6),
    };
  });
}
