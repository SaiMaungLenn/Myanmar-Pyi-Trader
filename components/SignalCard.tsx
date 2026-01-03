
import React from 'react';
import { TradingSignal } from '../types';

interface SignalCardProps {
  signal: TradingSignal;
}

const SignalCard: React.FC<SignalCardProps> = ({ signal }) => {
  const isBuy = signal.type === 'BUY';

  return (
    <div className="glass-effect rounded-2xl p-6 transition-all hover:scale-[1.02] cursor-pointer">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{signal.pair}</h3>
          <span className="text-xs text-slate-400">{signal.timestamp}</span>
        </div>
        <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
          isBuy ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {signal.type}
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 uppercase font-medium">Entry</span>
          <span className="text-lg font-mono font-semibold">{signal.entry.toFixed(5)}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 uppercase font-medium">Target</span>
          <span className="text-lg font-mono font-semibold text-emerald-400">{signal.target.toFixed(5)}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 uppercase font-medium">Stop</span>
          <span className="text-lg font-mono font-semibold text-red-400">{signal.stopLoss.toFixed(5)}</span>
        </div>
      </div>

      <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
        <div 
          className={`h-full ${isBuy ? 'bg-emerald-500' : 'bg-red-500'}`} 
          style={{ width: '45%' }}
        ></div>
      </div>
      <div className="flex justify-between mt-2 text-[10px] text-slate-500 uppercase font-bold">
        <span>Stop</span>
        <span>In Progress</span>
        <span>Target</span>
      </div>
    </div>
  );
};

export default SignalCard;
