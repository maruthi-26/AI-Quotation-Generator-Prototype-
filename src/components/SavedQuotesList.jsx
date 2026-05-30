import React, { useState } from 'react';
import { Search, FileText, Trash2, ArrowUpRight, Clock, DollarSign, Briefcase } from 'lucide-react';

export default function SavedQuotesList({ savedQuotes, onLoadQuote, onDeleteQuote, setActiveView }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate high-level pipeline metrics
  const totalCount = savedQuotes.length;
  
  const totalValue = savedQuotes.reduce((acc, q) => {
    return acc + (Number(q.costEstimate?.finalCost) || 0);
  }, 0);

  const avgDays = totalCount > 0 
    ? Math.round(savedQuotes.reduce((acc, q) => acc + (Number(q.deviceDetails?.durationDays) || 0), 0) / totalCount)
    : 0;

  // Filter
  const filtered = savedQuotes.filter(q => {
    const searchString = `${q.quoteNumber} ${q.customerDetails?.name} ${q.customerDetails?.company} ${q.deviceDetails?.name}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto w-full transition-all duration-300 font-sans">
      
      {/* Analytics Dashboard Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up">
        
        {/* Metric 1: Total Pipeline Value */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 bg-white dark:bg-slate-900 shadow-sm shadow-slate-100/50 dark:shadow-brand-500/5 p-5 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
            <DollarSign className="h-5 w-5 animate-pulse-glow" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-extrabold tracking-wider text-slate-600 dark:text-slate-400">Pipeline Value</p>
            <p className="text-xl font-extrabold text-slate-950 dark:text-white mt-0.5">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Metric 2: Total Proposals */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 bg-white dark:bg-slate-900 shadow-sm shadow-slate-100/50 dark:shadow-brand-500/5 p-5 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Briefcase className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-extrabold tracking-wider text-slate-600 dark:text-slate-400">Total Quotes</p>
            <p className="text-xl font-extrabold text-slate-950 dark:text-white mt-0.5">
              {totalCount} active proposal{totalCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Metric 3: Average Rental Days */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 bg-white dark:bg-slate-900 shadow-sm shadow-slate-100/50 dark:shadow-brand-500/5 p-5 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-extrabold tracking-wider text-slate-600 dark:text-slate-400">Avg Lease Term</p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
              {avgDays} Day{avgDays !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

      </div>

      {/* Main Grid Card */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 bg-white dark:bg-slate-900 shadow-xl shadow-slate-100/50 dark:shadow-brand-500/5 p-6">
        
        {/* Search bar & info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-5 mb-5">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white">Corporate Quotation Archive</h2>
            <p className="text-xs text-slate-800 dark:text-slate-200 mt-0.5 font-bold">Browse, analyze, and manage generated proposals history.</p>
          </div>
          
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Search by quote, name, company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs border border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 text-slate-950 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 transition-all duration-200"
            />
          </div>
        </div>

        {/* Quotes list grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((q) => {
              const netValue = Number(q.costEstimate?.finalCost) || 0;
              return (
                <div
                  key={q.quoteNumber}
                  className="group relative flex flex-col justify-between p-5 rounded-2xl border border-slate-200 dark:border-slate-800/60 bg-slate-50/40 dark:bg-slate-950/40 hover:bg-slate-50/90 dark:hover:bg-slate-950/80 hover:border-brand-500 transition-all duration-250 cursor-pointer"
                  onClick={() => {
                    onLoadQuote(q);
                    setActiveView('preview');
                  }}
                >
                  
                  {/* Card Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-black text-slate-600 dark:text-slate-400 block mb-1">
                        {q.date}
                      </span>
                      <h3 className="text-sm font-black text-slate-950 dark:text-white flex items-center gap-1.5 group-hover:text-brand-700 dark:group-hover:text-brand-300 transition-colors">
                        <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                        {q.quoteNumber}
                      </h3>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteQuote(q.quoteNumber);
                      }}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 hover:text-red-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/20 opacity-0 group-hover:opacity-100 transition-all duration-200"
                      title="Delete quote"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="my-4 space-y-2 text-xs">
                    <div>
                      <p className="font-extrabold text-slate-950 dark:text-white">
                        {q.customerDetails?.name}
                      </p>
                      {q.customerDetails?.company && q.customerDetails?.company !== 'N/A' && (
                        <p className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5 font-bold">
                          💼 {q.customerDetails?.company}
                        </p>
                      )}
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-950 dark:text-slate-100 flex items-center justify-between font-bold shadow-sm">
                      <span className="font-black truncate max-w-[150px]">{q.deviceDetails?.name}</span>
                      <span className="font-black flex-shrink-0 text-slate-600 dark:text-slate-400 text-[10px]">
                        {q.deviceDetails?.quantity}x units / {q.deviceDetails?.durationDays}d
                      </span>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-800">
                    <div>
                      <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-600 dark:text-slate-400">Proposal Value</p>
                      <p className="text-base font-extrabold text-slate-950 dark:text-white">
                        ${netValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                      Open Quote <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6">
            <div className="h-12 w-12 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4">
              <FileText className="h-6 w-6 text-slate-500 dark:text-slate-400" />
            </div>
            <p className="text-sm font-black text-slate-900 dark:text-white">No quotation logs matched your search</p>
            <p className="text-xs text-slate-800 dark:text-slate-200 mt-1 max-w-sm font-semibold leading-relaxed">
              Adjust search keywords or click "Create New Quote" on the sidebar to build a new corporate proposal.
            </p>
            <button
              onClick={() => setActiveView('new')}
              className="mt-4 px-4 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-xl transition-all shadow-md cursor-pointer"
            >
              Create Quote
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
