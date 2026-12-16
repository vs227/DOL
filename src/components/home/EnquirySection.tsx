"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Mail,
  MessageSquare,
  Phone,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { activeOnionConfig } from "@/config/products";
import { Reveal } from "@/components/ui/Reveal";

export function EnquirySection() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("Nashik Red Onion");

  const [showAdditional, setShowAdditional] = useState(false);
  const [size, setSize] = useState("45mm+");
  const [quantityMt, setQuantityMt] = useState("");
  const [packing, setPacking] = useState("20 kg Mesh Bag");
  const [destinationPort, setDestinationPort] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildEnquiryText = () => {
    const lines = [
      "DECCAN ORIGIN — ONION EXPORT ENQUIRY",
      "--------------------------------------",
      `Name: ${name.trim()}`,
      company.trim() ? `Company Name: ${company.trim()}` : null,
      `Country: ${country.trim()}`,
      `Email: ${email.trim()}`,
      `WhatsApp / Contact: ${phone.trim()}`,
      `Required Onion Grade: ${grade}`,
      size ? `Size: ${size}` : null,
      quantityMt.trim() ? `Quantity (MT): ${quantityMt.trim()}` : null,
      packing ? `Packing Requirement: ${packing}` : null,
      destinationPort.trim()
        ? `Destination Port: ${destinationPort.trim()}`
        : null,
      additionalNotes.trim()
        ? `Additional Requirements: ${additionalNotes.trim()}`
        : null,
    ].filter(Boolean);

    return lines.join("\n");
  };

  const validateRequired = () => {
    if (
      !name.trim() ||
      !country.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !grade.trim()
    ) {
      setErrorMsg(
        "Please complete the required fields: Name, Country, Email, WhatsApp / Contact Number, and Required Onion Grade."
      );
      return false;
    }
    setErrorMsg("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck) return;
    if (!validateRequired()) return;

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
      "f84a4b50-f12b-41a9-a148-347a5788054a";
    if (!accessKey) {
      setErrorMsg(
        "Form submission key is not configured. Please use WhatsApp or Email below."
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Deccan Origin RFQ: ${grade} (${country.trim()})`,
          from_name: name.trim(),
          replyto: email.trim(),
          name: name.trim(),
          company: company.trim() || "Not specified",
          country: country.trim(),
          email: email.trim(),
          phone: phone.trim(),
          onion_grade: grade,
          size: showAdditional ? size : "Standard / Not specified",
          quantity_mt: quantityMt.trim() || "Not specified",
          packing: showAdditional ? packing : "Not specified",
          destination_port: destinationPort.trim() || "Not specified",
          additional_requirements: additionalNotes.trim() || "None",
          botcheck,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          result.message ||
            "Unable to submit enquiry right now. Please try WhatsApp or direct Email."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while submitting enquiry. Please check your connection or use WhatsApp / Email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppEnquiry = () => {
    if (!validateRequired()) return;
    const text = encodeURIComponent(buildEnquiryText());
    window.open(
      `${brandConfig.contact.whatsappHref}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleEmailFallback = () => {
    if (!validateRequired()) return;
    const subject = encodeURIComponent(
      `Onion Export Quote Request — ${grade} (${country.trim()})`
    );
    const body = encodeURIComponent(buildEnquiryText());
    window.location.href = `mailto:${brandConfig.contact.tradeEmail}?subject=${subject}&body=${body}`;
  };

  const handleReset = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setCountry("");
    setEmail("");
    setPhone("");
    setQuantityMt("");
    setDestinationPort("");
    setAdditionalNotes("");
    setErrorMsg("");
  };

  const gradeOptions = [
    "Nashik Red Onion",
    "Fresh Pink Onion",
    ...activeOnionConfig.marketGrades.map((g) => g.gradeName),
    "Other / As per requirement",
  ];

  const packingChoices = [
    "5 kg Mesh Bag",
    "9 kg Mesh Bag",
    "10 kg Mesh Bag",
    "20 kg Mesh Bag",
    "25 kg Jute Bag",
    "Other packing on request",
  ];

  return (
    <section
      id="enquire"
      className="scroll-mt-20 bg-ivory-light text-charcoal py-16 lg:py-24"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Direct Contact */}
          <div id="contact" className="scroll-mt-24 lg:col-span-5">
            <Reveal className="space-y-6">
              <div className="space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-forest leading-tight">
                  Request a Quote
                </h2>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  Share your onion requirements for availability, specifications and export pricing.
                </p>
              </div>

              <div className="border-t border-b border-forest/12 py-6 space-y-3.5 text-sm">
                <a
                  href={`mailto:${brandConfig.contact.tradeEmail}`}
                  className="flex items-center gap-3 text-charcoal hover:text-burgundy transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-burgundy shrink-0" />
                  <span>{brandConfig.contact.tradeEmail}</span>
                </a>
                <a
                  href={brandConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-charcoal hover:text-burgundy transition-colors"
                >
                  <Phone className="w-4 h-4 text-burgundy shrink-0" />
                  <span>{brandConfig.contact.phoneDisplay}</span>
                </a>
                <div className="pt-1">
                  <a
                    href={brandConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-forest text-ivory-light px-4 py-2.5 text-xs font-semibold hover:bg-burgundy transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
                <p className="text-xs text-charcoal-muted pt-1">
                  {brandConfig.contact.headquartersCity},{" "}
                  {brandConfig.contact.headquartersState},{" "}
                  {brandConfig.contact.headquartersCountry} ·{" "}
                  {brandConfig.contact.businessHours}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: B2B Enquiry Form */}
          <Reveal delay={0.06} className="lg:col-span-7">
            {submitted ? (
              <div className="border border-forest/20 bg-ivory p-6 sm:p-10 space-y-4">
                <div className="flex items-center gap-3 text-forest">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-serif text-2xl sm:text-3xl">
                    Enquiry Received
                  </h3>
                </div>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  Thank you, <span className="font-medium text-charcoal">{name}</span>. Your quotation request for{" "}
                  <span className="font-medium text-charcoal">{grade}</span> has been sent to our export desk. We will respond via email or WhatsApp.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 border border-forest/25 text-xs font-medium text-forest hover:border-forest transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                  <a
                    href={brandConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-forest text-ivory-light px-5 py-2.5 text-xs font-semibold hover:bg-burgundy transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Follow up on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-forest/15 bg-ivory p-5 sm:p-8 space-y-4"
              >
                {/* Honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Importer / Trading company"
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-country"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      Country *
                    </label>
                    <input
                      id="rfq-country"
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. UAE, Malaysia, UK"
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="buyer@company.com"
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      WhatsApp / Contact Number *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 / +60 / +91 ..."
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-grade"
                      className="block text-xs font-medium text-forest mb-1.5"
                    >
                      Required Onion Grade *
                    </label>
                    <select
                      id="rfq-grade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                    >
                      {gradeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Expandable Additional Commercial Requirements */}
                <div className="border-t border-forest/12 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAdditional((prev) => !prev)}
                    aria-expanded={showAdditional}
                    className="flex items-center justify-between w-full py-1.5 text-left text-xs font-medium text-forest hover:text-burgundy transition-colors cursor-pointer"
                  >
                    <span>Additional Commercial Requirements (Optional)</span>
                    {showAdditional ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {showAdditional && (
                    <div className="pt-4 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="rfq-size"
                            className="block text-xs font-medium text-forest mb-1.5"
                          >
                            Size
                          </label>
                          <select
                            id="rfq-size"
                            value={size}
                            onChange={(e) => setSize(e.target.value)}
                            className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                          >
                            {activeOnionConfig.sizeOptions.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="rfq-qty"
                            className="block text-xs font-medium text-forest mb-1.5"
                          >
                            Quantity in MT
                          </label>
                          <input
                            id="rfq-qty"
                            type="text"
                            value={quantityMt}
                            onChange={(e) => setQuantityMt(e.target.value)}
                            placeholder="e.g. 28 MT (1 x 40ft Reefer)"
                            className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="rfq-packing"
                            className="block text-xs font-medium text-forest mb-1.5"
                          >
                            Packing Requirement
                          </label>
                          <select
                            id="rfq-packing"
                            value={packing}
                            onChange={(e) => setPacking(e.target.value)}
                            className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                          >
                            {packingChoices.map((p) => (
                              <option key={p} value={p}>
                                {p}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="rfq-port"
                            className="block text-xs font-medium text-forest mb-1.5"
                          >
                            Destination Port
                          </label>
                          <input
                            id="rfq-port"
                            type="text"
                            value={destinationPort}
                            onChange={(e) => setDestinationPort(e.target.value)}
                            placeholder="e.g. Jebel Ali, Port Klang, Rotterdam"
                            className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="rfq-notes"
                          className="block text-xs font-medium text-forest mb-1.5"
                        >
                          Additional Requirements
                        </label>
                        <textarea
                          id="rfq-notes"
                          rows={3}
                          value={additionalNotes}
                          onChange={(e) => setAdditionalNotes(e.target.value)}
                          placeholder="Specify FOB / CFR / CIF terms, container load schedule, or custom bag requirements."
                          className="w-full bg-ivory-light border border-forest/20 px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:border-burgundy"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs text-burgundy bg-burgundy/10 border border-burgundy/25 px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                {/* Primary Web3Forms Submit + Direct WhatsApp / Email */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 bg-burgundy text-ivory-light px-6 py-3 text-xs font-semibold hover:bg-burgundy-deep transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Request a Quote</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="inline-flex items-center gap-2 bg-forest text-ivory-light px-5 py-3 text-xs font-semibold hover:bg-forest-light transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleEmailFallback}
                    className="inline-flex items-center gap-2 border border-forest/25 text-forest px-4 py-3 text-xs font-medium hover:border-forest transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email App</span>
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
