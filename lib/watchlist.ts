export type NetIncomeTone = "positive" | "negative";
export type Trend = "up" | "down";

export interface Stock {
  id: string;
  name: string;
  exchange: string;
  ticker: string;
  /** Caminho do logo dentro de /public. Quando ausente, usamos o fallback ilustrado. */
  logo?: string;
  /** Classes do "tile" que envolve o logo. */
  tile: string;
  /** Deixa o logo branco (para tiles escuros). */
  invertLogo?: boolean;
  price: string;
  change: string;
  priceUp: boolean;
  marketCap: string;
  netIncome: string;
  netIncomeLabel: string;
  netIncomeDelta: string;
  netIncomeTrend: Trend;
  netIncomeTone: NetIncomeTone;
}

const visa: Stock = {
  id: "visa",
  name: "Visa Inc - Class A",
  exchange: "NYSE",
  ticker: "V",
  logo: "/logos/visa.svg",
  tile: "bg-white border-black/[0.07]",
  price: "$320.65",
  change: "+1.08%(+3.43)",
  priceUp: true,
  marketCap: "$628.81 Billion",
  netIncome: "$5.32 Billion",
  netIncomeLabel: "Net Income Q4 2024",
  netIncomeDelta: "9.15%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

const uber: Stock = {
  id: "uber",
  name: "Uber Technologies Inc",
  exchange: "NYSE",
  ticker: "UBER",
  logo: "/logos/uber.svg",
  tile: "bg-[#0b0b0c] border-black/10",
  invertLogo: true,
  price: "$61.71",
  change: "-0.26%(-0.16)",
  priceUp: false,
  marketCap: "$129.94 Billion",
  netIncome: "$2.61 Billion",
  netIncomeLabel: "Net Income Q3 2024",
  netIncomeDelta: "157.34%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

const ea: Stock = {
  id: "ea",
  name: "Electronic Arts Inc",
  exchange: "NASDAQ",
  ticker: "EA",
  logo: "/logos/ea.svg",
  tile: "bg-gradient-to-br from-[#ff5a3c] to-[#e11d2e] border-black/[0.06]",
  invertLogo: true,
  price: "$149.18",
  change: "+1.28%(+1.88)",
  priceUp: true,
  marketCap: "$39.13 Billion",
  netIncome: "$294.00 Million",
  netIncomeLabel: "Net Income Q2 2024",
  netIncomeDelta: "5.00%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

const nvidia: Stock = {
  id: "nvidia",
  name: "NVIDIA Corp",
  exchange: "NASDAQ",
  ticker: "NVDA",
  logo: "/logos/nvidia.svg",
  tile: "bg-[#76b900] border-[#5f9600]/40",
  invertLogo: true,
  price: "$140.22",
  change: "+0.39%(+0.55)",
  priceUp: true,
  marketCap: "$3.43 Trillion",
  netIncome: "$19.31 Billion",
  netIncomeLabel: "Net Income Q3 2024",
  netIncomeDelta: "16.33%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

const salesforce: Stock = {
  id: "salesforce",
  name: "Salesforce Inc",
  exchange: "NYSE",
  ticker: "CRM",
  logo: "/logos/salesforce.svg",
  tile: "bg-[#eaf7fc] border-[#00a1e0]/20",
  price: "$344.43",
  change: "+0.45%(+1.53)",
  priceUp: true,
  marketCap: "$329.62 Billion",
  netIncome: "$1.43 Billion",
  netIncomeLabel: "Net Income Q2 2024",
  netIncomeDelta: "-6.78%",
  netIncomeTrend: "down",
  netIncomeTone: "negative",
};

const nike: Stock = {
  id: "nike",
  name: "Nike Inc - Class B",
  exchange: "NYSE",
  ticker: "NKE",
  logo: "/logos/nike.svg",
  tile: "bg-[#0b0b0c] border-black/10",
  invertLogo: true,
  price: "$76.79",
  change: "+0.04%(+0.03)",
  priceUp: true,
  marketCap: "$114.30 Billion",
  netIncome: "$1.05 Billion",
  netIncomeLabel: "Net Income Q1 2024",
  netIncomeDelta: "-29.93%",
  netIncomeTrend: "down",
  netIncomeTone: "negative",
};

const cloudflare: Stock = {
  id: "cloudflare",
  name: "Cloudflare Inc - Class A",
  exchange: "NYSE",
  ticker: "NET",
  logo: "/logos/cloudflare.svg",
  tile: "bg-[#fff4ec] border-[#f38020]/25",
  price: "$112.58",
  change: "+0.90%(+1.00)",
  priceUp: true,
  marketCap: "$38.64 Billion",
  netIncome: "$-15.33 Million",
  netIncomeLabel: "Net Income Q3 2024",
  netIncomeDelta: "1.68%",
  netIncomeTrend: "down",
  netIncomeTone: "negative",
};

const snap: Stock = {
  id: "snap",
  name: "Snap Inc - Class A",
  exchange: "NYSE",
  ticker: "SNAP",
  logo: "/logos/snapchat.svg",
  tile: "bg-[#ffd60a] border-[#eec700]",
  invertLogo: true,
  price: "$11.18",
  change: "-0.71%(-0.08)",
  priceUp: false,
  marketCap: "$18.75 Billion",
  netIncome: "$-153.25 Million",
  netIncomeLabel: "Net Income Q3 2024",
  netIncomeDelta: "-38.36%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

const meta: Stock = {
  id: "meta",
  name: "Meta Platforms Inc",
  exchange: "NASDAQ",
  ticker: "META",
  logo: "/logos/meta.svg",
  tile: "bg-white border-black/[0.07]",
  price: "$607.75",
  change: "+1.32%(+7.90)",
  priceUp: true,
  marketCap: "$1.53 Trillion",
  netIncome: "$15.69 Billion",
  netIncomeLabel: "Net Income Q3 2024",
  netIncomeDelta: "16.51%",
  netIncomeTrend: "up",
  netIncomeTone: "positive",
};

export const allStocks: Stock[] = [
  visa,
  uber,
  ea,
  nvidia,
  salesforce,
  nike,
  cloudflare,
  snap,
  meta,
];

export interface Watchlist {
  id: string;
  label: string;
  showMembers: boolean;
  stocks: Stock[];
}

export const watchlists: Watchlist[] = [
  { id: "primary", label: "Primary", showMembers: false, stocks: allStocks },
  {
    id: "delta-sg",
    label: "Delta SG",
    showMembers: true,
    stocks: [visa, nvidia, salesforce, meta],
  },
  {
    id: "delta-sea",
    label: "Delta Sea",
    showMembers: true,
    stocks: [uber, ea, nike, snap, cloudflare],
  },
  { id: "delta-usa", label: "Delta USA", showMembers: true, stocks: allStocks },
];

export const marketTabs = [
  { id: "watchlist", label: "Watchlist", icon: "bookmark" as const },
  { id: "markets", label: "Markets", icon: "globe" as const },
  { id: "calendar", label: "Calendar", icon: "calendar" as const },
  { id: "commodities", label: "Commodities", icon: "boxes" as const },
  { id: "crypto", label: "Crypto", icon: "bitcoin" as const },
  { id: "forex", label: "Forex", icon: "fx" as const },
  { id: "economy", label: "Economy", icon: "earth" as const },
];
