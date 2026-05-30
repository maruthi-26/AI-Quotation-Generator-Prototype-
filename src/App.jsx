import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import QuoteForm from './components/QuoteForm';
import QuotePreview from './components/QuotePreview';
import SavedQuotesList from './components/SavedQuotesList';
import SettingsModal from './components/SettingsModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateAIQuotation } from './services/ai';
import { Sparkles, CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const INITIAL_FORM_STATE = {
  customerName: '',
  companyName: '',
  phoneNumber: '',
  eventName: '',
  eventDate: '',
  rentalDuration: '3',
  deviceName: 'Premium Business Laptop',
  quantity: '5',
  specialRequirements: ''
};

export const PALETTES = {
  purple: {
    brand50: '#f5f3ff',
    brand100: '#ede9fe',
    brand200: '#ddd6fe',
    brand300: '#c4b5fd',
    brand400: '#a78bfa',
    brand500: '#8b5cf6',
    brand600: '#7c3aed',
    brand700: '#6d28d9',
    brand800: '#5b21b6',
    brand900: '#4c1d95',
    name: 'Amethyst Purple',
    colorCode: '#7c3aed'
  },
  blue: {
    brand50: '#f0f9ff',
    brand100: '#e0f2fe',
    brand200: '#bae6fd',
    brand300: '#7dd3fc',
    brand400: '#38bdf8',
    brand500: '#0ea5e9',
    brand600: '#0284c7',
    brand700: '#0369a1',
    brand800: '#075985',
    brand900: '#0c4a6e',
    name: 'Sapphire Blue',
    colorCode: '#0284c7'
  },
  green: {
    brand50: '#ecfdf5',
    brand100: '#d1fae5',
    brand200: '#a7f3d0',
    brand300: '#6ee7b7',
    brand400: '#34d399',
    brand500: '#10b981',
    brand600: '#059669',
    brand700: '#047857',
    brand800: '#065f46',
    brand900: '#064e3b',
    name: 'Emerald Green',
    colorCode: '#059669'
  },
  yellow: {
    brand50: '#fefbeb',
    brand100: '#fef3c7',
    brand200: '#fde68a',
    brand300: '#fcd34d',
    brand400: '#fbbf24',
    brand500: '#f59e0b',
    brand600: '#d97706',
    brand700: '#b45309',
    brand800: '#92400e',
    brand900: '#78350f',
    name: 'Amber Gold',
    colorCode: '#eab308'
  },
  orange: {
    brand50: '#fff7ed',
    brand100: '#ffedd5',
    brand200: '#fed7aa',
    brand300: '#fdba74',
    brand400: '#fb923c',
    brand500: '#f97316',
    brand600: '#ea580c',
    brand700: '#c2410c',
    brand800: '#9a3412',
    brand900: '#7c2d12',
    name: 'Tangerine Orange',
    colorCode: '#ea580c'
  },
  red: {
    brand50: '#fff1f2',
    brand100: '#ffe4e6',
    brand200: '#fecdd3',
    brand300: '#fda4af',
    brand400: '#fb7185',
    brand500: '#f43f5e',
    brand600: '#e11d48',
    brand700: '#be185d',
    brand800: '#9f1239',
    brand900: '#881337',
    name: 'Crimson Red',
    colorCode: '#e11d48'
  }
};

export default function App() {
  // Persistence Hooks
  const [savedQuotes, setSavedQuotes] = useLocalStorage('rentai-saved-quotes', []);
  const [settings, setSettings] = useLocalStorage('rentai-ai-settings', {
    provider: 'simulator',
    apiKey: '',
    model: 'simulator-engine'
  });
  const [darkMode, setDarkMode] = useLocalStorage('rentai-dark-theme', false);
  const [themePalette, setThemePalette] = useLocalStorage('rentai-theme-palette', 'blue');

  // App Navigation & Local State
  const [activeView, setActiveView] = useState('new'); // 'new' | 'preview' | 'saved'
  const [inputs, setInputs] = useState(INITIAL_FORM_STATE);
  const [activeQuote, setActiveQuote] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  // Custom Toast Alert System
  const [toasts, setToasts] = useState([]);

  // Inject colors based on palette selection
  useEffect(() => {
    const root = document.documentElement;
    const active = PALETTES[themePalette] || PALETTES.purple;
    
    root.style.setProperty('--color-brand-50', active.brand50);
    root.style.setProperty('--color-brand-100', active.brand100);
    root.style.setProperty('--color-brand-200', active.brand200);
    root.style.setProperty('--color-brand-300', active.brand300);
    root.style.setProperty('--color-brand-400', active.brand400);
    root.style.setProperty('--color-brand-500', active.brand500);
    root.style.setProperty('--color-brand-600', active.brand600);
    root.style.setProperty('--color-brand-700', active.brand700);
    root.style.setProperty('--color-brand-800', active.brand800);
    root.style.setProperty('--color-brand-900', active.brand900);
  }, [themePalette]);

  // Apply dark mode theme standard html tags
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Toast adder utility
  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Input bindings
  const handleInputChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  // Clear / Reset quote form
  const handleNewQuoteInit = () => {
    setInputs({
      ...INITIAL_FORM_STATE,
      deviceName: '' // reset device for manual entering
    });
    setActiveQuote(null);
  };

  // AI Quotation execution pipeline
  const handleGenerateQuote = async () => {
    if (!inputs.customerName || !inputs.deviceName || !inputs.rentalDuration || !inputs.quantity) {
      addToast('Please enter all required specifications (*).', 'warning');
      return;
    }

    setIsGenerating(true);
    addToast('Generating professional corporate quote...', 'info');

    try {
      const generated = await generateAIQuotation(inputs, settings);
      
      setActiveQuote(generated);
      
      // Save quotation to archive history log
      setSavedQuotes((prev) => [generated, ...prev]);
      
      addToast('Rental quotation generated successfully!', 'success');
      setActiveView('preview');
    } catch (err) {
      console.error(err);
      addToast(err.message || 'Error occurred generating quote.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  // Load quote from history
  const handleLoadQuote = (quote) => {
    setActiveQuote(quote);
    
    // Fill the inputs with quote specifications to allow editing/modifying
    setInputs({
      customerName: quote.customerDetails?.name || '',
      companyName: quote.customerDetails?.company || '',
      phoneNumber: quote.customerDetails?.phone || '',
      eventName: quote.customerDetails?.eventName || '',
      eventDate: quote.customerDetails?.eventDate ? new Date(quote.customerDetails.eventDate).toISOString().slice(0, 10) : '',
      rentalDuration: String(quote.deviceDetails?.durationDays || 3),
      deviceName: quote.deviceDetails?.name || '',
      quantity: String(quote.deviceDetails?.quantity || 1),
      specialRequirements: quote.specialRequirements || ''
    });
  };

  // Delete quote record
  const handleDeleteQuote = (quoteNo) => {
    setSavedQuotes((prev) => prev.filter((q) => q.quoteNumber !== quoteNo));
    addToast(`Quotation ${quoteNo} deleted.`, 'info');
    
    // If active quote is the one deleted, clear it out
    if (activeQuote && activeQuote.quoteNumber === quoteNo) {
      setActiveQuote(null);
      setActiveView('new');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-300">
      
      {/* Navigation Header */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        themePalette={themePalette}
        setThemePalette={setThemePalette}
      />

      {/* Main Core Viewport */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Navigation Sidebar */}
        <Sidebar
          savedQuotes={savedQuotes}
          activeView={activeView}
          setActiveView={setActiveView}
          onLoadQuote={handleLoadQuote}
          onDeleteQuote={handleDeleteQuote}
          selectedQuoteId={activeQuote?.quoteNumber || null}
          onNewQuoteInit={handleNewQuoteInit}
        />

        {/* Viewport Frame */}
        <main className="flex-1 overflow-y-auto px-6 py-8 relative">
          
          {/* Header Description Title */}
          <div className="max-w-4xl mx-auto w-full mb-8 text-center sm:text-left no-print">
            {activeView === 'new' && (
              <>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                  AI Rental Quotation Generator
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 font-bold leading-relaxed max-w-2xl">
                  Customer enters device list, quantity, and rental duration; AI generates a professional quotation message. Saves owner time while responding to rental enquiries.
                </p>
              </>
            )}
            
            {activeView === 'preview' && (
              <>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Quotation Proposal Document
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 font-bold">
                  Review invoice particulars, print hardcopies, download PDF layout, or export WhatsApp message templates.
                </p>
              </>
            )}

            {activeView === 'saved' && (
              <>
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Business Intelligence Archive
                </h2>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1.5 font-bold">
                  High-level insights, average metrics, and quotation list registries.
                </p>
              </>
            )}
          </div>

          {/* Dynamic Content Routers */}
          {activeView === 'new' && (
            <QuoteForm
              inputs={inputs}
              onChange={handleInputChange}
              onSubmit={handleGenerateQuote}
              isGenerating={isGenerating}
            />
          )}

          {activeView === 'preview' && (
            <QuotePreview
              quote={activeQuote}
              onBackToForm={() => setActiveView('new')}
              addToast={addToast}
            />
          )}

          {activeView === 'saved' && (
            <SavedQuotesList
              savedQuotes={savedQuotes}
              onLoadQuote={handleLoadQuote}
              onDeleteQuote={handleDeleteQuote}
              setActiveView={setActiveView}
            />
          )}

        </main>
      </div>

      {/* Global Setting Modal overlay */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={setSettings}
        addToast={addToast}
      />

      {/* Glassmorphic Loading Shimmer overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-55 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md animate-shimmer">
          <div className="glass-card-dark rounded-2xl border border-slate-750/50 p-8 flex flex-col items-center gap-4 text-center max-w-sm">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-500 text-2xl font-bold shadow-lg animate-bounce select-none">
              ⚡
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-brand-500 animate-ping"></span>
            </div>
            
            <div className="space-y-1">
              <h3 className="font-extrabold text-sm text-white flex items-center gap-1.5 justify-center">
                Generating Quotation
              </h3>
              <p className="text-[10px] text-slate-300 leading-normal font-bold">
                AI executive is modeling specifications, compiling pricing matrices, and drafts proposal agreements...
              </p>
            </div>

            {/* Spinner Progress bar */}
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden border border-slate-700/30">
              <div className="h-full bg-brand-600" style={{ width: '80%' }}></div>
            </div>
          </div>
        </div>
      )}

      {/* Glassmorphic Float Toast Notifications stack */}
      <div className="fixed bottom-6 right-6 z-60 space-y-2.5 max-w-xs w-full pointer-events-none no-print">
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isWarning = toast.type === 'warning';
          const isInfo = toast.type === 'info';
          return (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-start gap-3 p-4 rounded-xl border bg-blue-600 dark:bg-blue-700 border-blue-500 dark:border-blue-600 text-white shadow-2xl backdrop-blur-md transition-all duration-300 animate-shimmer animate-slide-up"
            >
              <div className="flex-shrink-0 mt-0.5">
                {isSuccess && <CheckCircle2 className="h-5 w-5 text-white" />}
                {isWarning && <AlertCircle className="h-5 w-5 text-blue-100" />}
                {isInfo && <Info className="h-5 w-5 text-white animate-pulse-glow" />}
                {!isSuccess && !isWarning && !isInfo && <AlertCircle className="h-5 w-5 text-white" />}
              </div>

              <div className="flex-1 text-[11px] font-extrabold text-white leading-normal">
                {toast.message}
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 text-blue-200 hover:text-white dark:text-blue-200 dark:hover:text-white cursor-pointer transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
