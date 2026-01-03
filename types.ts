
export interface MarketData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  history: { time: string; value: number }[];
}

export interface TradingSignal {
  id: string;
  pair: string;
  type: 'BUY' | 'SELL';
  entry: number;
  target: number;
  stopLoss: number;
  timestamp: string;
  status: 'active' | 'hit' | 'closed';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum NavigationTab {
  DASHBOARD = 'dashboard',
  SIGNALS = 'signals',
  EDUCATION = 'education',
  AI_ANALYST = 'ai_analyst'
}
