import React from 'react';
import { Sun, Moon, Cpu, Settings, Layers } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode, settings, onOpenSettings }) {
  
  const getProviderLabel = () => {
    if (!settings.apiKey) return { label: 'Simulated Engine', color: 'bg-emerald-500/10 dark:bg-emerald-950/45 text-emerald-800 dark:text-emerald-200 border-emerald-500/20 dark:border-emerald-800/30' };
    if (settings.provider === 'openai') return { label: `OpenAI: ${settings.model || 'gpt-4o-mini'}`, color: 'bg-brand-500/10 dark:bg-brand-950/45 text-brand-800 dark:text-brand-200 border-brand-500/20 dark:border-brand-800/30' };
    if (settings.provider === 'gemini') return { label: `Gemini: ${settings.model || '1.5-flash'}`, color: 'bg-brand-500/10 dark:bg-brand-950/45 text-brand-800 dark:text-brand-200 border-brand-500/20 dark:border-brand-800/30' };
    return { label: 'Simulated Engine', color: 'bg-emerald-500/10 dark:bg-emerald-950/45 text-emerald-800 dark:text-emerald-200 border-emerald-500/20 dark:border-emerald-800/30' };
  };

  const status = getProviderLabel();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 dark:border-slate-850/80 bg-white dark:bg-slate-900 transition-colors duration-200 no-print shadow-sm shadow-slate-100/30 dark:shadow-brand-500/5">
      <div className="flex h-16 items-center justify-between px-6">
        
        {/* Left Side: Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 shadow-md shadow-brand-500/10 text-white font-extrabold select-none">
            <Layers className="h-4.5 w-4.5" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
              1Point RentAI
            </h1>
            <p className="text-[9px] font-black tracking-widest text-brand-600 dark:text-brand-400 uppercase">
              AI-Powered Device Fleet Leasing & Logistics
            </p>
          </div>
        </div>

        {/* Right Side: Theme Toggle & Settings Status */}
        <div className="flex items-center gap-4">
          
          {/* Active AI Status */}
          <button
            onClick={onOpenSettings}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-black transition-all duration-200 hover:scale-105 cursor-pointer ${status.color}`}
          >
            <Cpu className="h-3.5 w-3.5" />
            {status.label}
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-all duration-200 hover:scale-105 cursor-pointer"
            aria-label="Toggle theme"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-500 animate-pulse-glow" />
            ) : (
              <Moon className="h-4 w-4 text-brand-600" />
            )}
          </button>

          {/* Settings Config Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-all duration-200 hover:scale-105 cursor-pointer"
            aria-label="Configure AI settings"
          >
            <Settings className="h-4 w-4" />
          </button>

        </div>
      </div>
    </header>
  );
}
