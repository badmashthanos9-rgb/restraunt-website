import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Memory store for reservations
const reservationsStore: Record<string, any> = {
  'ETOILE-8821': {
    id: 'ETOILE-8821',
    date: '2026-08-15',
    time: '20:00',
    guests: 2,
    areaId: 'chefs-table',
    guestName: 'Lord Kensington',
    email: 'kensington@luxury.com',
    phone: '+1 (555) 902-1144',
    occasion: 'Anniversary',
    dietaryRestrictions: 'Pescatarian',
    specialRequests: 'Window view requested, sommelier wine pairing.',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  }
};

// Memory store for event inquiries
const eventInquiriesStore: any[] = [];

// Lazy Gemini AI initialization
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.warn('Failed to initialize Gemini AI client:', err);
    }
  }
  return aiClient;
}

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', restaurant: 'ÉTOILE Fine Dining' });
});

// Sommelier & Menu AI Assistant API
app.post('/api/sommelier', async (req, res) => {
  try {
    const { prompt, dishContext, dietaryPreferences } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGenAI();

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `You are Master Sommelier and Culinary Director Jean-Luc Dupuis at "ÉTOILE", a 3-Michelin-starred modern fine dining restaurant in Paris/New York.
Your style is extremely sophisticated, warm, articulate, and deeply knowledgeable in French molecular gastronomy, grand vintage wines, and dietary accommodations.

Guest Inquiry: "${prompt}"
${dishContext ? `Context Dish: ${dishContext}` : ''}
${dietaryPreferences ? `Dietary Needs: ${dietaryPreferences}` : ''}

Respond concisely (2-3 paragraphs maximum). Include:
1. An elegant greeting and poetic wine or dish recommendation.
2. Specific vintage/varietal pairings or culinary flavor profile explanation.
3. Warm closing invitation.`
              }
            ]
          }
        ]
      });

      const reply = response.text || 'It is an absolute privilege to guide your culinary journey at ÉTOILE.';
      return res.json({ reply, source: 'gemini' });
    }

    // High quality luxury fallback if no API key is provided
    const fallbackResponses = [
      `Allow me to recommend our signature 2018 Domaine de la Romanée-Conti Grand Cru. Its velvety tannins and notes of wild violet, dark cherry, and rare truffle pair transcendentally with our A5 Miyazaki Wagyu and Morel Emulsion.`,
      `For your evening at ÉTOILE, our Head Sommelier suggests the 2015 Dom Pérignon Rosé Vintage, offering brilliant acidity and red currant vibrancy that harmonizes effortlessly with our Breton Lobster Poché.`,
      `Should you choose our 9-Course L'Étoile Tasting Menu, we advise our 'Heritage Grand Cru Pairing', featuring rare allocations from Champagne, Burgundy, and the Rhône Valley carefully curated by Master Sommelier Jean-Luc.`
    ];

    const randomReply = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
    return res.json({
      reply: `[ÉTOILE Master Sommelier]: ${randomReply} Please let us know if you wish for our team to pre-reserve a specific vintage prior to your seating.`,
      source: 'fallback'
    });
  } catch (err: any) {
    console.error('Sommelier API error:', err);
    res.status(500).json({
      reply: 'Our Head Sommelier is currently inspecting the Grand Cru Cellar. Allow us to present our curated pairing menu upon your arrival.'
    });
  }
});

// Reservation creation
app.post('/api/reservations', (req, res) => {
  try {
    const { date, time, guests, areaId, guestName, email, phone, occasion, dietaryRestrictions, specialRequests } = req.body;

    if (!date || !time || !guestName || !email) {
      return res.status(400).json({ error: 'Missing required reservation fields' });
    }

    const reservationId = `ETOILE-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReservation = {
      id: reservationId,
      date,
      time,
      guests: Number(guests) || 2,
      areaId: areaId || 'main-dining',
      guestName,
      email,
      phone: phone || '',
      occasion: occasion || 'Dining',
      dietaryRestrictions: dietaryRestrictions || 'None',
      specialRequests: specialRequests || '',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    reservationsStore[reservationId] = newReservation;

    res.status(201).json({
      success: true,
      message: 'Reservation confirmed successfully',
      reservation: newReservation
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process reservation' });
  }
});

// Reservation lookup
app.get('/api/reservations/:id', (req, res) => {
  const reservation = reservationsStore[req.params.id];
  if (!reservation) {
    return res.status(404).json({ error: 'Reservation not found' });
  }
  res.json({ reservation });
});

// Private events inquiry
app.post('/api/private-events', (req, res) => {
  const inquiry = {
    id: `EVENT-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString()
  };
  eventInquiriesStore.push(inquiry);
  res.status(201).json({
    success: true,
    message: 'Your private event inquiry has been received by ÉTOILE Concierge.'
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ÉTOILE Luxury Fine Dining server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
