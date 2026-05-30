import React from 'react';
import { Sparkles, Laptop, Projector, Volume2, Camera, Mic, Tv } from 'lucide-react';

const PRESETS = [
  { id: 'laptop', label: 'Laptop', icon: Laptop, name: 'Premium Business Laptop' },
  { id: 'projector', label: 'Projector', icon: Projector, name: '4K Conference Projector' },
  { id: 'speaker', label: 'PA Speaker', icon: Volume2, name: 'Professional PA Audio System' },
  { id: 'camera', label: 'DSLR Camera', icon: Camera, name: 'Sony Full-Frame Digital Camera' },
  { id: 'microphone', label: 'Microphone', icon: Mic, name: 'Dual Channel Wireless Mic Kit' },
  { id: 'led_display', label: 'LED Screen', icon: Tv, name: 'P2.5 Corporate LED Video Wall' }
];

export default function QuoteForm({ inputs, onChange, onSubmit, isGenerating }) {
  
  const handlePresetClick = (name) => {
    onChange('deviceName', name);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6">
      
      {/* Onboarding Welcome Section (Easier Understanding) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 p-5 md:p-6 shadow-xl animate-slide-up bg-white dark:bg-slate-900 shadow-slate-200/50 dark:shadow-brand-500/5">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-5">
          
          {/* Big Glowing Welcome Icon */}
          <div className="h-14 w-14 rounded-2xl bg-brand-600 shadow-lg shadow-brand-500/10 flex items-center justify-center text-white text-3xl font-extrabold select-none shrink-0 animate-pulse-glow">
            ⚡
          </div>

          {/* Onboarding Description */}
          <div className="flex-1 space-y-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-800 dark:text-brand-200 font-extrabold text-[9px] uppercase tracking-wider select-none border border-brand-500/20">
                  🚀 Quick Start Guide
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-fuchsia-500/10 text-fuchsia-800 dark:text-fuchsia-300 font-extrabold text-[9px] uppercase tracking-wider select-none border border-fuchsia-500/20">
                  ✓ Simulator Active (Zero Setup Needed)
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Welcome to 1Point RentAI Quotation Generator!
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-bold mt-1">
                Customer enters device list, quantity, and rental duration; AI generates a professional quotation message. Saves owner time while responding to rental enquiries.
              </p>
            </div>
            
            {/* Stepper roadmap */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              
              {/* Step 1 */}
              <div className="flex items-start gap-2 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80">
                <div className="h-5 w-5 rounded-full bg-brand-500 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 shadow-sm shadow-brand-500/20">
                  1
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase tracking-wide">Select Preset</h4>
                  <p className="text-[9px] text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed font-bold">
                    Click a device preset badge below to prepopulate description specs instantly.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-2 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80">
                <div className="h-5 w-5 rounded-full bg-brand-500 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 shadow-sm shadow-brand-500/20">
                  2
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase tracking-wide">Logistics Info</h4>
                  <p className="text-[9px] text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed font-bold">
                    Set quantities, rental days, customer details, and event logistics parameters.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-2 bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80">
                <div className="h-5 w-5 rounded-full bg-brand-500 text-white font-extrabold text-[10px] flex items-center justify-center shrink-0 shadow-sm shadow-brand-500/20">
                  3
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-900 dark:text-white uppercase tracking-wide">AI Generation</h4>
                  <p className="text-[9px] text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed font-bold">
                    Click generate! Preview, print, copy a WhatsApp message, or export a PDF.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Main Intake Form Frame */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/85 p-6 md:p-8 shadow-xl transition-all duration-300 bg-white dark:bg-slate-900 shadow-slate-200/50 dark:shadow-brand-500/5">
        
        {/* Form Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-950 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand-600 dark:text-brand-400 animate-pulse-glow" />
              Rental Specifications Panel
            </h2>
            <p className="text-xs text-slate-700 dark:text-slate-200 mt-0.5 font-bold">
              Specify the hardware requirements to build a personalized business rental quotation.
            </p>
          </div>
        </div>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          
          {/* Device Quick Presets */}
          <div>
            <label className="form-label-premium">Popular Device Presets</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
              {PRESETS.map((preset) => {
                const Icon = preset.icon;
                const isSelected = inputs.deviceName.toLowerCase().includes(preset.id) || 
                                   inputs.deviceName === preset.name;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetClick(preset.name)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-brand-500 bg-brand-500/10 text-brand-800 dark:text-brand-300 font-black shadow-glow-violet scale-102 bg-white dark:bg-slate-950'
                        : 'border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white/10 dark:hover:bg-white/5 font-bold'
                    }`}
                  >
                    <Icon className={`h-5 w-5 mb-1.5 ${isSelected ? 'text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400'}`} />
                    <span className="text-[11px] truncate w-full">{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 1: Customer Details */}
          <div className="border-t border-slate-200 dark:border-slate-800/80 pt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Customer Profile
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Customer Name */}
              <div>
                <label htmlFor="customerName" className="form-label-premium">Customer Name *</label>
                <input
                  id="customerName"
                  type="text"
                  value={inputs.customerName}
                  onChange={(e) => onChange('customerName', e.target.value)}
                  placeholder="John Doe"
                  className="form-input-premium"
                  required
                />
              </div>

              {/* Company Name */}
              <div>
                <label htmlFor="companyName" className="form-label-premium">Company Name</label>
                <input
                  id="companyName"
                  type="text"
                  value={inputs.companyName}
                  onChange={(e) => onChange('companyName', e.target.value)}
                  placeholder="Acme Corporation"
                  className="form-input-premium"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label htmlFor="phoneNumber" className="form-label-premium">Phone Number</label>
                <input
                  id="phoneNumber"
                  type="tel"
                  value={inputs.phoneNumber}
                  onChange={(e) => onChange('phoneNumber', e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="form-input-premium"
                />
              </div>

            </div>
          </div>

          {/* Section 2: Event Details & Rental Parameters */}
          <div className="border-t border-slate-200 dark:border-slate-800/80 pt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              Event Logistics & Hardware
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Event Name */}
              <div>
                <label htmlFor="eventName" className="form-label-premium">Event Name</label>
                <input
                  id="eventName"
                  type="text"
                  value={inputs.eventName}
                  onChange={(e) => onChange('eventName', e.target.value)}
                  placeholder="Annual Tech Summit"
                  className="form-input-premium"
                />
              </div>

              {/* Event Date */}
              <div>
                <label htmlFor="eventDate" className="form-label-premium">Event Date</label>
                <input
                  id="eventDate"
                  type="date"
                  value={inputs.eventDate}
                  onChange={(e) => onChange('eventDate', e.target.value)}
                  className="form-input-premium"
                />
              </div>

              {/* Rental Duration (Days) */}
              <div>
                <label htmlFor="rentalDuration" className="form-label-premium">Rental Duration (Days) *</label>
                <input
                  id="rentalDuration"
                  type="number"
                  min="1"
                  max="365"
                  value={inputs.rentalDuration}
                  onChange={(e) => onChange('rentalDuration', e.target.value)}
                  className="form-input-premium"
                  required
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
              
              {/* Device Name */}
              <div className="md:col-span-3">
                <label htmlFor="deviceName" className="form-label-premium">Device Description *</label>
                <input
                  id="deviceName"
                  type="text"
                  value={inputs.deviceName}
                  onChange={(e) => onChange('deviceName', e.target.value)}
                  placeholder="Enter custom device or select preset"
                  className="form-input-premium"
                  required
                />
              </div>

              {/* Quantity */}
              <div>
                <label htmlFor="quantity" className="form-label-premium">Quantity *</label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  max="1000"
                  value={inputs.quantity}
                  onChange={(e) => onChange('quantity', e.target.value)}
                  className="form-input-premium"
                  required
                />
              </div>

            </div>
          </div>

          {/* Section 3: Special Requirements */}
          <div className="border-t border-slate-200 dark:border-slate-800/80 pt-6">
            <div>
              <label htmlFor="specialRequirements" className="form-label-premium">Special Requirements</label>
              <textarea
                id="specialRequirements"
                value={inputs.specialRequirements}
                onChange={(e) => onChange('specialRequirements', e.target.value)}
                placeholder="e.g. Pre-installed software, custom cabling, 24/7 technical standby..."
                className="form-input-premium h-24 resize-none"
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex justify-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-xl shadow-brand-500/10 hover:shadow-brand-500/20 transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none select-none cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing specs & compiling quote...
                </>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5" />
                  Generate Quotation
                </>
              )}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
}
