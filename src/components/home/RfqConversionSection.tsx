"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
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
  const [selectedSpices, setSelectedSpices] = useState<string[]>([
    "Turmeric (4.0% / 4.5%+ Curcumin)",
  ]);
  const [formType, setFormType] = useState("Ground Powder");
  const [destinationPort, setDestinationPort] = useState("");

  const toggleSpice = (spice: string) => {
    setSelectedSpices((prev) =>
      prev.includes(spice) ? prev.filter((s) => s !== spice) : [...prev, spice]
    );
  };

  const handleContinueToRfq = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedSpices.length > 0) {
      params.set("spices", selectedSpices.join(","));
    }
    if (formType) params.set("form", formType);
    if (destinationPort.trim()) params.set("port", destinationPort.trim());
    router.push(`/rfq?${params.toString()}`);
  };

  return (
    <section className="bg-ivory text-charcoal py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="bg-forest text-ivory p-8 sm:p-12 lg:p-16 border border-gold/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Callout */}
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Commercial Enquiry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-ivory leading-[1.08]">
                Build Your Bulk{" "}
                <span className="italic text-gold-light">
                  Specification RFQ.
                </span>
              </h2>
              <p className="text-sm text-ivory/75 leading-relaxed">
                Select one or multiple spices to consolidate into a single
                container or palletized quotation request. Specify your target
                chemistry, mesh size, packaging, and destination port worldwide.
              </p>
              <div className="pt-2 space-y-2 text-xs text-ivory/65 font-mono">
                <p>✓ Multi-SKU consolidated quoting</p>
                <p>✓ Unique RFQ reference &amp; instant confirmation</p>
                <p>✓ Target COA &amp; sample dispatch coordination</p>
              </div>
            </div>

            {/* Right Interactive RFQ Pre-Builder */}
            <form
              onSubmit={handleContinueToRfq}
              className="lg:col-span-7 space-y-6 bg-forest-deep/75 border border-ivory/15 p-6 sm:p-8"
            >
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-3">
                  1. Select Spices for Quotation ({selectedSpices.length} selected)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {quickSpices.map((spice) => {
                    const isSelected = selectedSpices.includes(spice);
                    return (
                      <button
                        key={spice}
                        type="button"
                        onClick={() => toggleSpice(spice)}
                        className={cn(
                          "flex items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs border transition-colors cursor-pointer",
                          isSelected
                            ? "bg-gold/15 border-gold text-ivory font-medium"
                            : "bg-transparent border-ivory/20 text-ivory/75 hover:border-ivory/45"
                        )}
                      >
                        <span className="truncate">{spice}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-gold shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="quick-form-type"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-2"
                  >
                    2. Primary Product Form
                  </label>
                  <select
                    id="quick-form-type"
                    value={formType}
                    onChange={(e) => setFormType(e.target.value)}
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-3 text-xs text-ivory focus:outline-none focus:border-gold"
                  >
                    <option value="Whole Spices">Whole Spices</option>
                    <option value="Ground Powder">Ground Powder</option>
                    <option value="Crushed / Flakes">Crushed / Flakes</option>
                    <option value="Granulated">Granulated</option>
                    <option value="Mixed / Multiple Forms">
                      Mixed / Multiple Forms
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quick-dest-port"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-gold mb-2"
                  >
                    3. Destination Country / Port
                  </label>
                  <input
                    id="quick-dest-port"
                    type="text"
                    value={destinationPort}
                    onChange={(e) => setDestinationPort(e.target.value)}
                    placeholder="e.g., Newark, Rotterdam, Jebel Ali, Singapore"
                    className="w-full bg-forest-deep border border-ivory/25 px-3.5 py-3 text-xs text-ivory placeholder:text-ivory/40 focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[11px] text-ivory/55">
                  Next step: specify tonnage (MT), target specs &amp; Incoterms.
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-gold text-forest-deep px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-gold-light transition-colors cursor-pointer shrink-0"
                >
                  <span>Continue to Full RFQ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
