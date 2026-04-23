import React, { useState } from 'react';
import { Sun, Zap, Share2, Wallet, Activity, Map, BarChart, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const [energy, setEnergy] = useState(12.4);
  const [earnings, setEarnings] = useState(42.50);

  return (
    <div className="min-h-screen bg-[#050805] text-slate-400 p-8 font-sans overflow-hidden">
      <header className="flex justify-between items-center mb-16 max-w-7xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-600/30">
            <Zap className="text-white" size={28} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Green<span className="text-emerald-500">Grid</span></h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">P2P Energy Marketplace</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest">
            <Leaf size={14} className="text-emerald-400" /> Grid Status: Stable
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        <div className="lg:col-span-3 space-y-8">
          <div className="glass-card p-10 border-emerald-500/10 min-h-[500px] flex flex-col items-center justify-center gap-12 bg-gradient-to-br from-emerald-500/5 to-transparent">
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-80 h-80 border border-emerald-500/20 rounded-full flex items-center justify-center"
              >
                <div className="w-64 h-64 border-2 border-emerald-500/40 rounded-full border-dashed"></div>
              </motion.div>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Sun className="text-emerald-500 mb-2" size={48} />
                <span className="text-4xl font-black text-white">{energy} kWh</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Surplus Energy</span>
              </div>
            </div>
            
            <div className="flex gap-12">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">${earnings}</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Daily Revenue</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">98.2%</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Efficiency</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Active Sellers', value: '1,204', icon: <Share2 /> },
              { label: 'Grid Load', value: '42.1 MW', icon: <Activity /> },
              { label: 'Carbon Saved', value: '2.4 Tons', icon: <BarChart /> },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 bg-white/1 border-white/5 flex items-center justify-between group hover:bg-emerald-500/5 transition">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{item.label}</span>
                  <span className="text-xl font-bold text-white">{item.value}</span>
                </div>
                <div className="text-emerald-500 group-hover:scale-110 transition">{item.icon}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-8 bg-emerald-500/5 border-emerald-500/20">
            <h3 className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-6">Market Activity</h3>
            <div className="space-y-4">
              {[
                { peer: 'Node_882', action: 'Sold 4.2kWh', time: '2m ago' },
                { peer: 'Node_121', action: 'Bought 1.8kWh', time: '5m ago' },
                { peer: 'Node_440', action: 'Sold 0.5kWh', time: '8m ago' },
              ].map((log, i) => (
                <div key={i} className="p-4 bg-white/2 border border-white/5 rounded-2xl flex justify-between items-center group cursor-pointer hover:border-emerald-500/30 transition">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">{log.peer}</span>
                    <span className="text-[10px] text-emerald-500/70">{log.action}</span>
                  </div>
                  <span className="text-[8px] font-bold text-slate-600 uppercase">{log.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 flex-1 bg-white/1 border-white/5">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Smart Wallet</h3>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-500 text-white rounded-3xl flex items-center justify-between shadow-lg shadow-emerald-600/20">
                <Wallet size={20} />
                <span className="text-lg font-black tracking-tight">$412.05</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed italic text-center">
                Auto-settlement is active. Earnings are transferred to your wallet every 24 hours.
              </p>
            </div>
          </div>

          <div className="p-4 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 flex items-start gap-3">
            <Map size={16} className="text-emerald-400 mt-1 shrink-0" />
            <p className="text-[10px] text-emerald-200/50 leading-relaxed italic">
              AI Suggestion: Battery storage is at 85%. Consider selling to the grid during the upcoming peak demand at 6:00 PM.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 text-center text-[8px] font-bold text-slate-800 uppercase tracking-[0.4em]">
        GreenGrid Network • Renewable Energy Standard • 2026
      </footer>
    </div>
  );
}

export default App;
