import React, { useState, useRef, useEffect } from 'react';
import AnimatedBg from './components/AnimatedBg';
import {
  User, Briefcase, HeartPulse, Scale, FlaskConical, GraduationCap,
  Settings, Fingerprint, LayoutDashboard, Bell, Shield
} from 'lucide-react';

const domains = [
  { id: 'personal', titleAr: 'شخصي', titleEn: 'PERSONAL', icon: User, status: 'Pattern Analysis: 98.7%' },
  { id: 'business', titleAr: 'أعمال', titleEn: 'BUSINESS', icon: Briefcase, status: 'Encryption Secure: 8192-bit' },
  { id: 'medical', titleAr: 'طبي', titleEn: 'MEDICAL', icon: HeartPulse, status: 'Vault Synced | E2EE' },
  { id: 'legal', titleAr: 'قانوني', titleEn: 'LEGAL', icon: Scale, status: 'Brute-force Attack Blocked' },
  { id: 'research', titleAr: 'بحثي', titleEn: 'RESEARCH', icon: FlaskConical, status: 'External IP Detected' },
  { id: 'edu', titleAr: 'التعليمي', titleEn: 'ACADEMIC', icon: GraduationCap, status: 'Periodic Update Active' },
];

export default function App() {
  const [active, setActive] = useState(() => {
    try { return localStorage.getItem('activeDomain') || 'personal'; } catch { return 'personal'; }
  });
  const btnRefs = useRef([]);

  useEffect(() => {
    try { localStorage.setItem('activeDomain', active); } catch {}
  }, [active]);

  const onKeyDown = (e, index) => {
    const last = domains.length - 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault(); const next = index === last ? 0 : index + 1;
      btnRefs.current[next]?.focus(); setActive(domains[next].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault(); const prev = index === 0 ? last : index - 1;
      btnRefs.current[prev]?.focus(); setActive(domains[prev].id);
    } else if (e.key === 'Home') {
      e.preventDefault(); btnRefs.current[0]?.focus(); setActive(domains[0].id);
    } else if (e.key === 'End') {
      e.preventDefault(); btnRefs.current[last]?.focus(); setActive(domains[last].id);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); setActive(domains[index].id);
    }
  };

  return (
    <div className="relative min-h-screen bg-deep-navy text-white flex flex-col font-sans overflow-hidden antialiased selection:bg-cyber-blue/30">
      <AnimatedBg variant={1} />
      
      {/* Header */}
      <header className="flex border-b border-zinc-800/50 relative z-20 bg-black/40 backdrop-blur-md">
        <button type="button" className="px-10 py-5 bg-white text-black font-black border-r border-zinc-800 flex items-center gap-3 transition-transform hover:bg-zinc-100 active:scale-95">
             <Shield size={18} />
             <span className="text-xs tracking-tighter">لوحة التحكم</span>
        </button>
        <button type="button" className="px-8 py-4 text-zinc-500 hover:text-white transition-colors text-sm font-medium">الخزنة</button>
        <div className="ml-auto flex items-center px-8 text-zinc-600 gap-4">
            <div className="flex flex-col items-end mr-4">
                <span className="text-[10px] text-cyber-blue animate-pulse">SYSTEM ONLINE</span>
                <span className="text-[8px] text-zinc-500 font-mono">ID: SEC-88B2</span>
            </div>
            <Bell size={20} className="hover:text-cyber-blue cursor-pointer transition-all hover:scale-110"/>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center py-12 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-blue-600/10 blur-[150px] rounded-full animate-pulse pointer-events-none"></div>

        <div className="relative group cursor-crosshair">
          <div className="absolute -inset-1 bg-gradient-to-tr from-cyber-blue to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
          <div className="relative bg-black/60 backdrop-blur-3xl border border-white/5 p-10 rounded-2xl shadow-2xl w-[360px] text-center transform transition-transform group-hover:scale-[1.01]">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl border border-cyber-blue/30 flex items-center justify-center shadow-[inset_0_0_15px_rgba(0,163,255,0.1)] group-hover:border-cyber-blue transition-colors duration-500">
              <span className="text-4xl filter drop-shadow-[0_0_8px_rgba(0,163,255,0.6)]">🛡️</span>
            </div>
            <h2 className="text-white text-2xl font-black tracking-[0.2em] mb-2 font-english italic">GUARDIAN</h2>
            <div className="h-0.5 w-16 mx-auto bg-cyber-blue mb-4 opacity-50"></div>
            <p className="text-cyber-blue/70 text-[10px] font-mono uppercase tracking-[0.3em]">Status: Active</p>
          </div>
        </div>
      </main>

      {/* Selection Grid */}
      <div className="grid grid-cols-3 border-t border-zinc-800/80 relative z-10" role="tablist">
        {domains.map((item, idx) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              ref={(el) => (btnRefs.current[idx] = el)}
              onClick={() => setActive(item.id)}
              onKeyDown={(e) => onKeyDown(e, idx)}
              className={`group relative flex flex-col items-center justify-center p-10 border-r border-zinc-800/40 transition-all duration-500 
                ${isActive ? 'bg-white text-black' : 'bg-transparent text-white hover:bg-white/[0.02]'}`}
            >
              <div className={`p-5 rounded-xl border-2 mb-4 transition-all duration-500 transform
                ${isActive ? 'bg-black text-white border-black' : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 group-hover:border-cyber-blue/50 group-hover:text-white'}`}>
                <Icon size={32} strokeWidth={isActive ? 2 : 1.5} />
              </div>
              <span className="text-xl font-bold mb-1 font-arabic tracking-tight">{item.titleAr}</span>
              <span className={`text-[9px] tracking-[0.25em] font-black uppercase ${isActive ? 'text-black/50' : 'text-zinc-600'}`}>
                {item.titleEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Content */}
      <div className="p-8 border-t border-zinc-800 relative z-10 bg-black/20">
        {domains.map((d) => (
          <div
            key={d.id}
            id={`panel-${d.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${d.id}`}
            hidden={active !== d.id}
            className="p-6 bg-deep-navy/50 rounded-xl border border-zinc-800/50 animate-fadeIn"
          >
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-white">
                <span className="text-cyber-blue font-black tracking-widest">//</span>
                {d.titleAr} <span className="text-zinc-700 font-extralight">|</span> {d.titleEn}
            </h3>
            <p className="text-sm text-zinc-400 font-mono bg-black/40 p-4 rounded-lg border border-zinc-800/50 shadow-inner">
              {d.status}
            </p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="p-10 flex justify-center items-center gap-24 bg-black border-t border-zinc-900 relative z-10">
        <Settings className="text-zinc-700 hover:text-cyber-blue hover:rotate-90 cursor-pointer transition-all duration-700" size={28} />
        <div className="relative group cursor-pointer">
          <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full group-hover:bg-blue-600/40 transition-all duration-700 animate-pulse"></div>
          <div className="relative p-5 bg-zinc-900/90 rounded-full border border-zinc-800 group-hover:border-cyber-blue transition-all duration-500 shadow-2xl overflow-hidden group-active:scale-90">
            <Fingerprint size={52} strokeWidth={1} className="text-blue-500 group-hover:text-cyber-blue" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-blue/10 to-transparent -translate-y-full group-hover:animate-scan pointer-events-none"></div>
          </div>
          <div className="absolute -inset-3 border border-dashed border-zinc-800/40 rounded-full animate-spin-slow group-hover:border-cyber-blue/30"></div>
        </div>
        <LayoutDashboard className="text-zinc-700 hover:text-cyber-blue hover:-translate-y-1.5 cursor-pointer transition-all duration-300" size={28} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-[1px] bg-gradient-to-r from-transparent via-cyber-blue/50 to-transparent opacity-50 shadow-[0_0_10px_#00a3ff]"></div>
      </footer>
    </div>
  );
}
