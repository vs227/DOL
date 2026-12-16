import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-ivory text-charcoal py-10 sm:py-16 lg:py-20 border-b border-forest/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-forest">
              About Deccan Origin
            </h2>
          </Reveal>

          <Reveal
            delay={0.06}
            className="lg:col-span-8 space-y-3 sm:space-y-4 text-[13px] sm:text-base text-charcoal-muted leading-relaxed max-w-3xl"
          >
            <p className="text-charcoal font-medium">
              Deccan Origin is an Indian agricultural trading and export business focused on supplying fresh onions to international markets.
            </p>
            <p>
              We work with established sourcing regions in Maharashtra to coordinate onion supply, grading, packing and export shipments according to buyer requirements.
            </p>
            <p>
              Our focus is on product quality, clear communication and long-term business relationships.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
