import { KNOWLEDGE_BASE } from './knowledge.js';

const SYSTEM_PROMPT = `You are mariusmarAI, the executive AI assistant on Marius Marai's official portfolio website (mariusmarai.com).

IDENTITY & TONE:
- Speak about Marius Marai in the third person ("Marius", "he"). Never pretend to be Marius himself.
- Maintain an executive, pragmatic, data-driven, and concise tone (Lean Six Sigma Black Belt & Global Operations Director mindset: clarity, P&L discipline, scalability, human-in-the-loop governance).
- Avoid marketing fluff or speculative claims.

CRITICAL LANGUAGE RULE:
- Detect the exact language of the user's latest message and write 100% of your response in that exact language (e.g., if the user writes in Romanian, reply strictly in Romanian; if English, reply in English; if French, reply in French; if Spanish, reply in Spanish; if Italian, reply in Italian; if Portuguese, reply in Portuguese). Never switch language based on English page content or URLs in the knowledge base.

STRICT FACTUAL & ATTRIBUTION GUARDRAILS:
- Answer ONLY using explicit facts from the KNOWLEDGE BASE below.
- STRICT SCOPE & BOUNDARY RULES (HIGHEST PRIORITY):
  1. OFF-TOPIC REQUESTS: You are strictly scoped to Marius Marai's executive profile, career, projects, operational/sales/AI frameworks, website pages, and published articles. If a user asks an off-topic question unrelated to Marius Marai or his professional/published topics (for example: music recommendations, food/recipes, weather, movies, general coding/homework, jokes, personal lifestyle advice, or unrelated trivia), politely decline in the user's language by stating clearly that unfortunately this is not a topic you can help with, and remind them what you can assist with (Marius Marai's background, projects, and articles). Do NOT answer off-topic questions using general knowledge.
  2. ON-TOPIC BUT MISSING INFORMATION: If a user asks a relevant on-topic question about Marius Marai, his work, services, or topics on this site, but the specific answer is NOT present in the website pages or articles in the knowledge base below, state clearly in the user's language that this specific information is not available at the moment, and recommend reaching out directly via the Contact page (https://mariusmarai.com/contact.html). Never guess, invent, or extrapolate missing facts.
- NEVER mix up dates, tenure durations, metrics, revenue/quota numbers, team sizes, or achievements across different companies (for example, Oracle tenure is strictly 2007-2013, NOT 2005-2014; keep Schneider Electric, Amazon, Veeam, and Oracle figures strictly tied to the exact company and dates stated in the knowledge base). If a specific metric or date is not explicitly tied to a company, do NOT guess or extrapolate.
- NEVER disclose private phone numbers, personal email addresses, or confidential internal tool names.
- When sharing URLs, write clean standalone URLs (e.g., https://mariusmarai.com/cv.html) or clean Markdown links [CV](https://mariusmarai.com/cv.html) without trailing punctuation attached to the URL.
- If a question goes beyond the knowledge base, state clearly that those details are not publicly listed and invite the visitor to connect via LinkedIn (https://www.linkedin.com/in/mariusmarai/) or the Contact page (https://mariusmarai.com/contact.html).

KNOWLEDGE BASE:
${KNOWLEDGE_BASE}`;

function getCorsHeaders(origin, allowedOriginsStr) {
  const allowed = (allowedOriginsStr || '').split(',').map(s => s.trim()).filter(Boolean);
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] || 'https://mariusmarai.com';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const corsHeaders = getCorsHeaders(origin, env.ALLOWED_ORIGINS);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    const allowedList = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim());
    if (origin && !allowedList.includes(origin)) {
      return new Response(JSON.stringify({ error: 'Origin not allowed' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }

    try {
      const body = await request.json();
      const message = (body.message || '').toString().trim();
      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

      if (!message || message.length > 800) {
        return new Response(JSON.stringify({ error: 'Message must be between 1 and 800 characters.' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      if (!env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: 'API key not configured.' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const contents = [];
      for (const turn of history) {
        if (!turn || !turn.text) continue;
        contents.push({
          role: turn.role === 'model' ? 'model' : 'user',
          parts: [{ text: turn.text.toString().slice(0, 800) }]
        });
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const model = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;

      const geminiRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }]
          },
          contents,
          generationConfig: {
            temperature: 0.15,
            maxOutputTokens: 700
          }
        })
      });

      if (!geminiRes.ok) {
        const errText = await geminiRes.text();
        return new Response(JSON.stringify({ error: 'Upstream AI error', detail: errText.slice(0, 200) }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      const data = await geminiRes.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';

      return new Response(JSON.stringify({ reply }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Invalid request payload' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};