# Installation and Setup Guide

Follow this guide to set up, run, and compile the **1Point RentAI Quotation Hub** in your local development environment.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
1. **Node.js**: `v18.0.0` or higher (Recommended: LTS version)
2. **npm**: `v9.0.0` or higher (automatically bundled with Node.js)

To verify your environment, run the following commands in your shell:
```bash
node -v
npm -v
```

---

## 🚀 Step-by-Step Installation

### 1. Initialize & Install Dependencies
Navigate to the project root directory and run the following command to download and extract all the node modules:
```bash
npm install
```

This will automatically install:
* **React.js & Vite** (Frontend Bundler)
* **Tailwind CSS & PostCSS** (Styling Framework)
* **Lucide Icons** (Premium SaaS SVG Icons)
* **html2pdf.js** (High-quality canvas PDF generation engine)

---

## 💻 Running the Application

### 1. Start the Local Development Server
To launch the hot-reloading development server, run:
```bash
npm run dev
```

* The server will boot up instantly (typically under 200ms with Vite!).
* Open your browser and navigate to the address shown in your terminal (usually `http://localhost:5173`).

### 2. Create a Production Build
To compile optimized static assets ready for production hosting (e.g., Netlify, Vercel, Firebase hosting), execute:
```bash
npm run build
```

The output files will be created in the `dist/` directory.

---

## 🤖 Configuring AI Providers

By default, the application runs on a **Smart Offline Simulator**. You do not need any API keys to start testing! The simulator analyzes your inputs and generates a professional, pricing-correct quotation instantly.

To switch to a live LLM model (OpenAI or Gemini):
1. Open the application in your browser.
2. Click the **Gear icon (⚙️)** or the **Engine Indicator** in the top navigation bar.
3. Select your provider: **OpenAI** or **Google Gemini**.
4. Paste your secret **API Key**:
   * **OpenAI API Keys** can be retrieved from your [OpenAI Developer Console](https://platform.openai.com/).
   * **Gemini API Keys** can be retrieved from your [Google AI Studio Console](https://aistudio.google.com/).
5. Select your preferred model (e.g., `gpt-4o-mini` or `gemini-1.5-flash` are recommended for fast response times and lower token expenses).
6. Click **Save Configuration**.

> [!NOTE]
> For security, your API Keys are **never sent to any intermediate backend server**. They are stored securely in your browser's private `localStorage` and sent directly to the official LLM endpoints (`api.openai.com` or `generativelanguage.googleapis.com`) directly from your machine.
