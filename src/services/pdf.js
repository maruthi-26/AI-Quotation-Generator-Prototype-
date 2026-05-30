import html2pdf from 'html2pdf.js';

/**
 * Exports a DOM element as a high-quality PDF.
 * @param {string} elementId ID of the element to capture.
 * @param {string} filename Name of the generated file.
 * @returns {Promise} Resolves when PDF download starts.
 */
export function exportQuoteToPDF(elementId, filename = 'quotation.pdf') {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found.`);
    return Promise.reject(`Element "${elementId}" not found`);
  }

  // Configuration options for html2pdf
  const opt = {
    margin:       [0.4, 0.4, 0.4, 0.4], // inches [top, left, bottom, right]
    filename:     filename,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { 
      scale: 2.5, // High resolution canvas multiplier
      useCORS: true, 
      letterRendering: true,
      scrollX: 0,
      scrollY: 0
    },
    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  // Convert to PDF and download
  return html2pdf().from(element).set(opt).save();
}

/**
 * Compiles a DOM element into a binary PDF Blob.
 * @param {string} elementId ID of the element to capture.
 * @returns {Promise<Blob>} Resolves with the PDF Blob file.
 */
export function generateQuotePDFBlob(elementId) {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id "${elementId}" not found.`);
    return Promise.reject(`Element "${elementId}" not found`);
  }

  const opt = {
    margin:       [0.4, 0.4, 0.4, 0.4],
    filename:     'quotation.pdf',
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  { 
      scale: 2.5, 
      useCORS: true, 
      letterRendering: true,
      scrollX: 0,
      scrollY: 0
    },
    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
  };

  return html2pdf().from(element).set(opt).toPdf().outputPdf('blob');
}

/**
 * Triggers the browser's native print modal
 */
export function triggerPrint() {
  window.print();
}
