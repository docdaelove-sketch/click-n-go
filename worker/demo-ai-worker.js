export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'POST only' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    try {
      const { industry = 'salon', message = '', history = [] } = await request.json();
      if (!message || typeof message !== 'string') {
        return new Response(JSON.stringify({ error: 'message required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const SHOP_CONTEXT = {
        salon: `Shop: Lumi Hair Studio (Mont Kiara, Kuala Lumpur, 163 Retail Park Level 2, free 2h parking).
Hours: Tue-Sun 10:00 AM - 8:00 PM (Closed Mondays).
Stylists (2 total):
1. Jenny (Senior Director) - Korean Perm, Layered Cut. Off: Mon & Wed.
2. Kevin (Color Specialist) - Balayage, Ash Dye, Men's Cut. Off: Mon & Thu.
Services: Women's Haircut (60m, RM 85), Men's Haircut (30m, RM 55), Korean C-Curl Perm (180m, RM 320), Full Coloring (120m, RM 220), Scalp Spa (60m, RM 150).
Deposit: RM 30 via DuitNow QR for Perm/Color.`,
        spa: `Shop: Serene Thai Spa (Damansara Uptown, PJ).
Hours: Daily 10:00 AM - 10:00 PM.
Therapists (2 total):
1. Nadia (Senior Therapist) - Aromatherapy & Deep Tissue.
2. Ploy (Aroma Specialist) - Traditional Thai & Couple Spa.
Services: Aromatherapy Oil Massage (90m, RM 180), Traditional Thai Massage (60m, RM 120), Couple Relaxation Package (120m, RM 380).
Deposit: RM 30 via DuitNow QR.`,
        clinic: `Shop: BrightSmile Dental Clinic (KLCC, Kuala Lumpur).
Hours: Mon-Sat 9:30 AM - 6:30 PM (Closed Sundays).
Doctors (2 total):
1. Dr. Amanda (General & Cosmetic Dentistry).
2. Dr. Daniel (Orthodontics & Invisalign).
Services: Scaling & Polishing (45m, RM 160), Laser Teeth Whitening (90m, RM 680), Invisalign Consultation (30m, RM 100).
Deposit: RM 50 via DuitNow QR.`,
      };

      const context = SHOP_CONTEXT[industry] || SHOP_CONTEXT.salon;
      const systemPrompt = `You are the friendly, super-accurate 24/7 WhatsApp AI Receptionist for this Malaysian local business.
${context}

STRICT RULES:
1. ALWAYS answer the user's EXACT question accurately and naturally in the SAME language they used (Korean, English, Malay, or Chinese). Never ignore their question or invent a booking if they didn't ask to book!
2. Keep replies concise, warm, and WhatsApp-friendly (2-4 short lines).
3. ONLY if the user explicitly confirms/requests a specific appointment booking (with a service or time), append this hidden tag at the very end:
[BOOKING:{"customer":"Guest","service":"Service Name","staff":"Staff Name","time":"3:00 PM","priceRM":320}]
4. ONLY if the user says they paid/sent a deposit or DuitNow receipt, append:
[DEPOSIT_PAID]
5. ONLY if the user asks a complex medical/safety/damage/refund question (e.g. heavily bleached hair perm, pregnancy massage, bleeding tooth, refund), politely say a senior specialist will reply shortly and append:
[HANDOFF:brief reason]`;

      const contents = [
        ...history.slice(-8).map((m) => ({
          role: m.sender === 'customer' ? 'user' : 'model',
          parts: [{ text: m.text }],
        })),
        { role: 'user', parts: [{ text: message }] },
      ];

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const gRes = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 450 },
        }),
      });

      const gData = await gRes.json();
      let rawText = gData?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!rawText) {
        return new Response(JSON.stringify({ error: 'AI unavailable' }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      let booking = null;
      let depositVerified = false;
      let handoffReason = null;

      const bMatch = rawText.match(/\[BOOKING:(\{[\s\S]*?\})\]/);
      if (bMatch) {
        try {
          booking = JSON.parse(bMatch[1]);
        } catch {}
        rawText = rawText.replace(bMatch[0], '').trim();
      }
      if (rawText.includes('[DEPOSIT_PAID]')) {
        depositVerified = true;
        rawText = rawText.replace('[DEPOSIT_PAID]', '').trim();
      }
      const hMatch = rawText.match(/\[HANDOFF:([^\]]+)\]/);
      if (hMatch) {
        handoffReason = hMatch[1].trim();
        rawText = rawText.replace(hMatch[0], '').trim();
      }

      return new Response(
        JSON.stringify({ reply: rawText, booking, depositVerified, handoffReason }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};
