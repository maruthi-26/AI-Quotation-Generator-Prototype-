import React, { useRef, useState } from 'react';
import { FileDown, Printer, Copy, Check, ArrowLeft, Send, PhoneCall, Building2, Calendar, FileText, Layers, Share2 } from 'lucide-react';
import { exportQuoteToPDF, generateQuotePDFBlob, triggerPrint } from '../services/pdf';

export default function QuotePreview({ quote, onBackToForm, addToast }) {
  const printAreaRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  if (!quote) return null;

  // Calculate taxes and totals
  const subtotal = quote.costEstimate?.subtotal || 0;
  const discount = quote.costEstimate?.discount || 0;
  const finalCost = quote.costEstimate?.finalCost || 0;
  const estimatedTax = finalCost * 0.08; // 8% estimated service tax
  const grandTotal = finalCost + estimatedTax;

  // WhatsApp Message Compiler
  const getWhatsAppMessage = () => {
    const lines = [
      `*📋 RENTAL QUOTATION*`,
      `*Quote No:* ${quote.quoteNumber}`,
      `*Date:* ${quote.date}`,
      `*Validity:* 15 Days`,
      `-----------------------------------------`,
      `*👤 CUSTOMER PROFILE*`,
      `*Client:* ${quote.customerDetails?.name}`,
      `*Company:* ${quote.customerDetails?.company || 'N/A'}`,
      `*Phone:* ${quote.customerDetails?.phone || 'N/A'}`,
      `-----------------------------------------`,
      `*🎉 EVENT DETAILS*`,
      `*Event Name:* ${quote.customerDetails?.eventName || 'Corporate Gathering'}`,
      `*Event Date:* ${quote.customerDetails?.eventDate || 'TBD'}`,
      `-----------------------------------------`,
      `*💻 DEVICE SPECIFICATIONS*`,
      `*Item:* ${quote.deviceDetails?.name}`,
      `*Specs:* ${quote.deviceDetails?.specs || 'N/A'}`,
      `*Quantity:* ${quote.deviceDetails?.quantity} unit(s)`,
      `*Tenancy:* ${quote.deviceDetails?.durationDays} day(s)`,
      `-----------------------------------------`,
      `*💰 FINANCIAL SUMMARY*`,
      `*Subtotal:* $${subtotal.toFixed(2)}`,
      discount > 0 ? `*Discount:* -$${discount.toFixed(2)}` : null,
      `*Net Estimated Cost:* $${finalCost.toFixed(2)}`,
      `*Est. Tax (8%):* $${estimatedTax.toFixed(2)}`,
      `*Grand Total:* $${grandTotal.toFixed(2)}`,
      `-----------------------------------------`,
      `*📝 CORE TERMS:*`,
      ...quote.termsAndConditions.slice(0, 3).map(term => `• ${term}`),
      `-----------------------------------------`,
      `${quote.thankYouNote}`,
      `_Powered by 1Point RentAI Hub_`
    ].filter(Boolean);

    return encodeURIComponent(lines.join('\n'));
  };

  const handleCopyWhatsApp = () => {
    const rawLines = [
      `📋 RENTAL QUOTATION`,
      `Quote No: ${quote.quoteNumber}`,
      `Date: ${quote.date}`,
      `Validity: 15 Days`,
      `-----------------------------------------`,
      `CUSTOMER PROFILE`,
      `Client: ${quote.customerDetails?.name}`,
      `Company: ${quote.customerDetails?.company || 'N/A'}`,
      `Phone: ${quote.customerDetails?.phone || 'N/A'}`,
      `-----------------------------------------`,
      `EVENT DETAILS`,
      `Event Name: ${quote.customerDetails?.eventName || 'Corporate Gathering'}`,
      `Event Date: ${quote.customerDetails?.eventDate || 'TBD'}`,
      `-----------------------------------------`,
      `DEVICE SPECIFICATIONS`,
      `Item: ${quote.deviceDetails?.name}`,
      `Specs: ${quote.deviceDetails?.specs || 'N/A'}`,
      `Quantity: ${quote.deviceDetails?.quantity} unit(s)`,
      `Tenancy: ${quote.deviceDetails?.durationDays} day(s)`,
      `-----------------------------------------`,
      `FINANCIAL SUMMARY`,
      `Subtotal: $${subtotal.toFixed(2)}`,
      discount > 0 ? `Discount: -$${discount.toFixed(2)}` : null,
      `Net Estimated Cost: $${finalCost.toFixed(2)}`,
      `Est. Tax (8%): $${estimatedTax.toFixed(2)}`,
      `Grand Total: $${grandTotal.toFixed(2)}`,
      `-----------------------------------------`,
      `CORE TERMS:`,
      ...quote.termsAndConditions.slice(0, 3).map(term => `• ${term}`),
      `-----------------------------------------`,
      quote.thankYouNote,
      `Powered by 1Point RentAI Hub`
    ].filter(Boolean).join('\n');

    navigator.clipboard.writeText(rawLines)
      .then(() => {
        setCopied(true);
        addToast('WhatsApp message template copied to clipboard!', 'success');
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Failed to copy text: ", err);
        addToast('Could not copy WhatsApp message automatically.', 'error');
      });
  };

  const handleDownloadPDF = async () => {
    setIsExporting(true);
    addToast('Compiling document layers and generating PDF...', 'info');
    try {
      await exportQuoteToPDF('printable-quotation-element', `rental_quote_${quote.quoteNumber}.pdf`);
      addToast('Quotation PDF downloaded successfully!', 'success');
    } catch (err) {
      console.error(err);
      addToast('Failed to export PDF format.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const handleSharePDF = async () => {
    setIsSharing(true);
    addToast('Compiling layers and generating PDF for sharing...', 'info');
    try {
      const pdfBlob = await generateQuotePDFBlob('printable-quotation-element');
      const pdfFile = new File([pdfBlob], `rental_quote_${quote.quoteNumber}.pdf`, { type: 'application/pdf' });

      // Check if native file sharing is supported by the browser
      if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
        await navigator.share({
          files: [pdfFile],
          title: `1Point RentAI Quotation ${quote.quoteNumber}`,
          text: `Hi, please find attached the official Midnight Obsidian corporate rental quotation ${quote.quoteNumber} for ${quote.customerDetails?.name}.`
        });
        addToast('Quotation PDF shared successfully!', 'success');
      } else {
        // Fallback for browsers without native file share: download PDF & copy text
        await exportQuoteToPDF('printable-quotation-element', `rental_quote_${quote.quoteNumber}.pdf`);
        navigator.clipboard.writeText(`Hi, please find attached the official rental quotation ${quote.quoteNumber}.`);
        addToast('Sharing files is not supported on this browser. PDF downloaded! Message copied to clipboard.', 'warning');
      }
    } catch (err) {
      // Gracefully capture share cancellation
      if (err.name !== 'AbortError') {
        console.error('Sharing failed:', err);
        addToast('Could not compile PDF for sharing.', 'error');
      }
    } finally {
      setIsSharing(false);
    }
  };

  const handlePrint = () => {
    triggerPrint();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto w-full transition-all duration-300">
      
      {/* Action Header Nav */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/40 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-4 backdrop-blur-md no-print">
        
        {/* Back Button */}
        <button
          onClick={onBackToForm}
          className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800 hover:text-brand-600 dark:text-slate-250 dark:hover:text-brand-300 transition-colors cursor-pointer animate-pulse-glow"
        >
          <ArrowLeft className="h-4 w-4" />
          Edit Specifications
        </button>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          
          {/* Share PDF Natively (WhatsApp / AirDrop / Email) */}
          <button
            onClick={handleSharePDF}
            disabled={isSharing}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-extrabold rounded-xl bg-brand-600 hover:bg-brand-700 text-white shadow-md hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
          >
            <Share2 className="h-4 w-4 text-white animate-pulse-glow" />
            {isSharing ? 'Sharing PDF...' : 'Share PDF (WhatsApp)'}
          </button>

          {/* Plain Text copy fallback */}
          <button
            onClick={handleCopyWhatsApp}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] transition-all cursor-pointer"
            title="Copy quotation details as plain text message"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400 font-bold" />
                Copied Text
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-slate-500" />
                Copy Text
              </>
            )}
          </button>

          {/* Print hardcopy */}
          <button
            onClick={handlePrint}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <Printer className="h-4 w-4 text-slate-500" />
            Print
          </button>

          {/* Download PDF */}
          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50"
          >
            <FileDown className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            Download PDF
          </button>

        </div>
      </div>

      {/* Main Quotation Sheet Preview - Styled precisely as a Jotform template */}
      <div 
        ref={printAreaRef}
        id="printable-quotation-element"
        className="bg-slate-950 text-white p-10 md:p-14 shadow-2xl relative border border-slate-800 print-invoice-card"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: '#ffffff',
          backgroundColor: '#050814'
        }}
      >
        
        {/* Error Fallback Banner if LLM failed */}
        {quote.errorFallback && (
          <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 no-print font-bold">
            <span className="font-bold">⚠️ Connection Notice:</span> The AI endpoint encountered a network delay: <i>"{quote.errorMessage}"</i>. We have automatically synthesized an offline custom quote based on local specifications.
          </div>
        )}

        {/* Double-Column Jotform Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-start gap-6 border-b-2 border-slate-800 pb-8 mb-8">
          
          {/* Company Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-extrabold text-sm">
                <Layers className="h-4 w-4" />
              </div>
              <span className="text-xl font-black uppercase tracking-wider text-white">
                1Point RentAI
              </span>
            </div>
            <div className="text-xs text-slate-300 space-y-0.5 leading-relaxed font-semibold">
              <p>AI-Powered Device Fleet Leasing & Logistics</p>
              <p>120 Pine Street • Suite 450</p>
              <p>San Francisco, CA 94111</p>
              <p>Email: support@1pointrent.ai • Web: www.1pointrent.ai</p>
            </div>
          </div>

          {/* Large Right-Aligned Quotation Banner */}
          <div className="text-left md:text-right flex flex-col md:items-end justify-between h-full min-h-[90px]">
            <div className="w-full">
              <h2 className="text-3xl font-black tracking-widest text-white uppercase">
                QUOTATION
              </h2>
              {/* Bold Accent border underneath standard in Jotform templates */}
              <div className="h-1.5 w-full bg-brand-600 mt-2 rounded-full"></div>
            </div>
            
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-900 text-slate-200 font-extrabold text-[10px] uppercase tracking-wider mt-4 select-none border border-slate-800">
              <FileText className="h-3.5 w-3.5" /> PROPOSAL DOCUMENT
            </span>
          </div>

        </div>

        {/* Structured Billing Cells */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          
          {/* Customer / Bill To Cell */}
          <div className="border border-slate-300 rounded-xl p-5 bg-slate-900 shadow-sm border-slate-800">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-brand-400 mb-3 flex items-center gap-1 border-b border-slate-800 pb-1.5">
              <PhoneCall className="h-3.5 w-3.5 text-brand-400" /> BILL TO (CLIENT DETAILS)
            </h3>
            <div className="space-y-1.5 text-xs text-slate-300 font-semibold leading-relaxed">
              <p className="text-sm font-black text-white">
                {quote.customerDetails?.name}
              </p>
              
              {quote.customerDetails?.company && quote.customerDetails?.company !== 'N/A' && (
                <p className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  {quote.customerDetails?.company}
                </p>
              )}
              
              {quote.customerDetails?.phone && quote.customerDetails?.phone !== 'N/A' && (
                <p className="flex items-center gap-1.5">
                  <span className="text-slate-400">☏ Phone:</span> {quote.customerDetails?.phone}
                </p>
              )}

              <p className="pt-2 border-t border-slate-800 mt-2">
                <span className="font-bold text-slate-400">Event Name:</span> {quote.customerDetails?.eventName || 'Corporate Assembly'}
              </p>
              <p>
                <span className="font-bold text-slate-400">Target Date:</span> {quote.customerDetails?.eventDate || 'Scheduled Tenancy'}
              </p>
            </div>
          </div>

          {/* Quotation Metadata Cell */}
          <div className="border border-slate-300 rounded-xl p-5 bg-slate-900 shadow-sm border-slate-800">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-brand-400 mb-3 flex items-center gap-1 border-b border-slate-800 pb-1.5">
              <Calendar className="h-3.5 w-3.5 text-brand-400" /> QUOTATION METADATA
            </h3>
            <div className="space-y-2 text-xs text-slate-300 font-semibold leading-relaxed">
              <div className="flex justify-between">
                <span className="text-slate-400 font-bold">Quote Number:</span>
                <span className="font-black text-white">{quote.quoteNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-bold">Date of Issue:</span>
                <span>{quote.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-bold">Valid Until:</span>
                <span>{new Date(new Date().getTime() + 15 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-2 mt-2">
                <span className="text-slate-400 font-bold">Account Manager:</span>
                <span className="font-bold text-brand-400">Antigravity AI</span>
              </div>
            </div>
          </div>

        </div>

        {/* Context Greeting and Proposal Summary */}
        <div className="space-y-2.5 mb-6 text-xs leading-relaxed font-semibold text-slate-300 border-l-4 border-brand-500 pl-4 py-1.5 bg-slate-900/60 shadow-sm">
          <p className="font-black text-white text-sm">
            {quote.greeting}
          </p>
          <p>
            {quote.summary}
          </p>
        </div>

        {/* Tabular Billing Grid */}
        <div className="border border-slate-800 rounded-xl overflow-hidden mb-8 shadow-sm">
          <table className="w-full text-left border-collapse">
            
            {/* Table Header */}
            <thead>
              <tr className="bg-slate-900 text-[10px] font-black uppercase tracking-widest text-slate-200 border-b border-slate-800">
                <th className="px-5 py-3.5 w-1/2">Rental Description & Hardware Specs</th>
                <th className="px-4 py-3.5 text-center">Quantity</th>
                <th className="px-4 py-3.5 text-center">Duration</th>
                <th className="px-4 py-3.5 text-right">Daily Rate</th>
                <th className="px-5 py-3.5 text-right">Amount</th>
              </tr>
            </thead>

            {/* Table Row */}
            <tbody className="divide-y divide-slate-800 text-xs text-slate-300 font-semibold">
              <tr>
                <td className="px-5 py-4 bg-slate-900/40">
                  <p className="font-black text-white text-sm">
                    {quote.deviceDetails?.name}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1.5 max-w-sm italic leading-normal">
                    Technical Specifications: {quote.deviceDetails?.specs}
                  </p>
                </td>
                <td className="px-4 py-4 text-center font-bold text-white bg-slate-900/40">
                  {quote.deviceDetails?.quantity} unit(s)
                </td>
                <td className="px-4 py-4 text-center font-bold text-white bg-slate-900/40">
                  {quote.deviceDetails?.durationDays} day(s)
                </td>
                <td className="px-4 py-4 text-right font-bold text-white bg-slate-900/40">
                  ${quote.costEstimate?.unitRate?.toFixed(2)}
                </td>
                <td className="px-5 py-4 text-right font-black text-white text-sm bg-slate-900/40">
                  ${subtotal.toFixed(2)}
                </td>
              </tr>
            </tbody>

          </table>
        </div>

        {/* Pricing Summary Columns */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8 border-b-2 border-slate-800 pb-8">
          
          {/* Note Section */}
          <div className="flex-1 text-slate-400 text-[10px] leading-relaxed max-w-md bg-slate-900 p-4 border border-slate-800 rounded-xl font-semibold shadow-sm">
            <span className="font-black text-white block mb-1">📋 CONTRACTUAL NOTE</span>
            Pricing metrics compiled factor standard high-performance commercial specs. Local tax rates remain estimated pending final mobilization agreement. Initial telephone diagnostic support and complete logistical courier shipping are factored in details.
          </div>

          {/* Totals Section */}
          <div className="w-full md:w-80 space-y-2.5 text-xs text-slate-300 font-bold">
            
            <div className="flex justify-between">
              <span className="text-slate-400 font-bold">Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-red-400 font-bold">
                <span>Discount Deduction:</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between border-t border-slate-800 pt-2.5">
              <span className="text-slate-400 font-bold">Net Tenancy Estimate:</span>
              <span className="font-extrabold text-white">
                ${finalCost.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between pb-2.5 border-b border-slate-800">
              <span className="text-slate-400 font-bold">Est. Service Tax (8.0%):</span>
              <span>${estimatedTax.toFixed(2)}</span>
            </div>

            {/* Grand Total Row */}
            <div className="flex justify-between text-base font-black text-white pt-1">
              <span>Grand Total:</span>
              <span className="bg-slate-900 text-white px-3.5 py-1.5 rounded-xl border border-slate-800 font-black shadow-sm">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

          </div>
        </div>

        {/* Terms & Conditions Block */}
        <div className="mb-10">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
            TERMS AND LEASE CONDITIONS
          </h3>
          <ol className="space-y-2.5 text-xs font-semibold leading-relaxed text-slate-300">
            {quote.termsAndConditions.map((term, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-brand-400 font-black select-none shrink-0">{index + 1}.</span>
                <span>{term}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Thank You Note & Signature Box */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-end gap-8">
          
          {/* Closing Greetings */}
          <div className="flex-1 max-w-md">
            <p className="text-xs text-slate-400 leading-relaxed font-bold text-center md:text-left font-semibold">
              {quote.thankYouNote}
            </p>
          </div>

          {/* Dotted Sign-off Line (Classic Jotform Document Element) */}
          <div className="w-64 text-left md:text-right shrink-0">
            <div className="border-b border-dashed border-slate-800 pb-2 mb-2 w-full">
              {/* This represents the dotted input line */}
              <span className="text-slate-600 font-light tracking-wide text-xs select-none block md:text-right">
                ...........................................................................
              </span>
            </div>
            <p className="text-xs font-black text-white">Authorized Client Signature</p>
            <p className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mt-1 select-none">
              Date / Agreement Acceptance
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
