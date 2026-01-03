
import React, { useState, useEffect, useRef } from 'react';
import { MarketData, TradingSignal, ChatMessage, NavigationTab } from './types';
import { getMarketAnalysis, getQuickTip } from './services/geminiService';
import MarketChart from './components/MarketChart';
import SignalCard from './components/SignalCard';

// Mock Data
const INITIAL_MARKET_DATA: MarketData[] = [
  {
    symbol: 'XAU/USD',
    price: 2034.45,
    change: 12.30,
    changePercent: 0.61,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 2020 + Math.random() * 30 }))
  },
  {
    symbol: 'BTC/USDT',
    price: 64230.10,
    change: -420.50,
    changePercent: -0.65,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 64000 + Math.random() * 1000 }))
  },
  {
    symbol: 'EUR/USD',
    price: 1.0845,
    change: 0.0012,
    changePercent: 0.11,
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, value: 1.08 + Math.random() * 0.01 }))
  }
];

const MOCK_SIGNALS: TradingSignal[] = [
  {
    id: '1',
    pair: 'XAU/USD',
    type: 'BUY',
    entry: 2030.00,
    target: 2050.00,
    stopLoss: 2015.00,
    timestamp: '2 hours ago',
    status: 'active'
  },
  {
    id: '2',
    pair: 'GBP/USD',
    type: 'SELL',
    entry: 1.2650,
    target: 1.2580,
    stopLoss: 1.2720,
    timestamp: '4 hours ago',
    status: 'active'
  },
  {
    id: '3',
    pair: 'ETH/USDT',
    type: 'BUY',
    entry: 3450.00,
    target: 3600.00,
    stopLoss: 3380.00,
    timestamp: '1 day ago',
    status: 'active'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.DASHBOARD);
  const [marketData, setMarketData] = useState<MarketData[]>(INITIAL_MARKET_DATA);
  const [signals] = useState<TradingSignal[]>(MOCK_SIGNALS);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quickTip, setQuickTip] = useState<string | undefined>('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTip = async () => {
      const tip = await getQuickTip();
      setQuickTip(tip);
    };
    fetchTip();
    
    // Auto-scroll chat
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: userInput, timestamp: new Date() };
    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    setIsTyping(true);

    const response = await getMarketAnalysis(userInput);
    const aiMsg: ChatMessage = { role: 'model', text: response, timestamp: new Date() };
    setChatHistory(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const renderDashboard = () => (
    <div className="space-y-8 animate-fadeIn">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {marketData.map((data) => (
          <div key={data.symbol} className="glass-effect rounded-3xl p-6 overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">{data.symbol}</h2>
              <div className={`text-sm font-semibold ${data.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {data.change >= 0 ? '+' : ''}{data.changePercent.toFixed(2)}%
              </div>
            </div>
            <div className="text-3xl font-mono font-bold mb-6">${data.price.toLocaleString()}</div>
            <MarketChart data={data} />
          </div>
        ))}
      </section>

      <section className="glass-effect rounded-3xl p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Active Signals</h2>
          <button 
            onClick={() => setActiveTab(NavigationTab.SIGNALS)}
            className="text-amber-400 font-semibold hover:underline"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signals.map(s => <SignalCard key={s.id} signal={s} />)}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="glass-effect rounded-3xl p-8 bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
          <h2 className="text-2xl font-bold mb-4 gradient-text">Daily Market Insight</h2>
          <p className="text-slate-300 leading-relaxed mb-6">
            {quickTip || "Market conditions are currently stable. Focus on the upcoming FOMC meeting for gold volatility."}
          </p>
          <button 
            onClick={() => setActiveTab(NavigationTab.AI_ANALYST)}
            className="bg-amber-500 hover:bg-amber-600 text-black font-bold py-3 px-6 rounded-xl transition-all"
          >
            Ask AI Analyst
          </button>
        </section>

        <section className="glass-effect rounded-3xl p-8 bg-gradient-to-br from-emerald-500/10 to-transparent border-emerald-500/20">
          <h2 className="text-2xl font-bold mb-4 text-emerald-400">Join Community</h2>
          <p className="text-slate-300 mb-6">Connect with thousands of traders across Myanmar. Share strategies and grow together.</p>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"><i className="fab fa-telegram text-2xl text-blue-400"></i></a>
            <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"><i className="fab fa-facebook text-2xl text-blue-600"></i></a>
            <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"><i className="fab fa-youtube text-2xl text-red-500"></i></a>
          </div>
        </section>
      </div>
    </div>
  );

  const renderSignals = () => (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Premium Signals</h1>
        <div className="flex gap-2">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-bold">LIVE UPDATES</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {signals.map(s => <SignalCard key={s.id} signal={s} />)}
        {/* Mocking more for visualization */}
        <SignalCard signal={{...signals[0], id: '4', pair: 'USD/JPY', type: 'SELL', entry: 150.20, target: 148.50, stopLoss: 151.00}} />
      </div>
    </div>
  );

  const renderEducation = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fadeIn">
      {[
        { title: 'Forex Fundamentals', icon: 'fa-globe', desc: 'Master the basics of currency exchange and global markets.' },
        { title: 'Technical Analysis', icon: 'fa-chart-line', desc: 'Learn to read candlesticks, trends, and complex indicators.' },
        { title: 'Risk Management', icon: 'fa-shield-halved', desc: 'The most important skill: protecting your capital from losses.' },
        { title: 'Crypto Basics', icon: 'fa-bitcoin-sign', desc: 'Navigate the world of digital assets and decentralized finance.' },
        { title: 'Gold Trading', icon: 'fa-coins', desc: 'Why gold is a safe haven and how to trade it effectively.' },
        { title: 'Psychology of Trading', icon: 'fa-brain', desc: 'Managing emotions and developing a winning mindset.' }
      ].map((item, i) => (
        <div key={i} className="glass-effect p-8 rounded-3xl group hover:border-amber-500/50 transition-all cursor-pointer">
          <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-all">
            <i className={`fas ${item.icon} text-3xl text-amber-500`}></i>
          </div>
          <h3 className="text-xl font-bold mb-3">{item.title}</h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">{item.desc}</p>
          <button className="text-amber-500 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
            Start Learning <i className="fas fa-arrow-right text-xs"></i>
          </button>
        </div>
      ))}
    </div>
  );

  const renderAIAnalyst = () => (
    <div className="h-[calc(100vh-12rem)] flex flex-col glass-effect rounded-3xl overflow-hidden animate-fadeIn">
      <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-black font-bold">
            <i className="fas fa-robot text-xl"></i>
          </div>
          <div>
            <h2 className="font-bold text-lg">AI Market Analyst</h2>
            <p className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span> Online & Ready
            </p>
          </div>
        </div>
        <button onClick={() => setChatHistory([])} className="text-slate-400 hover:text-white text-sm">Clear Chat</button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {chatHistory.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 max-w-md mx-auto">
            <div className="text-amber-500 text-5xl opacity-20"><i className="fas fa-comments"></i></div>
            <h3 className="text-xl font-bold">Ask anything about the market</h3>
            <p className="text-slate-400 text-sm">"What's the outlook for Gold this week?" or "Explain the Head and Shoulders pattern."</p>
          </div>
        )}
        {chatHistory.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-amber-500 text-black font-medium rounded-tr-none' 
                : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
            }`}>
              <div className="whitespace-pre-wrap leading-relaxed">{msg.text}</div>
              <div className={`text-[10px] mt-2 opacity-60 ${msg.role === 'user' ? 'text-black' : 'text-slate-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="p-6 bg-slate-800/50 border-t border-slate-700">
        <div className="relative flex items-center">
          <input 
            type="text" 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Ask AI Analyst something..."
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl py-4 pl-6 pr-16 focus:outline-none focus:border-amber-500 transition-all font-medium"
          />
          <button 
            type="submit"
            disabled={!userInput.trim() || isTyping}
            className="absolute right-2 bg-amber-500 text-black w-12 h-12 rounded-xl flex items-center justify-center hover:bg-amber-400 disabled:opacity-50 transition-all"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen pb-24 md:pb-8 flex">
      {/* Desktop Sidebar Navigation */}
      <nav className="hidden lg:flex flex-col w-72 h-screen fixed left-0 top-0 bg-slate-900 border-r border-slate-800 p-8 space-y-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
            <i className="fas fa-crown text-black text-xl"></i>
          </div>
          <span className="font-bold text-xl tracking-tight">MYANMAR PYI</span>
        </div>

        <ul className="flex-1 space-y-4">
          {[
            { id: NavigationTab.DASHBOARD, label: 'Market Hub', icon: 'fa-chart-pie' },
            { id: NavigationTab.SIGNALS, label: 'Trading Signals', icon: 'fa-bolt' },
            { id: NavigationTab.EDUCATION, label: 'Knowledge Base', icon: 'fa-book-open' },
            { id: NavigationTab.AI_ANALYST, label: 'AI Analyst', icon: 'fa-robot' }
          ].map(item => (
            <li key={item.id}>
              <button 
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-semibold ${
                  activeTab === item.id ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <i className={`fas ${item.icon} text-lg w-6`}></i>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700">
          <h4 className="font-bold mb-2">Pro Member</h4>
          <p className="text-xs text-slate-400 mb-4">Unlimited access to all indicators and signals.</p>
          <button className="w-full bg-slate-700 py-2 rounded-xl text-sm font-bold hover:bg-slate-600 transition-colors">Upgrade Now</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-72 p-4 md:p-12 max-w-7xl mx-auto w-full">
        {/* Mobile Header */}
        <header className="lg:hidden flex justify-between items-center mb-8 px-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <i className="fas fa-crown text-black text-sm"></i>
            </div>
            <span className="font-black text-lg">MPT PRO</span>
          </div>
          <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
            <i className="fas fa-user text-slate-400"></i>
          </div>
        </header>

        {/* Dynamic Page Content */}
        {activeTab === NavigationTab.DASHBOARD && renderDashboard()}
        {activeTab === NavigationTab.SIGNALS && renderSignals()}
        {activeTab === NavigationTab.EDUCATION && renderEducation()}
        {activeTab === NavigationTab.AI_ANALYST && renderAIAnalyst()}
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-t border-slate-800 flex justify-around items-center h-20 px-6 z-50">
        {[
          { id: NavigationTab.DASHBOARD, icon: 'fa-home' },
          { id: NavigationTab.SIGNALS, icon: 'fa-bolt' },
          { id: NavigationTab.AI_ANALYST, icon: 'fa-robot' },
          { id: NavigationTab.EDUCATION, icon: 'fa-graduation-cap' }
        ].map(item => (
          <button 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 ${
              activeTab === item.id ? 'text-amber-500' : 'text-slate-500'
            }`}
          >
            <i className={`fas ${item.icon} text-xl`}></i>
            <span className="text-[10px] uppercase font-bold tracking-widest">{item.id.replace('_', ' ')}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default App;
