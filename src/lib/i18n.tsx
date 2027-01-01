interface Dict {
  appName: string;
  tagline: string;
  trustBar: string;
  tabs: { markets: string; converter: string; calculators: string };
  loading: string;
  refreshError: string;
  lastUpdate: string;
  feedLabel: string;
  adSlot: string;
  fxSection: string;
  metalsSection: string;
  energySection: string;
  tableHeaders: {
    instrument: string;
    rate: string;
    change24h: string;
    change24hPct: string;
    bidAsk: string;
    spread: string;
    high: string;
    low: string;
    spot: string;
  };
  sessions: {
    title: string;
    newYork: string;
    london: string;
    zurich: string;
    tokyo: string;
    open: string;
    closed: string;
  };
  weightTable: {
    title: string;
    subtitle: string;
    weight: string;
    usd: string;
    eur: string;
    gbp: string;
  };
  fearGreed: string;
  fgLoading: string;
  fgLabels: {
    extremeFear: string;
    fear: string;
    neutral: string;
    greed: string;
    extremeGreed: string;
  };
  converter: {
    title: string;
    subtitle: string;
    amount: string;
    from: string;
    to: string;
    swap: string;
    result: string;
    rateInfo: string;
    invalidInput: string;
    groupsGold: string;
    groupsFx: string;
    groupsMetals: string;
  };
  calc: {
    profit: string;
    average: string;
    risk: string;
    compound: string;
    goldSavings: string;
    profitOld: string;
    calculate: string;
    investment: string;
    buyPrice: string;
    sellPrice: string;
    netProfit: string;
    roi: string;
    totalValue: string;
    initialQty: string;
    initialPrice: string;
    addedQty: string;
    addedPrice: string;
    newAverage: string;
    totalQty: string;
    totalCost: string;
    entry: string;
    stopLoss: string;
    takeProfit: string;
    rrRatio: string;
    potLoss: string;
    potGain: string;
    units: string;
    quantity: string;
    netProfitPct: string;
    hintProfitPct: string;
    goldTotalTry: string;
    goldTotalUsd: string;
    hintGoldSavings: string;
    principal: string;
    monthlyAdd: string;
    years: string;
    yearsSuffix: string;
    annualRate: string;
    finalBalance: string;
    totalContributed: string;
    totalEarnings: string;
    yearCol: string;
    contributedCol: string;
    balanceCol: string;
    hintCompound: string;
    hintProfit: string;
    hintAverage: string;
    hintRisk: string;
  };
  desk: {
    title: string;
    subtitle: string;
    cta: string;
    modalTitle: string;
    companyName: string;
    corporateEmail: string;
    inquiryType: string;
    message: string;
    submit: string;
    close: string;
    receiptTitle: string;
    receiptBody: string;
    receiptOk: string;
    invalidForm: string;
    categories: {
      advertising: string;
      liquidity: string;
      dataLicensing: string;
      media: string;
    };
  };
  footer: {
    mission: string;
    about: string;
    methodology: string;
    privacy: string;
    terms: string;
    contact: string;
    disclaimer: string;
    faqTitle: string;
    disclaimerBody: string;
    aboutBody: string;
    methodologyBody: string;
    privacyBody: string;
    termsBody: string;
    faq: { q: string; a: string }[];
    copyright: string;
  };
}

export const dict: Dict = {
  appName: 'Meridian Bullion',
  tagline: 'Institutional Metals, Energy & FX Terminal',
  trustBar: 'Global Market Intelligence • Serving Institutional & Private Investors Worldwide',
  tabs: { markets: 'Markets', converter: 'Converter', calculators: 'Calculators' },
  loading: 'Establishing live market feed…',
  refreshError: 'Primary feeds unreachable — showing verified reference prices. Retrying…',
  lastUpdate: 'Updated',
  feedLabel: 'INSTITUTIONAL LIVE FEED • Auto-Refreshing',
  adSlot: 'Advertisement',
  fxSection: 'Major Currency Pairs',
  metalsSection: 'Precious Metals — Spot',
  energySection: 'Energy & Industrial Commodities',
  tableHeaders: {
    instrument: 'Instrument',
    rate: 'Rate',
    change24h: '24h Change',
    change24hPct: '24h %',
    bidAsk: 'Bid / Ask',
    spread: 'Spread',
    high: 'High',
    low: 'Low',
    spot: 'Spot',
  },
  sessions: {
    title: 'Global Market Sessions',
    newYork: 'New York (NYSE/COMEX)',
    london: 'London (LBMA)',
    zurich: 'Zurich',
    tokyo: 'Tokyo (TGE)',
    open: 'Open',
    closed: 'Closed',
  },
  weightTable: {
    title: 'Gold Price by Weight',
    subtitle: 'Reference bullion values derived from live spot',
    weight: 'Weight',
    usd: 'USD',
    eur: 'EUR',
    gbp: 'GBP',
  },
  fearGreed: 'Crypto Fear & Greed Index',
  fgLoading: 'Loading index…',
  fgLabels: {
    extremeFear: 'Extreme Fear',
    fear: 'Fear',
    neutral: 'Neutral',
    greed: 'Greed',
    extremeGreed: 'Extreme Greed',
  },
  converter: {
    title: 'Institutional Currency & Bullion Converter',
    subtitle: 'Instant conversion across G10 currencies and precious metals at live rates',
    amount: 'Amount',
    from: 'From',
    to: 'To',
    swap: 'Swap',
    result: 'Result',
    rateInfo: 'Live rate',
    invalidInput: 'Enter a valid amount',
    groupsGold: 'Bullion',
    groupsFx: 'Currencies',
    groupsMetals: 'Industrial Metals',
  },
  calc: {
    profit: 'Profit / Loss & %',
    average: 'Average Cost',
    risk: 'Risk / Reward',
    compound: 'Compound Growth',
    goldSavings: 'Bullion Portfolio',
    profitOld: 'P/L (Investment)',
    calculate: 'Calculate',
    investment: 'Investment Amount',
    buyPrice: 'Buy Price',
    sellPrice: 'Sell Price',
    netProfit: 'Net Profit / Loss',
    roi: 'ROI (Return on Investment)',
    totalValue: 'Total Value',
    initialQty: 'Initial Quantity',
    initialPrice: 'Initial Buy Price',
    addedQty: 'Added Quantity',
    addedPrice: 'Added Buy Price',
    newAverage: 'New Average Price',
    totalQty: 'Total Quantity',
    totalCost: 'Total Cost',
    entry: 'Entry Price',
    stopLoss: 'Stop Loss',
    takeProfit: 'Take Profit',
    rrRatio: 'Risk / Reward Ratio',
    potLoss: 'Potential Loss',
    potGain: 'Potential Gain',
    units: 'units',
    quantity: 'Quantity',
    netProfitPct: 'Profit / Loss %',
    hintProfitPct:
      'Enter buy price, sell price and quantity. Buy price and quantity must be greater than zero.',
    goldTotalTry: 'Total Value (USD)',
    goldTotalUsd: 'Total Value (EUR)',
    hintGoldSavings:
      'Enter holdings for any bullion product to see the live portfolio value in USD and EUR.',
    principal: 'Initial Capital',
    monthlyAdd: 'Monthly Contribution',
    years: 'Term (Years)',
    yearsSuffix: 'yrs',
    annualRate: 'Annual Return Rate',
    finalBalance: 'Final Balance',
    totalContributed: 'Total Contributed',
    totalEarnings: 'Total Earnings',
    yearCol: 'Year',
    contributedCol: 'Contributed',
    balanceCol: 'Balance',
    hintCompound:
      'Enter initial capital, term and annual return rate. Monthly contributions are optional.',
    hintProfit:
      'Fill in all fields and press Calculate. Buy price must be greater than zero.',
    hintAverage:
      'Fill in all four fields to compute the average cost. Total quantity must be greater than zero.',
    hintRisk:
      'Stop loss must be below entry and take profit above entry, otherwise risk/reward cannot be computed.',
  },
  desk: {
    title: 'Institutional Desk & Corporate Partnerships',
    subtitle:
      'Bullion dealers, financial institutions, fintech platforms and corporate sponsors — partner with Meridian Bullion.',
    cta: 'Contact the Institutional Desk',
    modalTitle: 'Institutional Inquiry',
    companyName: 'Company Name',
    corporateEmail: 'Corporate Email',
    inquiryType: 'Inquiry Type',
    message: 'Message',
    submit: 'Submit Inquiry',
    close: 'Close',
    receiptTitle: 'Inquiry Received',
    receiptBody:
      'Thank you. Your inquiry has been logged with our Institutional Desk. A relationship manager will respond to your corporate email within one business day.',
    receiptOk: 'Acknowledged',
    invalidForm: 'Please complete all fields with a valid corporate email address.',
    categories: {
      advertising: 'Corporate Advertising & Sponsorship',
      liquidity: 'Liquidity & Bullion Dealer Partnership',
      dataLicensing: 'Enterprise Data & API Licensing',
      media: 'Media & Press Inquiry',
    },
  },
  footer: {
    mission:
      'Meridian Bullion delivers real-time precious metals, energy, and foreign exchange market data with institutional precision.',
    about: 'About Meridian Bullion',
    methodology: 'Methodology & Data Sources',
    privacy: 'Privacy Policy (GDPR/CCPA)',
    terms: 'Terms of Service',
    contact: 'Institutional Contact',
    disclaimer: 'Financial Risk Disclaimer',
    faqTitle: 'Frequently Asked Questions',
    disclaimerBody:
      'Meridian Bullion provides market data for informational purposes only and does not constitute investment advice, an offer, or a solicitation to buy or sell any financial instrument. Precious metals, energy and foreign exchange markets are volatile and may move sharply against any position. Past performance is not indicative of future results. Always consult a licensed financial adviser before making investment decisions. Meridian Bullion accepts no liability for any loss arising from the use of this terminal.',
    aboutBody:
      'Meridian Bullion is a global market intelligence terminal delivering real-time spot prices for precious metals, energy commodities and major currency pairs. Built for institutional investors, corporate treasuries and demanding private traders across the United States, United Kingdom, European Union, Canada and Australia.',
    methodologyBody:
      'FX rates are aggregated from the open ExchangeRate-API and Frankfurter (European Central Bank reference rates) services and refreshed continuously. Spot gold is anchored to the PAXG/USD institutional gold token traded on Binance, which tracks one fine troy ounce of London Good Delivery gold. Energy and industrial commodity prices are reference benchmarks updated periodically. Bullion weights are derived from the standard 31.1035 gram troy ounce.',
    privacyBody:
      'Meridian Bullion is committed to GDPR and CCPA compliance. We do not require accounts, we do not sell personal data, and market data browsing leaves no personal trace. Inquiry forms transmit only the information you provide and are used solely to respond to your request. You may request deletion of any correspondence at any time.',
    termsBody:
      'By using this terminal you accept these terms. Market data is provided "as is" without warranty of any kind. Meridian Bullion does not execute trades, hold client funds, or provide personalised investment recommendations. Redistribution or resale of terminal data without an Enterprise Data Licence is prohibited.',
    faq: [
      {
        q: 'What is spot gold (XAU/USD)?',
        a: 'Spot gold is the current market price for immediate delivery of one troy ounce of London Good Delivery gold, quoted in US dollars. It is the global benchmark used by bullion desks, central banks and refiners.',
      },
      {
        q: 'How do I convert troy ounces to grams?',
        a: 'One troy ounce equals 31.1035 grams. To convert a troy-ounce price to a per-gram price, divide by 31.1035. Meridian Bullion publishes derived gram, 10-gram, 100-gram and kilogram values in the Gold Price by Weight table.',
      },
      {
        q: 'When does the global FX market open?',
        a: 'The interbank foreign exchange market trades continuously from Sunday 21:00 UTC (Sydney open) to Friday 22:00 UTC (New York close). The key regional centres are Tokyo, Zurich/London and New York — track their live status in the Global Market Sessions bar.',
      },
      {
        q: 'What drives the gold-silver ratio?',
        a: 'The gold-silver ratio measures how many silver ounces equal one gold ounce. It widens during risk-off periods and industrial demand cycles. Meridian Bullion publishes live spot values for both metals so desks can monitor the ratio in real time.',
      },
      {
        q: 'Are the prices suitable for trade execution?',
        a: 'Published prices are aggregated reference quotes for information and analysis. Executable institutional pricing requires a licensed liquidity provider — contact our Institutional Desk for liquidity partnership options.',
      },
    ],
    copyright: '© 2027 Meridian Bullion. All rights reserved.',
  },
};

const LangContext = { lang: 'en' as const, t: dict };

export function useLang() {
  return LangContext;
}

export type { Dict };
