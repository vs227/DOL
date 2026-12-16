import { brandConfig } from "@/config/brand";
import { activeOnionConfig } from "@/config/products";

export interface LocalNlpResult {
  handled: boolean;
  reply?: string;
  action?: "open_rfq" | "whatsapp" | "none";
  offTopic?: boolean;
}

const BUSINESS_KEYWORDS = [
  "onion",
  "onions",
  "nashik",
  "garwa",
  "red",
  "pink",
  "lasalgaon",
  "pimpalgaon",
  "pune",
  "ahilyanagar",
  "ahmednagar",
  "maharashtra",
  "india",
  "nhava",
  "jnpt",
  "export",
  "import",
  "supplier",
  "exporter",
  "grade",
  "grades",
  "size",
  "sizes",
  "25mm",
  "35mm",
  "40mm",
  "45mm",
  "50mm",
  "55mm",
  "dubai",
  "gulf",
  "vietnam",
  "sri lanka",
  "malaysia",
  "uae",
  "oman",
  "qatar",
  "saudi",
  "kuwait",
  "bahrain",
  "singapore",
  "bangladesh",
  "africa",
  "europe",
  "america",
  "oceania",
  "pack",
  "packing",
  "packaging",
  "mesh",
  "jute",
  "bag",
  "bags",
  "kg",
  "container",
  "reefer",
  "bulk",
  "mt",
  "ton",
  "tons",
  "fob",
  "cfr",
  "cif",
  "quote",
  "quotation",
  "rfq",
  "price",
  "rate",
  "cost",
  "enquir",
  "inquiry",
  "buy",
  "order",
  "crop",
  "harvest",
  "quality",
  "inspection",
  "sorting",
  "contact",
  "whatsapp",
  "email",
  "phone",
  "call",
  "deccan",
  "ship",
  "shipment",
  "port",
  "supply",
  "wholesale",
  "trader",
  "distributor",
  "moq",
  "availability",
  "available",
  "hello",
  "hi",
  "hey",
  "greetings",
  "good morning",
  "good afternoon",
  "good evening",
  "thanks",
  "thank you",
];

const OFF_TOPIC_PATTERNS = [
  /\b(joke|poem|story|song|rap|lyrics|game|chess|cricket|football|movie|netflix|anime)\b/i,
  /\b(python|javascript|react|code|html|css|sql|algorithm|homework|essay)\b/i,
  /\b(president|prime minister|election|politics|crypto|bitcoin|stock market)\b/i,
  /\b(recipe|cook|biryani|pizza|burger|horoscope|astrology|girlfriend|boyfriend)\b/i,
];

/**
 * Lightweight zero-token NLP intent router & guardrail.
 * Handles common trade queries and rejects clear off-topic prompts
 * before any LLM tokens are spent.
 */
export function runLocalNlp(rawMessage: string): LocalNlpResult {
  const msg = rawMessage.trim().toLowerCase();

  if (!msg) {
    return {
      handled: true,
      reply:
        "Please share your onion requirement or question—such as varieties, sizes, packing, or a quote request.",
    };
  }

  // 1. Explicit off-topic guardrail (0 LLM tokens)
  const hasOffTopic = OFF_TOPIC_PATTERNS.some((rx) => rx.test(msg));
  const hasBusinessWord = BUSINESS_KEYWORDS.some((kw) => msg.includes(kw));

  if (hasOffTopic && !hasBusinessWord) {
    return {
      handled: true,
      offTopic: true,
      reply:
        "I am Deccan Origin's trade assistant and can only help with fresh Indian onion exports—varieties, size grading, packing, Maharashtra sourcing, and wholesale quote requests.",
    };
  }

  // 2. Simple greeting
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!.\s]*$/i.test(msg)) {
    return {
      handled: true,
      reply:
        "Hello! Welcome to Deccan Origin. Ask me about our Nashik Red and Fresh Pink onions, size grades (25mm+ to 55mm+), mesh/jute bag packing, or start a quote request right here.",
    };
  }

  // 3. Direct Quote / RFQ intent
  if (
    /\b(quote|quotation|rfq|enquire|enquiry|inquiry|place order|buy)\b/i.test(
      msg
    ) &&
    msg.length < 70
  ) {
    return {
      handled: true,
      action: "open_rfq",
      reply:
        "I can help you submit a quote request directly here. Please fill in the quick enquiry form below (or share your required grade, size, packing, quantity in MT, and destination port).",
    };
  }

  // 4. Direct Contact / WhatsApp / Email
  if (/^(contact|whatsapp|email|phone|call|number)[?!.\s]*$/i.test(msg)) {
    return {
      handled: true,
      action: "whatsapp",
      reply: `You can reach our export desk directly on WhatsApp at ${brandConfig.contact.whatsappDisplay} or by email at ${brandConfig.contact.tradeEmail}.`,
    };
  }

  // 5. Sizes & Grades quick lookup
  if (
    /^(what\s+)?(grades?|sizes?|onion grades?|grades?\s*(&|and)\s*sizes?)[?!.\s]*$/i.test(
      msg
    )
  ) {
    const gradesList = activeOnionConfig.marketGrades
      .map((g) => `${g.gradeName} (${g.size}, ${g.packing})`)
      .join("; ");
    return {
      handled: true,
      reply: `We supply Nashik Red and Fresh Pink onions across 25mm+, 35mm+, 40mm+, 45mm+, 50mm+, and 55mm+ sizes. Example configurations: ${gradesList}. Other sizes and grades can be arranged as per buyer requirements.`,
    };
  }

  // 6. Packing quick lookup
  if (/^(what\s+)?(packing|packaging|bags?|bag weight)(\s+options?)?[?!.\s]*$/i.test(msg)) {
    return {
      handled: true,
      reply: `We supply onions in Mesh Bag Packing and Jute Bag Packing across common weights: ${activeOnionConfig.bagWeightOptions.join(", ")}. Packing is arranged for bulk supply and container loads as per buyer requirements.`,
    };
  }

  // 7. Sourcing quick lookup
  if (/^(maharashtra\s+)?(sourcing|origin|where|maharashtra|nashik)[?!.\s]*$/i.test(msg)) {
    return {
      handled: true,
      reply:
        "We source fresh onions from established growing regions in Maharashtra—including Nashik, Lasalgaon, Pimpalgaon Baswant, Ahilyanagar (Ahmednagar), and Pune—with export shipments routed via Nhava Sheva (JNPT) subject to seasonal crop availability.",
    };
  }

  // 8. If message is short and contains zero business keywords, block before LLM
  if (!hasBusinessWord && msg.split(/\s+/).length >= 3) {
    return {
      handled: true,
      offTopic: true,
      reply:
        "I can only assist with Deccan Origin's fresh Indian onion export business (varieties, sizes, packing, Maharashtra sourcing, FOB/CFR/CIF terms, and wholesale enquiries).",
    };
  }

  // Otherwise pass to compact LLM handler
  return { handled: false };
}
