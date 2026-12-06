import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "../common/Container";
import { Button } from "../ui/Button";
import { HomepageContent } from "../../types";

export interface HeroSectionProps {
  content?: Partial<HomepageContent>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  return (
    <section className="bg-[#f7f8fa] text-[#111827] py-16 sm:py-20 lg:py-24 border-b border-[#d8dee6]">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Corporate Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="editorial-eyebrow">
              Genesis Power Equipments Pvt. Ltd.
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111827] leading-[1.12]">
              {content?.hero_heading ||
                "Industrial Power Protection & Precision Voltage Systems"}
            </h1>

            <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed max-w-2xl">
              {content?.hero_subheading ||
                "Engineering reliable online double-conversion UPS systems, high-speed static and servo voltage stabilizers, CVCF converters, and specialized medical imaging power protection for continuous industrial operations."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to={content?.secondary_cta_link || "/request-quote"}>
                <Button
                  variant="editorial"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  {content?.secondary_cta_text || "Request a Quote"}
                </Button>
              </Link>

              <Link to={content?.primary_cta_link || "/products"}>
                <Button variant="editorialOutline" size="lg">
                  {content?.primary_cta_text || "Explore Products"}
                </Button>
              </Link>
            </div>

            {/* Key Capability Highlights */}
            <div className="pt-6 border-t border-[#d8dee6] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#4b5563]">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0" aria-hidden="true" />
                <span>Zero Transfer Time</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0" aria-hidden="true" />
                <span>Sub-Cycle Regulation</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0" aria-hidden="true" />
                <span>Healthcare &amp; Industrial Duty</span>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Genuine Product Photography */}
          <div className="lg:col-span-5">
            <figure className="bg-white border border-[#d8dee6] rounded-[4px] overflow-hidden">
              <div className="aspect-[4/3] bg-white flex items-center justify-center p-6 border-b border-[#eef1f5]">
                <img
                  src="/images/products/industrialups.jpeg"
                  alt="Industrial Online Double-Conversion UPS by Genesis Power Equipments"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <figcaption className="px-5 py-3.5 bg-[#f7f8fa] flex items-center justify-between gap-4 text-xs">
                <span className="font-semibold text-[#111827]">
                  Industrial Online UPS
                </span>
                <Link
                  to="/products/industrial-ups"
                  className="font-medium text-[#0f2137] hover:underline whitespace-nowrap"
                >
                  View Specifications
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
