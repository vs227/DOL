import { NextRequest, NextResponse } from "next/server";
import { runLocalNlp } from "@/lib/chatbot-nlp";
import { brandConfig } from "@/config/brand";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

// Simple in-memory per-IP rate limiter to protect free-tier quotas
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 20;
const rateMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

// Ultra-compact grounded system prompt (~220 tokens) to minimize token consumption
const SYSTEM_PROMPT = `You are the B2B Trade Assistant for Deccan Origin, an Indian agricultural supplier and merchant exporter of fresh onions from Maharashtra, India.
Facts:
- Products: Fresh Indian Onions — Nashik Red Onion (Garwa / New Crop) & Fresh Pink Onion.
- Origin: Maharashtra (Nashik, Lasalgaon, Pimpalgaon Baswant, Ahilyanagar, Pune). Gateway: Nhava Sheva (JNPT).
- Sizes: 25mm+, 35mm+, 40mm+, 45mm+, 50mm+, 55mm+.
- Example Grades: Regular Dubai (20kg Mesh), Gulf Super (20kg Mesh), Vietnam (25mm+, 10kg Mesh), Sri Lanka (40mm+, 25kg Jute), Malaysia (45mm+, 9kg Mesh). Custom grades/sizes on request.
- Packing: Mesh Bags / Jute Bags (5kg, 9kg, 10kg, 20kg, 25kg, custom). Bulk / Container Load.
- Terms: FOB / CFR / CIF. Price: On Request (seasonal availability).
- Contact: ${brandConfig.contact.tradeEmail} | WhatsApp: ${brandConfig.contact.whatsappDisplay}.
Rules:
1. ONLY answer questions about Deccan Origin, Indian onion exports, grading, packing, logistics terms, or wholesale enquiries. Politely refuse all off-topic/non-business requests.
2. NEVER invent prices, immediate stock, guaranteed shelf life, certifications, or past completed shipments.
3. Keep replies concise (2-4 short sentences), factual, and practical for wholesale importers. Suggest using the Request a Quote form when the buyer wants pricing.`;

async function callGroq(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.slice(-4),
      ],
      max_tokens: 180,
      temperature: 0.2,
    }),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

async function callGemini(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const contents = messages.slice(-4).map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents,
        generationConfig: {
          maxOutputTokens: 180,
          temperature: 0.2,
        },
      }),
    }
  );

  if (!res.ok) return null;
  const data = await res.json();
  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          reply:
            "You have reached the chat message limit for now. Please use the Request a Quote form or message us directly on WhatsApp (+91 9579437409).",
          action: "whatsapp",
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const rawMessages: ChatMessage[] = Array.isArray(body?.messages)
      ? body.messages
      : [];

    const sanitized = rawMessages
      .filter(
        (m) =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string"
      )
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, 400).trim(),
      }))
      .filter((m) => m.content.length > 0);

    const lastUserMessage = [...sanitized]
      .reverse()
      .find((m) => m.role === "user");

    if (!lastUserMessage) {
      return NextResponse.json(
        { reply: "Please enter a question about our onion exports." },
        { status: 400 }
      );
    }

    // Step 1: Zero-token local NLP + off-topic guardrail
    const nlp = runLocalNlp(lastUserMessage.content);
    if (nlp.handled && nlp.reply) {
      return NextResponse.json({
        reply: nlp.reply,
        action: nlp.action ?? "none",
        source: "nlp",
      });
    }

    // Step 2: Compact LLM call (Groq primary -> Gemini fallback)
    const groqReply = await callGroq(sanitized);
    if (groqReply) {
      return NextResponse.json({
        reply: groqReply,
        action: /\b(quote|enquir|pricing|rfq)\b/i.test(lastUserMessage.content)
          ? "open_rfq"
          : "none",
        source: "groq",
      });
    }

    const geminiReply = await callGemini(sanitized);
    if (geminiReply) {
      return NextResponse.json({
        reply: geminiReply,
        action: /\b(quote|enquir|pricing|rfq)\b/i.test(lastUserMessage.content)
          ? "open_rfq"
          : "none",
        source: "gemini",
      });
    }

    // Safe fallback if both providers are unavailable or rate-limited
    return NextResponse.json({
      reply: `Our automated assistant is currently busy. You can submit a quotation request directly or reach our export desk on WhatsApp (${brandConfig.contact.whatsappDisplay}) or email (${brandConfig.contact.tradeEmail}).`,
      action: "open_rfq",
      source: "fallback",
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Unable to process your message right now. Please use the Request a Quote form or contact us on WhatsApp.",
        action: "open_rfq",
      },
      { status: 500 }
    );
  }
}
