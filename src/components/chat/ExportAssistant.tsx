"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { activeOnionConfig } from "@/config/products";
import { cn } from "@/lib/utils";

interface UiMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  action?: "open_rfq" | "whatsapp" | "none";
}

const QUICK_PROMPTS = [
  "What grades & sizes?",
  "Packing options?",
  "Maharashtra sourcing?",
  "Request a quote",
];

const INITIAL_MESSAGE: UiMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi there — happy to help with onion varieties, size grading (25mm+ to 55mm+), mesh or jute bag packing, or a quick quote.",
};

export function ExportAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"chat" | "rfq">("chat");
  const [messages, setMessages] = useState<UiMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Dynamic typing animation state
  const [typingMsgId, setTypingMsgId] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");

  // In-chat RFQ state
  const [rfqName, setRfqName] = useState("");
  const [rfqCountry, setRfqCountry] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqPhone, setRfqPhone] = useState("");
  const [rfqGrade, setRfqGrade] = useState("Nashik Red Onion");
  const [rfqSize, setRfqSize] = useState("45mm+");
  const [rfqQty, setRfqQty] = useState("");
  const [rfqPacking, setRfqPacking] = useState("20 kg Mesh Bag");
  const [rfqPort, setRfqPort] = useState("");
  const [rfqSubmitting, setRfqSubmitting] = useState(false);
  const [rfqError, setRfqError] = useState("");
  const [rfqSuccess, setRfqSuccess] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextId = (prefix: string) => `${prefix}-${++msgCounterRef.current}`;

  useEffect(() => {
    if (open && mode === "chat") {
      listEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, typedText, loading, open, mode]);

  // Click outside or press Escape to close
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  const revealReplyWithDynamicTyping = (msg: UiMessage) => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setMessages((prev) => [...prev, msg]);

    if (prefersReducedMotion) {
      setTypingMsgId(null);
      setTypedText("");
      return;
    }

    const fullText = msg.content;
    setTypingMsgId(msg.id);
    setTypedText("");

    let index = 0;
    const step = () => {
      const chunk = fullText[index] === " " ? 1 : Math.random() > 0.45 ? 2 : 1;
      index = Math.min(index + chunk, fullText.length);
      setTypedText(fullText.slice(0, index));

      if (index >= fullText.length) {
        setTypingMsgId(null);
        setTypedText("");
        return;
      }

      const lastChar = fullText[index - 1];
      let delay = 14 + Math.floor(Math.random() * 18);
      if (lastChar === "." || lastChar === "?" || lastChar === "!") {
        delay = 140;
      } else if (lastChar === "," || lastChar === ":" || lastChar === ";") {
        delay = 75;
      } else if (lastChar === "—") {
        delay = 90;
      }

      typingTimerRef.current = setTimeout(step, delay);
    };

    typingTimerRef.current = setTimeout(step, 35);
  };

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading || typingMsgId) return;

    const userMsg: UiMessage = {
      id: nextId("u"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages
            .filter((m) => m.id !== "welcome")
            .slice(-6)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();
      const botMsg: UiMessage = {
        id: nextId("a"),
        role: "assistant",
        content:
          data.reply ||
          "Please share your onion requirement or use the Quick Quote tab to send an enquiry.",
        action: data.action ?? "none",
      };
      setLoading(false);
      revealReplyWithDynamicTyping(botMsg);
    } catch {
      setLoading(false);
      revealReplyWithDynamicTyping({
        id: nextId("err"),
        role: "assistant",
        content:
          "Connection error. You can send your enquiry directly via Quick Quote or WhatsApp.",
        action: "open_rfq",
      });
    }
  };

  const handleInChatRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !rfqName.trim() ||
      !rfqCountry.trim() ||
      !rfqEmail.trim() ||
      !rfqPhone.trim()
    ) {
      setRfqError("Please fill Name, Country, Email, and WhatsApp / Phone.");
      return;
    }

    setRfqError("");
    setRfqSubmitting(true);

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      "f84a4b50-f12b-41a9-a148-347a5788054a";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Onion Export Quote: ${rfqGrade} (${rfqCountry.trim()})`,
          from_name: rfqName.trim(),
          replyto: rfqEmail.trim(),
          name: rfqName.trim(),
          country: rfqCountry.trim(),
          email: rfqEmail.trim(),
          phone: rfqPhone.trim(),
          onion_grade: rfqGrade,
          size: rfqSize,
          quantity_mt: rfqQty.trim() || "Not specified",
          packing: rfqPacking,
          destination_port: rfqPort.trim() || "Not specified",
          source: "Export Desk Chatbox",
        }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setRfqSuccess(true);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId("rfq-ok"),
            role: "assistant",
            content: `Thanks, ${rfqName.trim()}. We received your enquiry for ${rfqGrade} (${rfqSize}, ${rfqPacking}) and will get back to you soon.`,
            action: "whatsapp",
          },
        ]);
      } else {
        setRfqError(
          result.message || "Unable to submit right now. Try WhatsApp below."
        );
      }
    } catch {
      setRfqError("Network error. Please try again or use WhatsApp.");
    } finally {
      setRfqSubmitting(false);
    }
  };

  return (
    <div
      ref={panelRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50"
    >
      <AnimatePresence mode="wait">
        {/* Clean, Restrained Toggle Button (No Logo) */}
        {!open ? (
          <motion.button
            key="launcher"
            type="button"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setOpen(true)}
            aria-label="Open Onion Export Desk"
            className="inline-flex items-center gap-2 bg-forest text-ivory-light px-3.5 py-2.5 sm:px-4 sm:py-3 text-[11px] sm:text-xs font-semibold tracking-[0.03em] shadow-lg border border-ivory-light/15 hover:bg-burgundy transition-colors cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Export Desk</span>
          </motion.button>
        ) : (
          /* Clean Editorial Chatbox */
          <motion.div
            key="panel"
            role="dialog"
            aria-label="Onion Export Desk"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="w-[calc(100vw-1.5rem)] sm:w-[390px] h-[460px] sm:h-[540px] max-h-[78dvh] flex flex-col bg-ivory-light text-charcoal border border-forest/20 shadow-2xl origin-bottom-right"
          >
            {/* Simple Human Header (No Company Name, No Online Dot, No Logo) */}
            <div className="bg-forest text-ivory-light px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <p className="text-sm font-medium tracking-[0.01em] text-ivory-light">
                Onion Export Desk
              </p>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMode("chat")}
                  className={cn(
                    "px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                    mode === "chat"
                      ? "bg-ivory-light text-forest"
                      : "text-ivory-light/80 hover:text-ivory-light"
                  )}
                >
                  Chat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("rfq");
                    setRfqSuccess(false);
                  }}
                  className={cn(
                    "px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                    mode === "rfq"
                      ? "bg-burgundy text-ivory-light"
                      : "text-ivory-light/80 hover:text-ivory-light"
                  )}
                >
                  Quick Quote
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Export Desk"
                  className="p-1 text-ivory-light/80 hover:text-ivory-light ml-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              {mode === "chat" ? (
                <motion.div
                  key="chat-mode"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex-1 min-h-0 flex flex-col"
                >
                  {/* Scrollable Chat History */}
                  <div
                    data-lenis-prevent
                    className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 bg-ivory/65"
                  >
                    {messages.map((msg) => {
                      const isCurrentlyTyping = msg.id === typingMsgId;
                      const displayContent = isCurrentlyTyping
                        ? typedText
                        : msg.content;

                      return (
                        <motion.div
                          key={msg.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.18 }}
                          className={cn(
                            "flex flex-col max-w-[88%] space-y-1.5",
                            msg.role === "user"
                              ? "ml-auto items-end"
                              : "items-start"
                          )}
                        >
                          <div
                            className={cn(
                              "px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line",
                              msg.role === "user"
                                ? "bg-forest text-ivory-light"
                                : "bg-ivory-light border border-forest/15 text-charcoal"
                            )}
                          >
                            {displayContent}
                            {isCurrentlyTyping && (
                              <span
                                aria-hidden="true"
                                className="inline-block w-1.5 h-3.5 bg-burgundy/80 ml-0.5 align-middle animate-pulse"
                              />
                            )}
                          </div>

                          {!isCurrentlyTyping &&
                            msg.role === "assistant" &&
                            msg.action === "open_rfq" && (
                              <button
                                type="button"
                                onClick={() => {
                                  setMode("rfq");
                                  setRfqSuccess(false);
                                }}
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-burgundy hover:text-forest transition-colors cursor-pointer"
                              >
                                <FileText className="w-3 h-3" />
                                <span>Open Quick Quote Form →</span>
                              </button>
                            )}

                          {!isCurrentlyTyping &&
                            msg.role === "assistant" &&
                            msg.action === "whatsapp" && (
                              <a
                                href={brandConfig.contact.whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-forest hover:text-burgundy transition-colors"
                              >
                                <MessageSquare className="w-3 h-3" />
                                <span>Continue on WhatsApp →</span>
                              </a>
                            )}
                        </motion.div>
                      );
                    })}

                    {/* 3-Dot Typing Indicator */}
                    {loading && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-1.5 bg-ivory-light border border-forest/15 px-3.5 py-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-forest/60 animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-forest/60 animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-forest/60 animate-bounce [animation-delay:300ms]" />
                      </motion.div>
                    )}

                    <div ref={listEndRef} />
                  </div>

                  {/* Quick Prompt Chips */}
                  <div className="px-3 py-2 border-t border-forest/10 bg-ivory-light flex flex-wrap gap-1.5 shrink-0">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={loading || Boolean(typingMsgId)}
                        onClick={() => {
                          if (q === "Request a quote") {
                            setMode("rfq");
                            setRfqSuccess(false);
                          } else {
                            sendMessage(q);
                          }
                        }}
                        className="px-2.5 py-1 text-[11px] border border-forest/15 bg-ivory hover:border-burgundy text-forest transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  {/* Input Bar */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendMessage();
                    }}
                    className="p-3 border-t border-forest/15 bg-ivory-light flex items-center gap-2 shrink-0"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      maxLength={400}
                      placeholder="Ask about grades, sizes, packing..."
                      className="flex-1 bg-ivory border border-forest/20 px-3 py-2 text-xs text-charcoal focus:outline-none focus:border-burgundy"
                    />
                    <button
                      type="submit"
                      disabled={
                        loading || Boolean(typingMsgId) || !input.trim()
                      }
                      aria-label="Send message"
                      className="bg-burgundy text-ivory-light p-2 hover:bg-burgundy-deep transition-colors disabled:opacity-45 cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* QUICK QUOTE TAB */
                <motion.div
                  key="rfq-mode"
                  data-lenis-prevent
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.18 }}
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 bg-ivory/65"
                >
                  {rfqSuccess ? (
                    <div className="py-10 space-y-4 text-center">
                      <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                      <h4 className="font-serif text-xl text-forest">
                        Quote Request Sent
                      </h4>
                      <p className="text-xs text-charcoal-muted leading-relaxed">
                        We received your onion enquiry and will reply shortly.
                      </p>
                      <div className="flex flex-col gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setMode("chat")}
                          className="w-full py-2.5 bg-forest text-ivory-light text-xs font-semibold cursor-pointer hover:bg-forest-light transition-colors"
                        >
                          Back to Chat
                        </button>
                        <a
                          href={brandConfig.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 border border-forest/25 bg-ivory-light text-forest text-xs font-medium hover:border-forest transition-colors"
                        >
                          Follow up on WhatsApp
                        </a>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInChatRfqSubmit} className="space-y-3">
                      <p className="text-xs text-charcoal-muted">
                        Share your requirements for availability and pricing.
                      </p>

                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          value={rfqName}
                          onChange={(e) => setRfqName(e.target.value)}
                          placeholder="Name *"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        />
                        <input
                          type="text"
                          required
                          value={rfqCountry}
                          onChange={(e) => setRfqCountry(e.target.value)}
                          placeholder="Country *"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="email"
                          required
                          value={rfqEmail}
                          onChange={(e) => setRfqEmail(e.target.value)}
                          placeholder="Email *"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        />
                        <input
                          type="tel"
                          required
                          value={rfqPhone}
                          onChange={(e) => setRfqPhone(e.target.value)}
                          placeholder="WhatsApp / Phone *"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <select
                          value={rfqGrade}
                          onChange={(e) => setRfqGrade(e.target.value)}
                          aria-label="Required Onion Grade"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        >
                          <option value="Nashik Red Onion">
                            Nashik Red Onion
                          </option>
                          <option value="Fresh Pink Onion">
                            Fresh Pink Onion
                          </option>
                          {activeOnionConfig.marketGrades.map((g) => (
                            <option key={g.id} value={g.gradeName}>
                              {g.gradeName}
                            </option>
                          ))}
                        </select>
                        <select
                          value={rfqSize}
                          onChange={(e) => setRfqSize(e.target.value)}
                          aria-label="Size"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        >
                          {activeOnionConfig.sizeOptions.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <select
                          value={rfqPacking}
                          onChange={(e) => setRfqPacking(e.target.value)}
                          aria-label="Packing"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        >
                          <option value="5 kg Mesh Bag">5 kg Mesh Bag</option>
                          <option value="9 kg Mesh Bag">9 kg Mesh Bag</option>
                          <option value="10 kg Mesh Bag">
                            10 kg Mesh Bag
                          </option>
                          <option value="20 kg Mesh Bag">
                            20 kg Mesh Bag
                          </option>
                          <option value="25 kg Jute Bag">
                            25 kg Jute Bag
                          </option>
                        </select>
                        <input
                          type="text"
                          value={rfqQty}
                          onChange={(e) => setRfqQty(e.target.value)}
                          placeholder="Quantity (MT)"
                          className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                        />
                      </div>

                      <input
                        type="text"
                        value={rfqPort}
                        onChange={(e) => setRfqPort(e.target.value)}
                        placeholder="Destination Port (optional)"
                        className="w-full bg-ivory-light border border-forest/20 px-2.5 py-2 text-xs focus:outline-none focus:border-burgundy"
                      />

                      {rfqError && (
                        <p className="text-[11px] text-burgundy">{rfqError}</p>
                      )}

                      <button
                        type="submit"
                        disabled={rfqSubmitting}
                        className="w-full py-2.5 bg-burgundy text-ivory-light text-xs font-semibold hover:bg-burgundy-deep transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {rfqSubmitting
                          ? "Submitting..."
                          : "Submit Quote Request"}
                      </button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
