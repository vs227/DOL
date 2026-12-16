"use client";

import Image from "next/image";
import { activeOnionConfig } from "@/config/products";
import { Reveal } from "@/components/ui/Reveal";
import { HashLink } from "@/components/ui/HashLink";

export function OnionProductsSection() {
  const product = activeOnionConfig;

  return (
    <section
      id="products"
      className="scroll-mt-20 bg-ivory-light text-charcoal py-10 sm:py-16 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 space-y-9 sm:space-y-14 lg:space-y-18">
        {/* Section Header */}
        <Reveal className="max-w-2xl space-y-2 sm:space-y-3">
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] font-normal text-forest leading-tight">
            {product.sectionHeading}
          </h2>
          <p className="text-[13px] sm:text-base text-charcoal-muted leading-relaxed">
            {product.sectionDescription}
          </p>
        </Reveal>

        {/* Varieties Showcase — Clean Photographic Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {product.varieties.map((variety, index) => (
            <Reveal
              key={variety.id}
              delay={index * 0.06}
              className="group space-y-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory-warm">
                <Image
                  src={variety.image}
                  alt={variety.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="space-y-1.5 pt-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-3xl text-forest">
                    {variety.name}
                  </h3>
                  <span className="text-[11px] sm:text-xs font-medium text-burgundy">
                    {variety.tradeTerms}
                  </span>
                </div>
                <p className="text-[13px] sm:text-sm text-charcoal-muted leading-relaxed">
                  {variety.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Commercial Specifications & Market Grades */}
        <div className="pt-4 border-t border-forest/12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-start">
          {/* Commercial Specifications */}
          <Reveal className="lg:col-span-6 space-y-3 sm:space-y-4">
            <h3 className="font-serif text-xl sm:text-3xl text-forest">
              Commercial Specifications
            </h3>

            <dl className="divide-y divide-forest/10 border-t border-b border-forest/12 text-[13px] sm:text-sm">
              {product.specifications.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 grid grid-cols-12 gap-3 items-baseline"
                >
                  <dt className="col-span-5 sm:col-span-4 font-medium text-forest">
                    {row.label}
                  </dt>
                  <dd className="col-span-7 sm:col-span-8 text-charcoal-muted">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-xs text-charcoal-muted">
              {product.specificationNote}
            </p>
          </Reveal>

          {/* Onion Grades & Packing */}
          <Reveal delay={0.08} className="lg:col-span-6 space-y-3 sm:space-y-4">
            <h3 className="font-serif text-xl sm:text-3xl text-forest">
              {product.gradesSectionHeading}
            </h3>

            <div className="overflow-x-auto border-t border-b border-forest/12">
              <table className="w-full text-left border-collapse text-[13px] sm:text-sm">
                <thead>
                  <tr className="border-b border-forest/15 text-xs text-charcoal-muted">
                    <th className="py-3 pr-4 font-semibold text-forest">
                      Market / Trade Grade
                    </th>
                    <th className="py-3 px-3 font-semibold text-forest">
                      Size
                    </th>
                    <th className="py-3 pl-3 font-semibold text-forest">
                      Packing
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-forest/10">
                  {product.marketGrades.map((grade) => (
                    <tr key={grade.id}>
                      <td className="py-3 pr-4 font-medium text-forest">
                        {grade.gradeName}
                      </td>
                      <td className="py-3 px-3 text-charcoal-muted whitespace-nowrap">
                        {grade.size}
                      </td>
                      <td className="py-3 pl-3 text-charcoal-muted whitespace-nowrap">
                        {grade.packing}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-charcoal-muted leading-relaxed">
              {product.marketGradesNote}
            </p>

            <div className="pt-1">
              <HashLink
                href="/#enquire"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-burgundy hover:text-forest transition-colors"
              >
                <span>Request quotation for specific grade &amp; packing</span>
                <span aria-hidden="true">→</span>
              </HashLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
