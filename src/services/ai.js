/**
 * AI Quotation Generation Service
 * Orchestrates calls to OpenAI, Gemini, or simulated fallback generators.
 */

// Simulated pricing database for local simulation
const DEVICE_PRESET_PRICES = {
  laptop: { baseRate: 45, unit: 'day', specs: 'Intel i7 / 16GB RAM / 512GB SSD / Win 11' },
  projector: { baseRate: 75, unit: 'day', specs: '4K UHD / 5000 Lumens / HDMI & Wireless' },
  speaker: { baseRate: 35, unit: 'day', specs: 'Active 12" PA Speaker / 1000W / Bluetooth' },
  camera: { baseRate: 110, unit: 'day', specs: 'Sony Alpha Full-Frame / 24-70mm f/2.8 lens' },
  microphone: { baseRate: 20, unit: 'day', specs: 'Shure Wireless Handheld System / UHF' },
  led_display: { baseRate: 250, unit: 'day', specs: 'LED Video Wall Panel (P2.5) per sq. meter' }
};

/**
 * Local simulation engine to instantly synthesize extremely realistic quotations
 */
function generateSimulatedQuote(inputs) {
  const devKey = inputs.deviceName.toLowerCase().replace(/\s+/g, '_');
  let baseRate = 50;
  let specs = 'Standard commercial grade hardware';
  
  // Try to match preset
  for (const presetKey in DEVICE_PRESET_PRICES) {
    if (inputs.deviceName.toLowerCase().includes(presetKey) || presetKey.includes(devKey)) {
      baseRate = DEVICE_PRESET_PRICES[presetKey].baseRate;
      specs = DEVICE_PRESET_PRICES[presetKey].specs;
      break;
    }
  }

  const qty = parseInt(inputs.quantity) || 1;
  const duration = parseInt(inputs.rentalDuration) || 1;
  const unitCost = baseRate;
  const totalCost = qty * duration * unitCost;

  // Add discount if rental is long
  const discountRate = duration > 7 ? 0.15 : (duration > 3 ? 0.08 : 0);
  const discount = totalCost * discountRate;
  const finalCost = totalCost - discount;

  const quoteNo = `QT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
  
  return {
    quoteNumber: quoteNo,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    customerDetails: {
      name: inputs.customerName || 'Valued Customer',
      company: inputs.companyName || 'N/A',
      phone: inputs.phoneNumber || 'N/A',
      eventName: inputs.eventName || 'Corporate Gathering',
      eventDate: inputs.eventDate ? new Date(inputs.eventDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'As Scheduled'
    },
    greeting: `Dear ${inputs.customerName || 'Valued Partner'},`,
    summary: `We appreciate the opportunity to submit our rental quotation for your upcoming event, "${inputs.eventName || 'Corporate Gathering'}". Based on your specifications, we are pleased to propose high-end commercial device solutions detailed below to ensure your operations run seamlessly.`,
    deviceDetails: {
      name: inputs.deviceName || 'General Device Hire',
      specs: specs,
      quantity: qty,
      durationDays: duration
    },
    costEstimate: {
      unitRate: unitCost,
      subtotal: totalCost,
      discount: discount,
      finalCost: finalCost,
      breakdown: `${qty}x ${inputs.deviceName || 'General Device'} for ${duration} days @ $${unitCost.toFixed(2)}/day`
    },
    termsAndConditions: [
      `Rental duration is strictly set to ${duration} day(s). Extensions require written notice 24 hours prior.`,
      "Quotation is valid for 15 days from the date of issuance.",
      "Standard delivery, setup support, and initial network diagnostics are included in the pricing.",
      "A 50% mobilization deposit is required to confirm booking; the balance is due upon onsite handover.",
      "Any logical, physical, or cosmetic damage during the tenancy will be invoiced at current replacement cost."
    ],
    thankYouNote: "Thank you for partnering with us. We look forward to powering your event. Please reach out if you have any questions or require custom specifications.",
    rawResponse: "Local simulation generated offline."
  };
}

/**
 * Main AI quote generator router
 */
export async function generateAIQuotation(inputs, settings) {
  // If provider is simulator, or no API key is specified, use local synthesis
  if (settings.provider === 'simulator' || !settings.apiKey) {
    // Artificial small delay for premium feels (loading animation)
    await new Promise(resolve => setTimeout(resolve, 1500));
    return generateSimulatedQuote(inputs);
  }

  const prompt = `
Act as a professional rental company sales executive.
Generate a professional rental quotation.
Format your entire output ONLY as a valid JSON object matching the following structure. Do NOT include markdown tags like \`\`\`json outside the JSON itself, or if you do, ensure it is extremely clean. Return ONLY the JSON object.

JSON structure:
{
  "greeting": "Greeting line starting with Dear [Customer Name],",
  "summary": "A professional paragraph thanking them and summarizing the rental context for their event [Event Name] on [Event Date].",
  "deviceDetails": {
    "name": "${inputs.deviceName}",
    "specs": "Generate professional, premium technical specifications fitting this equipment",
    "quantity": ${inputs.quantity},
    "durationDays": ${inputs.rentalDuration}
  },
  "costEstimate": {
    "unitRate": 50,
    "subtotal": 150,
    "discount": 15,
    "finalCost": 135,
    "breakdown": "Explain the formula: e.g., [Quantity]x [Device Name] for [Duration] Days @ $[Unit Rate]/day"
  },
  "termsAndConditions": [
    "At least 4 specific rental terms & conditions suitable for a business rental contract, written in professional language."
  ],
  "thankYouNote": "A warm professional closing note thanking them and offering support."
}

Use these user inputs:
- Customer Name: "${inputs.customerName || 'Valued Customer'}"
- Company Name: "${inputs.companyName || 'N/A'}"
- Phone Number: "${inputs.phoneNumber || 'N/A'}"
- Event Name: "${inputs.eventName || 'Corporate Gathering'}"
- Event Date: "${inputs.eventDate || 'TBD'}"
- Rental Duration: ${inputs.rentalDuration} days
- Device Name: "${inputs.deviceName}"
- Quantity: ${inputs.quantity}
- Special Requirements: "${inputs.specialRequirements || 'None specified'}"

Ensure calculated cost values make logical business sense. Adjust the unit rate to feel realistic for a professional leasing business.
`;

  try {
    let resultText = '';
    const activeModel = settings.model || (settings.provider === 'openai' ? 'gpt-4o-mini' : 'gemini-1.5-flash');

    if (settings.provider === 'openai') {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`
        },
        body: JSON.stringify({
          model: activeModel,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: "You are a professional corporate rental account executive." },
            { role: "user", content: prompt }
          ],
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || `HTTP error ${response.status}`);
      }

      const data = await response.json();
      resultText = data.choices[0].message.content;
    } else if (settings.provider === 'gemini') {
      // Gemini 1.5 Flash endpoint
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${activeModel}:generateContent?key=${settings.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.7
          }
        })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || err[0]?.error?.message || `HTTP error ${response.status}`);
      }

      const data = await response.json();
      resultText = data.candidates[0].content.parts[0].text;
    }

    // Parse returned JSON safely
    // Clean any markdown if present
    const cleanedText = resultText.replace(/^\s*```json\s*/i, '').replace(/\s*```\s*$/, '').trim();
    const parsed = JSON.parse(cleanedText);

    // Auto-fill quotation headers
    const quoteNo = `QT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    
    return {
      quoteNumber: quoteNo,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      customerDetails: {
        name: inputs.customerName || 'Valued Customer',
        company: inputs.companyName || 'N/A',
        phone: inputs.phoneNumber || 'N/A',
        eventName: inputs.eventName || 'Corporate Gathering',
        eventDate: inputs.eventDate ? new Date(inputs.eventDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'As Scheduled'
      },
      greeting: parsed.greeting,
      summary: parsed.summary,
      deviceDetails: {
        name: parsed.deviceDetails?.name || inputs.deviceName,
        specs: parsed.deviceDetails?.specs || 'Standard industrial configurations',
        quantity: parsed.deviceDetails?.quantity || inputs.quantity,
        durationDays: parsed.deviceDetails?.durationDays || inputs.rentalDuration
      },
      costEstimate: {
        unitRate: Number(parsed.costEstimate?.unitRate) || 50,
        subtotal: Number(parsed.costEstimate?.subtotal) || 50,
        discount: Number(parsed.costEstimate?.discount) || 0,
        finalCost: Number(parsed.costEstimate?.finalCost) || 50,
        breakdown: parsed.costEstimate?.breakdown || 'Breakdown calculated by AI'
      },
      termsAndConditions: parsed.termsAndConditions || [
        "Equipment is leased subject to standard availability and mobilization lead time.",
        "Terms and pricing are valid for a period of 15 business days."
      ],
      thankYouNote: parsed.thankYouNote || "Thank you for choosing us. We look forward to doing business with you.",
      rawResponse: resultText
    };

  } catch (error) {
    console.error("AI Generation Error, falling back to local simulation:", error);
    // If AI fails, fallback to simulated engine with a warning toast trigger
    const simulated = generateSimulatedQuote(inputs);
    simulated.errorFallback = true;
    simulated.errorMessage = error.message;
    return simulated;
  }
}
