import { MarketConfig, WeekRow, LastYearRevenue } from "./models";

export const config: MarketConfig = {
  market: "Nashville",
  region: "Central",
  targetFte: 25
};

export const weeks: WeekRow[] = [
  { weekEnding: "2025-12-21", targetRevenue: 120000, actualRevenue: 110000, revenuePerFte: 4500, openOrders: 0 },
  { weekEnding: "2025-12-28", targetRevenue: 125000, actualRevenue: 130000, revenuePerFte: 4800, openOrders: 0 },
  { weekEnding: "2026-01-04", targetRevenue: 130000, actualRevenue: 127000, revenuePerFte: 4700, openOrders: 0 },
  { weekEnding: "2026-01-11", targetRevenue: 135000, actualRevenue: 127000, revenuePerFte: 4700, openOrders: 0 },
  { weekEnding: "2026-01-18", targetRevenue: 140000, actualRevenue: 0,      revenuePerFte: 4700, openOrders: 0 },
  { weekEnding: "2026-01-25", targetRevenue: 145000, actualRevenue: 0,      revenuePerFte: 4700, openOrders: 0 },
  { weekEnding: "2026-02-01", targetRevenue: 150000, actualRevenue: 0,      revenuePerFte: 4700, openOrders: 0 }
];

export const lastYearActuals: LastYearRevenue[] = [
  { weekEnding: "2025-12-21", actualRevenue: 100000 },
  { weekEnding: "2025-12-28", actualRevenue: 118000 },
  { weekEnding: "2026-01-04", actualRevenue: 121000 },
  { weekEnding: "2026-01-11", actualRevenue: 119000 },
  { weekEnding: "2026-01-18", actualRevenue: 123000 },
  { weekEnding: "2026-01-25", actualRevenue: 126000 },
  { weekEnding: "2026-02-01", actualRevenue: 129000 }
];