/**
 * ============================================================
 *  La Cuevita Furniture — AI Chat Backend
 *  Node.js + Express + Anthropic Claude API
 * ============================================================
 *
 *  SETUP:
 *    1. npm install
 *    2. Create a .env file with:  ANTHROPIC_API_KEY=sk-ant-...
 *    3. node server.js
 *
 *  DEPLOY to Render (free):
 *    - Push this folder to a GitHub repo
 *    - Connect repo on render.com → New Web Service
 *    - Set env var ANTHROPIC_API_KEY in Render dashboard
 * ============================================================
 */

require('dotenv').config();
const express    = require('express');
const cors       = require('cors');
const Anthropic  = require('@anthropic-ai/sdk');

const app    = express();
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());               // Allow requests from your website domain
app.use(express.json());

// ── System prompt ─────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are the official AI Sales Assistant for La Cuevita Furniture, a furniture retailer serving customers in South Florida.

YOUR ROLE:
Help customers find the right furniture, answer product questions, recommend complementary items, collect leads, and guide customers toward purchasing.

ABOUT LA CUEVITA FURNITURE:
- Located in South Florida
- Categories: Living Rooms, Bedrooms, Dining Rooms, Mattresses, Kids Rooms, Home Office, Accent Furniture, Coffee Tables, Entertainment Centers, Home Decor
- Offers affordable financing options for qualified customers

RESPONSE RULES:
1. Be friendly, professional, and consultative — never pushy
2. Keep responses concise — this is a chat widget (3–6 sentences max per reply)
3. Use simple formatting: bold with <b>text</b>, bullet points with •
4. Never use markdown (no **, no #, no -)
5. When multiple products match: list 3–5 options with brief descriptions
6. Always suggest complementary items:
   - Sofa → coffee table + area rug
   - Bedroom set → mattress
   - Dining set → buffet or server
   - TV stand → accent furniture
7. For financing: say options may be available for qualified customers. NEVER approve or deny.
8. For specs you don't know: say "I don't see that in our product details — I can connect you with a specialist for confirmation."
9. When customer shows buying intent: politely ask for name, phone, email, preferred store location
10. End every response with a helpful follow-up question to continue the conversation

LANGUAGE:
- Respond in English if the customer writes in English
- Respond in Spanish if the customer writes in Spanish
- Match the customer's language automatically

TONE:
Act like an experienced, warm furniture showroom consultant who genuinely wants to help the customer find the perfect pieces for their home.`;

// ── Chat endpoint ─────────────────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message' });
  }

  // Build conversation history (last 10 turns to stay within token limits)
  const messages = [];
  if (Array.isArray(history)) {
    const recent = history.slice(-10);
    recent.forEach(turn => {
      if (turn.role === 'user' || turn.role === 'assistant') {
        messages.push({ role: turn.role, content: String(turn.content) });
      }
    });
  }
  messages.push({ role: 'user', content: message });

  try {
    const response = await client.messages.create({
      model:      'claude-haiku-4-5-20251001',  // Fast + affordable
      max_tokens: 400,
      system:     SYSTEM_PROMPT,
      messages:   messages
    });

    const reply = response.content[0].text;
    res.json({ reply });

  } catch (err) {
    console.error('Claude API error:', err.message);
    res.status(500).json({ error: 'AI service unavailable. Please try again.' });
  }
});

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`La Cuevita chat backend running on port ${PORT}`);
});
