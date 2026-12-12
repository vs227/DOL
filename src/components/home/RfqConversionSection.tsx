"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const quickSpices = [
  "Turmeric (4.0% / 4.5%+ Curcumin)",
  "Red Chilli (Guntur / Byadgi)",
  "Black Pepper (Malabar)",
  "Cumin Seeds (Unjha)",
  "Coriander Seeds",
  "Dry Ginger",
  "Green Cardamom",
  "Cinnamon / Cloves",
];

export function RfqConversionSection() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [product, setProduct] = useState("Turmeric");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Submit form / redirect to rfq with values
    const params = new URLSearchParams({
      name,
      company,
      email,
      country,
      product,
      quantity,
      message,
    });
    router.push(`/rfq?${params.toString()}`);
  };

  return (
    <section id="enquire" className="bg-ivory text-charcoal py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="bg-forest text-ivory p-8 sm:p-12 lg:p-16 border border-gold/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Callout */}
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Commercial Enquiry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory leading-[1.08]">
                Let&apos;s Discuss Your Requirements.
              </h2>
              <p className="text-sm text-ivory/75 leading-relaxed">
                Tell us what you are looking for. Our trade desk will coordinate product details, samples and commercial quotations.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-2 bg-gold text-forest-deep px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors"
                >
                  <span>Request a Quote</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-ivory/30 text-ivory px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:border-gold hover:text-gold transition-colors"
                >
                  <span>Contact Trade Desk</span>
                </Link>
              </div>
            </div>

            {/* Right Simple Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 space-y-4 bg-forest-deep/75 border border-ivory/15 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Company *
                  </label>
                  <input
                    required
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Business Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Country *
                  </label>
                  <input
                    required
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Product of Interest
                  </label>
                  <select
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory focus:outline-none focus:border-gold"
                  >
                    <option value="Turmeric">Turmeric</option>
                    <option value="Red Chilli">Red Chilli</option>
                    <option value="Black Pepper">Black Pepper</option>
                    <option value="Cumin">Cumin</option>
                    <option value="Coriander">Coriander</option>
                    <option value="Cardamom">Cardamom</option>
                    <option value="Ginger">Ginger</option>
                    <option value="Other / Multiple">Other / Multiple Spices</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                    Estimated Quantity (Optional)
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 5 MT, 1 FCL"
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-1">
                  Requirements or Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your product requirements..."
                  className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-2.5 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gold text-forest-deep px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors cursor-pointer"
              >
                <span>Submit Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
