import React, { useState } from 'react';
import { PlusCircle, FileText, Trash2, Search, ArrowRight } from 'lucide-react';

export default function Sidebar({ 
  savedQuotes, 
  activeView, 
  setActiveView, 
  onLoadQuote, 
  onDeleteQuote, 
  selectedQuoteId,
  onNewQuoteInit
}) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter saved quotes by customer name or device name or quote number
  const filteredQuotes = savedQuotes.filter(q => {
    const matchString = `${q.quoteNumber} ${q.customerDetails?.name} ${q.customerDetails?.company} ${q.deviceDetails?.name}`.toLowerCase();
    return matchString.includes(searchTerm.toLowerCase());
  });

  return (
    <aside className="w-80 flex-shrink-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md flex flex-col h-[calc(100vh-4rem)] no-print">
      
      {/* Action Button: New Quote */}
      <div className="p-4 flex-shrink-0">
        <button
          onClick={() => {
            onNewQuoteInit();
            setActiveView('new');
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-lg shadow-brand-500/10 hover:shadow-brand-500/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          Create New Quote
        </button>
      </div>

      {/* Search Filter for Saved Quotes */}
      <div className="px-4 pb-2 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500 dark:text-slate-400" />
          <input
            type="text"
            placeholder="Search saved quotes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl text-xs border border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-200"
          />
        </div>
      </div>

      {/* Divider */}
      <div className="px-4 py-2 flex items-center justify-between text-[11px] font-bold tracking-wider text-slate-600 dark:text-slate-400 uppercase flex-shrink-0">
        <span>Saved Quotations ({filteredQuotes.length})</span>
      </div>

      {/* Saved Quotes List */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1.5">
        {filteredQuotes.length > 0 ? (
          filteredQuotes.map((q) => {
            const isSelected = selectedQuoteId === q.quoteNumber;
            return (
              <div
                key={q.quoteNumber}
                className={`group relative flex items-center justify-between p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected 
                      ? 'border-brand-500 bg-brand-500/5 dark:bg-brand-500/10' 
                      : 'border-slate-200 dark:border-slate-800/40 bg-white/20 dark:bg-slate-900/10 hover:border-slate-300 dark:hover:border-slate-800 hover:bg-white/50 dark:hover:bg-slate-900/30'
                  }`}
                onClick={() => {
                  onLoadQuote(q);
                  setActiveView('preview');
                }}
              >
                <div className="flex-1 min-w-0 pr-6">
                  <div className="flex items-center gap-1.5 mb-1">
                    <FileText className={`h-3.5 w-3.5 flex-shrink-0 ${isSelected ? 'text-brand-700 dark:text-brand-300 font-bold animate-pulse-glow' : 'text-slate-500 dark:text-slate-400'}`} />
                    <span className={`font-bold text-xs truncate ${isSelected ? 'text-brand-800 dark:text-brand-200' : 'text-slate-700 dark:text-slate-300'}`}>
                      {q.quoteNumber}
                    </span>
                  </div>
                  
                  <div className="font-extrabold text-xs text-slate-950 dark:text-white truncate">
                    {q.customerDetails?.name}
                  </div>
                  
                  <div className="flex items-center justify-between mt-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-bold">
                    <span className="truncate max-w-[120px]">{q.deviceDetails?.name}</span>
                    <span className="flex-shrink-0">{q.date}</span>
                  </div>
                </div>

                {/* Trash Icon for Deletion */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteQuote(q.quoteNumber);
                  }}
                  className="absolute right-2 top-2 p-1.5 rounded-lg text-slate-500 hover:text-red-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/30 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200"
                  title="Delete quote"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center px-4">
            <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-3">
              <FileText className="h-5 w-5 text-slate-500 dark:text-slate-400" />
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 font-bold">No quotations found</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 font-semibold">Create one to get started</p>
          </div>
        )}
      </div>

      {/* Footer / Branding */}
      <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/20 text-center flex-shrink-0">
        <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-wide">
          DEVELOPED BY ANTIGRAVITY AI
        </p>
      </div>

    </aside>
  );
}
