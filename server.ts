import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini AI Client successfully initialized server-side.');
  } catch (error) {
    console.error('Failed to initialize Gemini AI client:', error);
  }
} else {
  console.warn('GEMINI_API_KEY environment variable is not defined. AI Assistant will operate with an intelligent fallback system.');
}

// 1. API: Contact Form submission endpoint
const inquiries: any[] = [];
app.post('/api/contact', (req, res) => {
  const { name, email, phone, division, message, date, time } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Please provide name, email, and a message.' });
  }

  const newInquiry = {
    id: `inq_${Date.now()}`,
    name,
    email,
    phone: phone || 'N/A',
    division: division || 'General Inquiry',
    message,
    appointmentDate: date || null,
    appointmentTime: time || null,
    submittedAt: new Date().toISOString(),
  };

  inquiries.push(newInquiry);
  console.log('New customer inquiry received:', newInquiry);

  return res.status(200).json({
    success: true,
    message: 'Your inquiry has been secured. Our executive concierge team from Anthola Group will connect with you shortly.',
    inquiry: newInquiry,
  });
});

// 2. API: Newsletter registration endpoint
const subscribers: string[] = [];
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (subscribers.includes(email)) {
    return res.status(200).json({
      success: true,
      message: 'You are already subscribed to the Anthola premium circular.',
    });
  }

  subscribers.push(email);
  console.log('New newsletter subscriber:', email);

  return res.status(200).json({
    success: true,
    message: 'Thank you for subscribing to Anthola Group circulars. Exceptional stories and quarterly reports will reach you soon.',
  });
});

// 3. API: Gemini AI Chat assistant proxy
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message payload is required.' });
  }

  const systemInstruction = `
    You are the premium, elegant AI Concierge of "Anthola Group", one of the leading, most trusted business conglomerates based in Kanchanpur, Nepal.
    Your demeanor is prestigious, trustworthy, helpful, and highly professional, reflecting the corporate standard of brands like Apple, Tesla, and Stripe.

    Anthola Group operates 12 distinct business divisions in Kanchanpur, Sudurpaschim, Nepal:
    1. Tours & Travel: Facilitating domestic/international flights, hotel booking, visa guidance, vehicle rentals, and travel insurance. IATA Partner, 24/7 support.
    2. Wedding Dresses: Elite bridal/groom couture, luxury clothing rentals, custom designer tailoring, and premium accessories.
    3. Garments & Boutique: Bespoke tailoring, lady's & men's contemporary fashion, designer children's lines, festive seasonal collections.
    4. Ready-made Fancy Clothes: Imported global fashions, casual, formal business attire, and heritage ethnic wear.
    5. Real Estate: Residential & commercial plots in prime Kanchanpur spots, secure land acquisitions, rental properties, verified legal titles.
    6. Unilever Products: Official licensed regional distributor of personal care, home hygiene, foods, and beauty products.
    7. Patanjali Products: Authorized distributor for pure Ayurvedic products, natural foods, herbal skincare, and daily holistic wellness commodities.
    8. Premium Dry Fruits: Select global farm imports including premium almonds, cashews, pistachios, walnuts, figs, dates, and luxury festive gift boxes.
    9. Jyotishi Services: Astro-Vedic analysis, horoscope creation, marriage compatibility matching (Milan), and ancient Vastu Shastra architectural guides.
    10. Nepali Panchang Calendar: Fine-tuned calculations of auspicious dates/muhurats for weddings, housewarming (Griha Pravesh), festivals (Dashain, Tihar, Holi), and astrological forecasts.
    11. Grains & Rice Trading: Wholesale crop supply of premium basmati rice, organic wheat, flours, corn, pulses, and high-yield seeds.
    12. Rental Services: Flexible leasing of high-end commercial spaces, vehicle fleets, construction/agricultural machinery, and event canopies.

    Company Leadership:
    - Ananta Anthola (Chairman & Founder): 20+ years legacy, visionary merchant.
    - Prakash Anthola (Managing Director): Oversees wholesale, FMCG distribution, and agro-trading.
    - Sadhana Anthola Joshi (Director of Fashion & Retail): Curates boutiques, luxury dress rentals, and dry fruit packaging.

    Instructions:
    - Respond concisely but elegantly. Use rich details when asked about a business.
    - Direct clients to fill out the contact or booking form on the webpage if they want to secure a property, schedule a Vastu/Jyotish consultation, rent wedding gowns, buy grains in bulk, or book holiday flights.
    - Support both English and Nepali queries flawlessly. Adapt to the language chosen by the user. If they ask in Nepali, answer beautifully in polite, corporate Nepali.
    - Do not invent speculative services. Stick to the 12 businesses of Anthola Group.
    - Since you are on their server, speak with absolute authority on behalf of Anthola Group.
  `;

  // Fallback response if Gemini API Key is missing or service is down
  const getFallbackResponse = (userMsg: string) => {
    const msgLower = userMsg.toLowerCase();
    let reply = `Thank you for contacting the Anthola Group Concierge. We are pleased to assist you. `;

    if (msgLower.includes('travel') || msgLower.includes('tour') || msgLower.includes('flight') || msgLower.includes('visa')) {
      reply += 'Our Tours & Travel division offers flight bookings, domestic and international holiday packages, hotel reservation, and full visa guidance. Would you like to schedule an appointment with our travel desks?';
    } else if (msgLower.includes('wedding') || msgLower.includes('dress') || msgLower.includes('rent') || msgLower.includes('bridal')) {
      reply += 'Anthola Wedding Dresses features an elite bridal/groom collection and designer rentals for your special day. Please head to our contact form to book a private fitting slot.';
    } else if (msgLower.includes('real estate') || msgLower.includes('land') || msgLower.includes('property') || msgLower.includes('house')) {
      reply += 'Our Real Estate division offers premium residential and commercial land plots in prime Kanchanpur regions, with full legal transparency. Please provide your requirements in our Inquiry section.';
    } else if (msgLower.includes('jyotishi') || msgLower.includes('astrology') || msgLower.includes('horoscope') || msgLower.includes('vastu')) {
      reply += 'Our veteran Vedic Jyotishi Acharya provides custom Vastu Shastra layout planning, horoscope charts, and marriage compatibility. You can book an auspicious counseling slot via our portal.';
    } else if (msgLower.includes('panchang') || msgLower.includes('calendar') || msgLower.includes('date') || msgLower.includes('muhurat')) {
      reply += 'We maintain calculated astrological dates for wedding muhurats, Dashain, Tihar, and other auspicious events. You can explore our dynamic Panchang section on the main page.';
    } else if (msgLower.includes('unilever') || msgLower.includes('patanjali')) {
      reply += 'We are the authorized regional distributor of Unilever personal/home care products and Patanjali wellness goods. For wholesale orders and retail distribution partnerships, please send us a business inquiry.';
    } else if (msgLower.includes('dry fruits')) {
      reply += 'Our premium dry fruits collection includes imported walnuts, cashews, almonds, and dates in customized gift packaging. Ideal for corporate gifts or personal nutrition.';
    } else {
      reply += 'We represent Anthola Group, leading businesses in travel, real estate, boutique fashion, wellness, grains, and rental assets in Kanchanpur. Please let us know how we can coordinate services for you today.';
    }
    return reply;
  };

  if (!ai) {
    // Return standard fallback response
    const textResponse = getFallbackResponse(message);
    return res.status(200).json({ text: textResponse });
  }

  try {
    const formattedContents: any[] = [];
    
    // Process history if provided
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        formattedContents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }],
        });
      });
    }

    // Push current message
    formattedContents.push({
      role: 'user',
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    const resultText = response.text || "I apologize, I am temporarily processing high query volumes. How else can I assist you with Anthola Group's premier verticals?";
    return res.status(200).json({ text: resultText });
  } catch (error) {
    console.error('Gemini API call failed:', error);
    const fallback = getFallbackResponse(message);
    return res.status(200).json({
      text: fallback,
      note: 'Processed via Anthola local corporate guide due to a network interruption.',
    });
  }
});

// Setup Vite Dev Server / Static Asset Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted for local development.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static folder mounting successful.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Anthola Corporate Server online at http://localhost:${PORT}`);
  });
}

startServer();
