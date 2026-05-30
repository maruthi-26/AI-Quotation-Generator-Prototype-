# ⚡ 1Point RentAI: AI Rental Quotation Generator

An AI-powered prototype designed for the **Device Rental Industry** (laptops, projectors, audio systems, high-end cameras, and LED display installations). This modern, corporate SaaS platform allows rental staff and business owners to gather hardware tenancy requirements and instantly synthesize premium, pixel-perfect quotation contracts using generative AI.

---

## 🌟 Key Features

* **🎭 Glassmorphism SaaS UI**: Elegant design leveraging backdrop-blur layers, custom harmonic color schemes, responsive grid alignments, and subtle animations.
* **🤖 Multi-Provider Hybrid AI Engine**:
  * **OpenAI API Integration** (supporting `gpt-4o-mini` and `gpt-4o` models).
  * **Google Gemini API Integration** (supporting `gemini-1.5-flash` and `gemini-1.5-pro` models).
  * **Offline Simulated AI Fallback**: Dynamically synthesizes priced, formatted quotation datasets client-side if no API key is set or during network offline scenarios. Zero configuration required to start!
* **📦 Smart Input Presets**: Circle-rounded quick buttons automatically populate the intake form with standard business devices and professional specifications.
* **📋 Professional Quotation Preview**: Formatted to replicate standard corporate contract invoices, featuring tables, specs sheets, tax estimates, and terms.
* **📊 Business Intelligence Archive**:
  * Persistent storage (syncing history to browser `localStorage`).
  * Pipeline Metric Cards tracking combined deal pipeline valuations, active proposal counts, and average rental durations.
  * Internal keyword filter searching quotes by client name, quotation ID, or equipment name.
* **📤 Rich Export Utilities**:
  * **PDF Export**: Converts the active quotation into a high-density, sharp PDF download using `html2pdf.js`.
  * **CSS Hardcopy Print**: Includes strict CSS media print queries that format the page automatically, hiding action controls, sidebar navigators, and headers for flawless paper printing.
  * **WhatsApp Copy Integration**: Compiles quotation metrics into pre-formatted, bolded text templates ready to paste directly into customer WhatsApp threads.
* **🌓 Advanced Dark Mode**: Responsive class-based styling toggle matching ambient light conditions.

---

## 🛠️ Technology Stack

1. **Frontend**: [React.js](https://react.dev/) + [Vite](https://vitejs.dev/)
2. **Styling**: [Tailwind CSS](https://tailwindcss.com/) (harmonic custom color models + glassmorphic components)
3. **Icons**: [Lucide React](https://lucide.dev/)
4. **PDF Generator**: [html2pdf.js](https://github.com/eKoopmans/html2pdf.js)
5. **AI Routing**: Custom fetch architecture targeting OpenAI Chat Completion API & Google Generative Language API.

---

## 📂 Project Architecture

```
1point-gen-ai-proptotype/
├── tailwind.config.js      # Tailwind configurations (dark mode class + custom palettes)
├── postcss.config.js       # PostCSS plugins
├── index.html              # Font declarations & SEO meta tags
├── package.json            # Node bundles
├── README.md               # Overview document
├── INSTALLATION.md         # Setup and run commands guide
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # State controller & central view coordinator
    ├── index.css           # Tailwind custom base layers, glass card classes, and print overrides
    ├── components/
    │   ├── Navbar.jsx      # Top header panel (dark toggle & AI config indicator)
    │   ├── Sidebar.jsx     # Navigation tabs & saved quotations indexes
    │   ├── SettingsModal.jsx # API keys configuration (stored client-side only)
    │   ├── QuoteForm.jsx   # Client specifications intake form + presets panel
    │   ├── QuotePreview.jsx # High-fidelity quotation document viewer & exporter
    │   └── SavedQuotesList.jsx # Dashboard index of quotes + pipeline analytics
    ├── services/
    │   ├── ai.js           # Multi-provider live/synthesized prompt dispatcher
    │   └── pdf.js          # html2pdf canvas converter and print adapters
    └── hooks/
        └── useLocalStorage.js # React state persistence hook
```

---

## ⚡ Quick Start

For detailed commands, please check the [Installation Guide](file:///c:/Users/marut/OneDrive/Desktop/1point%20gen%20AI%20proptotype/INSTALLATION.md).

```bash
# 1. Download dependencies
npm install

# 2. Run the hot-reloading development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173`. Click the **Settings (⚙️)** icon in the top header to connect your live OpenAI or Gemini keys!
