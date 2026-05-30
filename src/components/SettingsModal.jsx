import React, { useState, useEffect } from 'react';
import { X, Eye, EyeOff, Save, Key, HelpCircle, ShieldAlert } from 'lucide-react';

export default function SettingsModal({ isOpen, onClose, settings, onSaveSettings, addToast }) {
  const [provider, setProvider] = useState(settings.provider || 'simulator');
  const [apiKey, setApiKey] = useState(settings.apiKey || '');
  const [model, setModel] = useState(settings.model || '');
  const [showKey, setShowKey] = useState(false);

  // Set default models when provider changes
  useEffect(() => {
    if (provider === 'openai') {
      setModel('gpt-4o-mini');
    } else if (provider === 'gemini') {
      setModel('gemini-1.5-flash');
    } else {
      setModel('simulator-engine');
    }
  }, [provider]);

  // Handle outside click or escape key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (provider !== 'simulator' && !apiKey.trim()) {
      addToast('Please enter a valid API Key for the selected provider.', 'warning');
      return;
    }
    onSaveSettings({
      provider,
      apiKey: provider === 'simulator' ? '' : apiKey.trim(),
      model
    });
    addToast('Configuration settings updated successfully!', 'success');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark overlay backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 overflow-hidden transform transition-all duration-300 scale-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400">
              <Key className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">AI Engine Settings</h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Configure LLM providers or use local simulation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-1 flex-1">
          
          {/* Provider Selection */}
          <div>
            <label className="form-label-premium">AI Provider</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'simulator', name: 'Offline Sim', desc: 'No keys needed' },
                { id: 'openai', name: 'OpenAI', desc: 'GPT models' },
                { id: 'gemini', name: 'Google Gemini', desc: '1.5 models' }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProvider(p.id)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                    provider === p.id 
                      ? 'border-brand-500 bg-brand-500/5 text-brand-700 dark:text-brand-300 font-black' 
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 font-semibold'
                  }`}
                >
                  <span className="text-xs">{p.name}</span>
                  <span className="text-[9px] text-slate-500 dark:text-slate-400 mt-0.5 font-bold">{p.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Configuration for Simulated Local Engine */}
          {provider === 'simulator' && (
            <div className="p-3.5 rounded-xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 font-bold leading-relaxed">
              <div className="font-extrabold flex items-center gap-1.5 mb-1 text-emerald-700 dark:text-emerald-400">
                <span>✓ Active Simulator Mode</span>
              </div>
              The Smart Offline Simulator is active. It parses rental requirements and creates contextually accurate pricing metrics, terms, and specs locally. Perfect for zero-setup demo testing.
            </div>
          )}

          {/* Configuration for Actual API Providers */}
          {provider !== 'simulator' && (
            <>
              {/* API Key */}
              <div>
                <label className="form-label-premium flex items-center justify-between">
                  <span>API Key</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-0.5">
                    <ShieldAlert className="h-3 w-3 text-amber-500" /> Stored locally in browser
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    placeholder={provider === 'openai' ? 'sk-...' : 'AIzaSy...'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="form-input-premium pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Model Choice */}
              <div>
                <label className="form-label-premium flex items-center gap-1">
                  <span>Model Selection</span>
                  <HelpCircle className="h-3 w-3 text-slate-500 dark:text-slate-500" title="Select LLM model architecture" />
                </label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="form-input-premium"
                >
                  {provider === 'openai' ? (
                    <>
                      <option value="gpt-4o-mini">gpt-4o-mini (Recommended - Fast & Cost-Effective)</option>
                      <option value="gpt-4o">gpt-4o (High Intelligence)</option>
                    </>
                  ) : (
                    <>
                      <option value="gemini-1.5-flash">gemini-1.5-flash (Recommended - Instant Latency)</option>
                      <option value="gemini-1.5-pro">gemini-1.5-pro (High Analytical Ability)</option>
                    </>
                  )}
                </select>
              </div>
            </>
          )}

          {/* Footer Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs shadow-md shadow-brand-500/10 hover:shadow-brand-500/20 transition-all duration-150 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Configuration
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
