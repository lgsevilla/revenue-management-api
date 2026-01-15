export interface MarketConfig {
  market: string;
  region: string;
  targetFte: number;
}

export interface WeekRow {
  weekEnding: string;          
  targetRevenue: number;       
  actualRevenue?: number;      
  revenuePerFte?: number;      
  openOrders?: number;         
}

export interface LastYearRevenue {
  weekEnding: string;              
  actualRevenue: number;          
}