/* Dados de demonstração do app — todos os valores são fictícios. */

export interface IndexQuote {
  id: string;
  name: string;
  symbol: string;
  value: string;
  change: string;
  changePct: number;
  spark: number[];
}

export const indices: IndexQuote[] = [
  {
    id: "spx",
    name: "S&P 500",
    symbol: "SPX",
    value: "6,842.31",
    change: "+42.18",
    changePct: 0.62,
    spark: [38, 40, 39, 42, 44, 43, 47, 46, 49, 51, 50, 54],
  },
  {
    id: "ndx",
    name: "Nasdaq 100",
    symbol: "NDX",
    value: "25,318.44",
    change: "+236.10",
    changePct: 0.94,
    spark: [31, 33, 32, 36, 38, 37, 41, 44, 43, 47, 51, 55],
  },
  {
    id: "dji",
    name: "Dow Jones",
    symbol: "DJI",
    value: "48,214.08",
    change: "-87.42",
    changePct: -0.18,
    spark: [52, 51, 53, 50, 51, 49, 48, 50, 47, 48, 46, 45],
  },
  {
    id: "rut",
    name: "Russell 2000",
    symbol: "RUT",
    value: "2,548.77",
    change: "+10.36",
    changePct: 0.41,
    spark: [40, 41, 39, 42, 41, 43, 44, 42, 45, 44, 46, 47],
  },
];

export interface Mover {
  id: string;
  name: string;
  symbol: string;
  price: string;
  changePct: number;
  volume: string;
  logo?: string;
  tile: string;
  invert?: boolean;
}

export const movers: Mover[] = [
  {
    id: "nvda",
    name: "NVIDIA Corp",
    symbol: "NVDA",
    price: "$140.22",
    changePct: 3.82,
    volume: "312.4M",
    logo: "/logos/nvidia.svg",
    tile: "bg-[#76b900] border-[#5f9600]/40",
    invert: true,
  },
  {
    id: "meta",
    name: "Meta Platforms Inc",
    symbol: "META",
    price: "$607.75",
    changePct: 2.14,
    volume: "18.6M",
    logo: "/logos/meta.svg",
    tile: "bg-white border-black/[0.07]",
  },
  {
    id: "v",
    name: "Visa Inc",
    symbol: "V",
    price: "$320.65",
    changePct: 1.08,
    volume: "6.2M",
    logo: "/logos/visa.svg",
    tile: "bg-white border-black/[0.07]",
  },
  {
    id: "ea",
    name: "Electronic Arts",
    symbol: "EA",
    price: "$149.18",
    changePct: 1.28,
    volume: "3.1M",
    logo: "/logos/ea.svg",
    tile: "bg-gradient-to-br from-[#ff5a3c] to-[#e11d2e] border-black/[0.06]",
    invert: true,
  },
  {
    id: "net",
    name: "Cloudflare Inc",
    symbol: "NET",
    price: "$112.58",
    changePct: 0.9,
    volume: "4.7M",
    logo: "/logos/cloudflare.svg",
    tile: "bg-[#fff4ec] border-[#f38020]/25",
  },
  {
    id: "crm",
    name: "Salesforce Inc",
    symbol: "CRM",
    price: "$344.43",
    changePct: 0.45,
    volume: "5.4M",
    logo: "/logos/salesforce.svg",
    tile: "bg-[#eaf7fc] border-[#00a1e0]/20",
  },
  {
    id: "nke",
    name: "Nike Inc",
    symbol: "NKE",
    price: "$76.79",
    changePct: 0.04,
    volume: "9.4M",
    logo: "/logos/nike.svg",
    tile: "bg-[#0b0b0c] border-black/10",
    invert: true,
  },
  {
    id: "uber",
    name: "Uber Technologies",
    symbol: "UBER",
    price: "$61.71",
    changePct: -0.26,
    volume: "22.8M",
    logo: "/logos/uber.svg",
    tile: "bg-[#0b0b0c] border-black/10",
    invert: true,
  },
  {
    id: "snap",
    name: "Snap Inc",
    symbol: "SNAP",
    price: "$11.18",
    changePct: -0.71,
    volume: "31.2M",
    logo: "/logos/snapchat.svg",
    tile: "bg-[#ffd60a] border-[#eec700]",
    invert: true,
  },
  {
    id: "amd",
    name: "Advanced Micro Devices",
    symbol: "AMD",
    price: "$168.44",
    changePct: -1.82,
    volume: "48.9M",
    tile: "bg-neutral-100 border-black/[0.06]",
  },
  {
    id: "pltr",
    name: "Palantir Technologies",
    symbol: "PLTR",
    price: "$82.36",
    changePct: -2.44,
    volume: "64.1M",
    tile: "bg-neutral-100 border-black/[0.06]",
  },
  {
    id: "coin",
    name: "Coinbase Global",
    symbol: "COIN",
    price: "$298.12",
    changePct: -3.16,
    volume: "12.4M",
    tile: "bg-neutral-100 border-black/[0.06]",
  },
];

export const sectors = [
  { name: "Technology", changePct: 1.24 },
  { name: "Communication Services", changePct: 0.88 },
  { name: "Consumer Discretionary", changePct: 0.54 },
  { name: "Financials", changePct: 0.21 },
  { name: "Industrials", changePct: -0.12 },
  { name: "Health Care", changePct: -0.36 },
  { name: "Energy", changePct: -0.74 },
  { name: "Utilities", changePct: -1.02 },
];

export type CommodityCategory = "Energy" | "Metals" | "Agriculture";

export interface Commodity {
  id: string;
  name: string;
  symbol: string;
  category: CommodityCategory;
  unit: string;
  price: number;
  changePct: number;
  ytd: number;
  low: number;
  high: number;
  decimals: number;
}

export const commodities: Commodity[] = [
  {
    id: "cl",
    name: "WTI Crude Oil",
    symbol: "CL",
    category: "Energy",
    unit: "USD / bbl",
    price: 71.42,
    changePct: 1.86,
    ytd: 4.2,
    low: 62.1,
    high: 82.4,
    decimals: 2,
  },
  {
    id: "brn",
    name: "Brent Crude",
    symbol: "BRN",
    category: "Energy",
    unit: "USD / bbl",
    price: 75.18,
    changePct: 1.62,
    ytd: 3.1,
    low: 66.8,
    high: 86.2,
    decimals: 2,
  },
  {
    id: "ng",
    name: "Natural Gas",
    symbol: "NG",
    category: "Energy",
    unit: "USD / MMBtu",
    price: 3.42,
    changePct: -2.14,
    ytd: -18.4,
    low: 2.6,
    high: 4.85,
    decimals: 2,
  },
  {
    id: "gc",
    name: "Gold",
    symbol: "GC",
    category: "Metals",
    unit: "USD / oz",
    price: 2684.3,
    changePct: 0.42,
    ytd: 27.6,
    low: 2310,
    high: 2790,
    decimals: 2,
  },
  {
    id: "si",
    name: "Silver",
    symbol: "SI",
    category: "Metals",
    unit: "USD / oz",
    price: 31.24,
    changePct: 0.88,
    ytd: 24.1,
    low: 26.1,
    high: 34.9,
    decimals: 2,
  },
  {
    id: "hg",
    name: "Copper",
    symbol: "HG",
    category: "Metals",
    unit: "USD / lb",
    price: 4.28,
    changePct: -0.36,
    ytd: 6.8,
    low: 3.9,
    high: 4.85,
    decimals: 2,
  },
  {
    id: "zc",
    name: "Corn",
    symbol: "ZC",
    category: "Agriculture",
    unit: "USc / bu",
    price: 442.75,
    changePct: 0.64,
    ytd: -2.4,
    low: 401,
    high: 498,
    decimals: 2,
  },
  {
    id: "zw",
    name: "Wheat",
    symbol: "ZW",
    category: "Agriculture",
    unit: "USc / bu",
    price: 548.5,
    changePct: -0.92,
    ytd: -8.1,
    low: 502,
    high: 642,
    decimals: 2,
  },
  {
    id: "kc",
    name: "Coffee",
    symbol: "KC",
    category: "Agriculture",
    unit: "USc / lb",
    price: 318.4,
    changePct: 2.35,
    ytd: 68.2,
    low: 172,
    high: 340,
    decimals: 2,
  },
  {
    id: "zs",
    name: "Soybean",
    symbol: "ZS",
    category: "Agriculture",
    unit: "USc / bu",
    price: 1024.25,
    changePct: 0.28,
    ytd: -4.6,
    low: 940,
    high: 1190,
    decimals: 2,
  },
];

export interface Coin {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change24h: number;
  change7d: number;
  marketCap: string;
  volume: string;
  spark: number[];
  logo: string;
  tile: string;
}

export const coins: Coin[] = [
  {
    id: "btc",
    name: "Bitcoin",
    symbol: "BTC",
    price: "$103,482.12",
    change24h: 2.14,
    change7d: 6.82,
    marketCap: "$2.05T",
    volume: "$48.2B",
    spark: [41, 43, 42, 46, 45, 49, 48, 52, 51, 55, 54, 58],
    logo: "/logos/btc.svg",
    tile: "bg-[#fff4e5] border-[#f7931a]/25",
  },
  {
    id: "eth",
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,942.18",
    change24h: 1.48,
    change7d: 4.12,
    marketCap: "$474.8B",
    volume: "$21.4B",
    spark: [44, 43, 45, 44, 47, 46, 49, 48, 50, 52, 51, 54],
    logo: "/logos/eth.svg",
    tile: "bg-neutral-100 border-black/[0.06]",
  },
  {
    id: "sol",
    name: "Solana",
    symbol: "SOL",
    price: "$214.36",
    change24h: -1.22,
    change7d: 8.64,
    marketCap: "$102.4B",
    volume: "$5.8B",
    spark: [35, 38, 37, 41, 39, 44, 42, 47, 45, 50, 48, 53],
    logo: "/logos/sol.svg",
    tile: "bg-[#f4f0ff] border-[#9945ff]/20",
  },
  {
    id: "xrp",
    name: "XRP",
    symbol: "XRP",
    price: "$2.42",
    change24h: 0.84,
    change7d: -3.12,
    marketCap: "$138.6B",
    volume: "$3.9B",
    spark: [48, 47, 49, 46, 47, 45, 46, 44, 45, 43, 44, 42],
    logo: "/logos/xrp.svg",
    tile: "bg-[#eaf7f0] border-[#25a768]/20",
  },
  {
    id: "bnb",
    name: "BNB",
    symbol: "BNB",
    price: "$712.55",
    change24h: 0.36,
    change7d: 1.84,
    marketCap: "$103.8B",
    volume: "$1.9B",
    spark: [42, 43, 42, 44, 43, 45, 44, 46, 45, 46, 45, 47],
    logo: "/logos/bnb.svg",
    tile: "bg-[#fff9e6] border-[#f0b90b]/30",
  },
  {
    id: "doge",
    name: "Dogecoin",
    symbol: "DOGE",
    price: "$0.3842",
    change24h: -2.46,
    change7d: 11.28,
    marketCap: "$56.4B",
    volume: "$2.7B",
    spark: [30, 34, 32, 38, 36, 42, 40, 46, 44, 50, 47, 52],
    logo: "/logos/doge.svg",
    tile: "bg-[#fdf6e3] border-[#c2a633]/25",
  },
  {
    id: "ada",
    name: "Cardano",
    symbol: "ADA",
    price: "$1.08",
    change24h: 1.12,
    change7d: 2.44,
    marketCap: "$38.2B",
    volume: "$1.2B",
    spark: [40, 39, 41, 40, 42, 41, 43, 42, 44, 43, 45, 46],
    logo: "/logos/ada.svg",
    tile: "bg-[#eaf1ff] border-[#0033ad]/15",
  },
];

export interface Currency {
  code: string;
  name: string;
  /** Unidades da moeda por 1 USD. */
  rate: number;
}

export const currencies: Currency[] = [
  { code: "USD", name: "US Dollar", rate: 1 },
  { code: "EUR", name: "Euro", rate: 0.9214 },
  { code: "GBP", name: "British Pound", rate: 0.7892 },
  { code: "JPY", name: "Japanese Yen", rate: 154.82 },
  { code: "CHF", name: "Swiss Franc", rate: 0.8846 },
  { code: "CAD", name: "Canadian Dollar", rate: 1.3982 },
  { code: "AUD", name: "Australian Dollar", rate: 1.5324 },
  { code: "BRL", name: "Brazilian Real", rate: 5.842 },
  { code: "CNY", name: "Chinese Yuan", rate: 7.1284 },
  { code: "MXN", name: "Mexican Peso", rate: 18.42 },
  { code: "INR", name: "Indian Rupee", rate: 88.64 },
  { code: "SEK", name: "Swedish Krona", rate: 10.42 },
];

export interface ForexPair {
  id: string;
  pair: string;
  name: string;
  rate: number;
  changePct: number;
  spread: number;
  low: number;
  high: number;
  decimals: number;
}

export const forexPairs: ForexPair[] = [
  {
    id: "eurusd",
    pair: "EUR/USD",
    name: "Euro / US Dollar",
    rate: 1.0853,
    changePct: 0.18,
    spread: 0.0002,
    low: 1.0812,
    high: 1.0881,
    decimals: 4,
  },
  {
    id: "gbpusd",
    pair: "GBP/USD",
    name: "British Pound / US Dollar",
    rate: 1.2671,
    changePct: -0.12,
    spread: 0.0003,
    low: 1.2628,
    high: 1.2704,
    decimals: 4,
  },
  {
    id: "usdjpy",
    pair: "USD/JPY",
    name: "US Dollar / Japanese Yen",
    rate: 154.82,
    changePct: 0.34,
    spread: 0.02,
    low: 153.94,
    high: 155.11,
    decimals: 2,
  },
  {
    id: "usdchf",
    pair: "USD/CHF",
    name: "US Dollar / Swiss Franc",
    rate: 0.8846,
    changePct: -0.08,
    spread: 0.0002,
    low: 0.8818,
    high: 0.8872,
    decimals: 4,
  },
  {
    id: "audusd",
    pair: "AUD/USD",
    name: "Australian Dollar / US Dollar",
    rate: 0.6526,
    changePct: 0.22,
    spread: 0.0002,
    low: 0.6491,
    high: 0.6543,
    decimals: 4,
  },
  {
    id: "usdcad",
    pair: "USD/CAD",
    name: "US Dollar / Canadian Dollar",
    rate: 1.3982,
    changePct: 0.05,
    spread: 0.0002,
    low: 1.3948,
    high: 1.4009,
    decimals: 4,
  },
  {
    id: "usdbrl",
    pair: "USD/BRL",
    name: "US Dollar / Brazilian Real",
    rate: 5.842,
    changePct: -0.42,
    spread: 0.004,
    low: 5.812,
    high: 5.884,
    decimals: 4,
  },
  {
    id: "usdcny",
    pair: "USD/CNY",
    name: "US Dollar / Chinese Yuan",
    rate: 7.1284,
    changePct: 0.03,
    spread: 0.002,
    low: 7.112,
    high: 7.1402,
    decimals: 4,
  },
];

export type EventCategory = "Earnings" | "Economics" | "Dividends";
export type CountryCode = "US" | "EU" | "JP" | "UK" | "CN";

export interface CalendarEvent {
  id: string;
  day: number;
  time: string;
  country: CountryCode;
  title: string;
  subtitle: string;
  category: EventCategory;
  importance: 1 | 2 | 3;
  actual?: string;
  forecast?: string;
  previous?: string;
  logo?: string;
  tile?: string;
  invert?: boolean;
}

export const calendarEvents: CalendarEvent[] = [
  {
    id: "empire",
    day: 0,
    time: "08:30",
    country: "US",
    title: "Empire State Manufacturing",
    subtitle: "December · Manufacturing index",
    category: "Economics",
    importance: 2,
    forecast: "12.0",
    previous: "18.7",
  },
  {
    id: "orcl",
    day: 0,
    time: "16:05",
    country: "US",
    title: "Oracle · Q2 2027",
    subtitle: "Earnings after close · EPS forecast $1.64",
    category: "Earnings",
    importance: 3,
    forecast: "$1.64",
    logo: "/logos/salesforce.svg",
    tile: "bg-[#fdeeee] border-[#c74634]/20",
  },
  {
    id: "lagarde",
    day: 0,
    time: "16:30",
    country: "EU",
    title: "ECB President Lagarde speaks",
    subtitle: "Frankfurt · Monetary policy outlook",
    category: "Economics",
    importance: 2,
  },
  {
    id: "cpi",
    day: 1,
    time: "08:30",
    country: "US",
    title: "Consumer Price Index",
    subtitle: "November · Year over year",
    category: "Economics",
    importance: 3,
    actual: "2.4%",
    forecast: "2.5%",
    previous: "2.6%",
  },
  {
    id: "zew",
    day: 1,
    time: "09:00",
    country: "EU",
    title: "ZEW Economic Sentiment",
    subtitle: "December · Germany",
    category: "Economics",
    importance: 2,
    forecast: "21.4",
    previous: "19.2",
  },
  {
    id: "adbe",
    day: 1,
    time: "16:05",
    country: "US",
    title: "Adobe · Q4 2026",
    subtitle: "Earnings after close · EPS forecast $4.67",
    category: "Earnings",
    importance: 3,
    forecast: "$4.67",
    logo: "/logos/cloudflare.svg",
    tile: "bg-[#fdeeee] border-[#fa0f00]/20",
  },
  {
    id: "msft-div",
    day: 1,
    time: "16:30",
    country: "US",
    title: "Microsoft · ex-dividend",
    subtitle: "$0.83 per share · Yield 0.7%",
    category: "Dividends",
    importance: 1,
  },
  {
    id: "retail",
    day: 2,
    time: "08:30",
    country: "US",
    title: "Retail Sales",
    subtitle: "November · Month over month",
    category: "Economics",
    importance: 2,
    actual: "0.4%",
    forecast: "0.3%",
    previous: "-0.1%",
  },
  {
    id: "fomc",
    day: 2,
    time: "14:00",
    country: "US",
    title: "FOMC Rate Decision",
    subtitle: "Federal Reserve · Target range",
    category: "Economics",
    importance: 3,
    actual: "3.75%",
    forecast: "3.75%",
    previous: "4.00%",
  },
  {
    id: "powell",
    day: 2,
    time: "14:30",
    country: "US",
    title: "Fed Chair Press Conference",
    subtitle: "Washington · Policy statement",
    category: "Economics",
    importance: 3,
  },
  {
    id: "fdx",
    day: 2,
    time: "16:05",
    country: "US",
    title: "FedEx · Q2 2027",
    subtitle: "Earnings after close · EPS forecast $4.12",
    category: "Earnings",
    importance: 2,
    forecast: "$4.12",
    logo: "/logos/uber.svg",
    tile: "bg-[#4d148c] border-[#4d148c]",
    invert: true,
  },
  {
    id: "claims",
    day: 3,
    time: "08:30",
    country: "US",
    title: "Initial Jobless Claims",
    subtitle: "Week ending Dec 12",
    category: "Economics",
    importance: 2,
    actual: "218K",
    forecast: "224K",
    previous: "221K",
  },
  {
    id: "philly",
    day: 3,
    time: "08:30",
    country: "US",
    title: "Philadelphia Fed Manufacturing",
    subtitle: "December · Business outlook",
    category: "Economics",
    importance: 1,
    forecast: "3.2",
    previous: "5.6",
  },
  {
    id: "nke",
    day: 3,
    time: "16:05",
    country: "US",
    title: "Nike · Q2 2027",
    subtitle: "Earnings after close · EPS forecast $0.64",
    category: "Earnings",
    importance: 3,
    forecast: "$0.64",
    logo: "/logos/nike.svg",
    tile: "bg-[#0b0b0c] border-black/10",
    invert: true,
  },
  {
    id: "acn",
    day: 3,
    time: "16:05",
    country: "US",
    title: "Accenture · Q1 2027",
    subtitle: "Earnings before open · EPS forecast $3.42",
    category: "Earnings",
    importance: 2,
    forecast: "$3.42",
    logo: "/logos/salesforce.svg",
    tile: "bg-[#f3f0ff] border-[#a100ff]/20",
  },
  {
    id: "boj",
    day: 4,
    time: "08:30",
    country: "JP",
    title: "BoJ Policy Rate",
    subtitle: "Bank of Japan · Overnight rate",
    category: "Economics",
    importance: 3,
    forecast: "0.75%",
    previous: "0.50%",
  },
  {
    id: "umich",
    day: 4,
    time: "10:00",
    country: "US",
    title: "UMich Consumer Sentiment",
    subtitle: "December · Preliminary",
    category: "Economics",
    importance: 2,
    forecast: "74.2",
    previous: "73.5",
  },
  {
    id: "mu",
    day: 4,
    time: "16:00",
    country: "US",
    title: "Micron · Q1 2027",
    subtitle: "Earnings after close · EPS forecast $1.88",
    category: "Earnings",
    importance: 2,
    forecast: "$1.88",
    logo: "/logos/nvidia.svg",
    tile: "bg-[#e9f2ff] border-[#0f62fe]/20",
  },
  {
    id: "v-div",
    day: 4,
    time: "16:15",
    country: "US",
    title: "Visa · ex-dividend",
    subtitle: "$0.59 per share · Yield 0.7%",
    category: "Dividends",
    importance: 1,
  },
];

/** Segunda-feira da semana usada como base pela agenda (dez/2026). */
export const CALENDAR_BASE = new Date(2026, 11, 14);

export interface EconomySeriesPoint {
  label: string;
  value: number;
}

export const economySeries: Record<
  "gdp" | "cpi" | "unemployment",
  EconomySeriesPoint[]
> = {
  gdp: [
    { label: "Q2'25", value: 2.4 },
    { label: "Q3'25", value: 2.8 },
    { label: "Q4'25", value: 2.6 },
    { label: "Q1'26", value: 2.9 },
    { label: "Q2'26", value: 3.0 },
    { label: "Q3'26", value: 3.1 },
  ],
  cpi: [
    { label: "Q2'25", value: 3.4 },
    { label: "Q3'25", value: 3.2 },
    { label: "Q4'25", value: 2.9 },
    { label: "Q1'26", value: 2.7 },
    { label: "Q2'26", value: 2.5 },
    { label: "Q3'26", value: 2.4 },
  ],
  unemployment: [
    { label: "Q2'25", value: 4.1 },
    { label: "Q3'25", value: 4.0 },
    { label: "Q4'25", value: 4.2 },
    { label: "Q1'26", value: 4.3 },
    { label: "Q2'26", value: 4.1 },
    { label: "Q3'26", value: 4.2 },
  ],
};

export const economyIndicators = [
  {
    id: "gdp",
    label: "GDP Growth",
    value: "3.1%",
    period: "Q3 2026",
    change: 0.2,
    positive: true,
    hint: "vs. 2.9% prior quarter",
  },
  {
    id: "cpi",
    label: "Inflation (CPI)",
    value: "2.4%",
    period: "November 2026",
    change: -0.1,
    positive: true,
    hint: "vs. 2.5% prior month",
  },
  {
    id: "unemployment",
    label: "Unemployment",
    value: "4.2%",
    period: "November 2026",
    change: 0.1,
    positive: false,
    hint: "vs. 4.1% prior month",
  },
  {
    id: "rate",
    label: "Fed Funds Rate",
    value: "3.75%",
    period: "December 2026",
    change: -0.25,
    positive: true,
    hint: "cut from 4.00%",
  },
];

export const countryIndicators = [
  {
    country: "United States",
    code: "US",
    gdp: "3.1%",
    cpi: "2.4%",
    unemployment: "4.2%",
    rate: "3.75%",
    trend: "down",
  },
  {
    country: "Euro Area",
    code: "EU",
    gdp: "1.2%",
    cpi: "2.1%",
    unemployment: "6.3%",
    rate: "2.75%",
    trend: "down",
  },
  {
    country: "United Kingdom",
    code: "UK",
    gdp: "1.4%",
    cpi: "2.6%",
    unemployment: "4.4%",
    rate: "3.50%",
    trend: "down",
  },
  {
    country: "Japan",
    code: "JP",
    gdp: "0.8%",
    cpi: "2.9%",
    unemployment: "2.5%",
    rate: "0.75%",
    trend: "up",
  },
  {
    country: "China",
    code: "CN",
    gdp: "4.6%",
    cpi: "0.7%",
    unemployment: "5.1%",
    rate: "3.00%",
    trend: "down",
  },
  {
    country: "Brazil",
    code: "BR",
    gdp: "2.9%",
    cpi: "4.8%",
    unemployment: "6.6%",
    rate: "12.25%",
    trend: "up",
  },
];

export const recentActivity = [
  {
    id: "nvda",
    title: "NVDA crossed $140.00",
    detail: "Price alert · Delta USA",
    time: "12 min ago",
    tone: "positive" as const,
  },
  {
    id: "v-earnings",
    title: "Visa earnings in 2 days",
    detail: "Q4 2026 · Dec 18, after close",
    time: "1 hour ago",
    tone: "neutral" as const,
  },
  {
    id: "delta",
    title: "Delta USA updated",
    detail: "3 companies added to the list",
    time: "3 hours ago",
    tone: "neutral" as const,
  },
];
