import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export const CompanyIntroSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-[#d8dee6]">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Section Heading & Headquarters Anchor */}
          <div className="lg:col-span-4 space-y-5">
            <SectionHeader
              badge="Company Overview"
              title="Power Protection Engineered for Critical Operations"
              align="left"
            />
            <div className="pt-4 border-t border-[#d8dee6] text-xs text-[#6b7280] space-y-1">
              <div className="font-semibold text-[#111827]">
                Genesis Power Equipments Pvt. Ltd.
              </div>
              <div>
                35, Kempegowda Service Road, Domlur I Stage, Bengaluru, Karnataka 560071
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Narrative & Hairline-Divided Principles */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 text-[#4b5563] text-base leading-relaxed">
              <p>
                Modern industrial machinery, automated process plants, and sensitive medical imaging systems require power that is uninterrupted and free from voltage fluctuations, harmonic distortion, and transient surges.
              </p>
              <p>
                At Genesis Power Equipments, our engineering approach centers on understanding specific site electrical constraints and load dynamics. We configure online double-conversion UPS, solid-state IGBT stabilizers, servo voltage stabilizers, and custom distribution panels for dependable protection and extended equipment service life.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#d8dee6]">
              <div className="space-y-1.5">
                <h3 className="font-heading text-sm font-semibold text-[#111827]">
                  Application-Specific Sizing
                </h3>
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  Configured for inductive motor loads, pulsed medical X-ray tubes, and continuous data systems.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-sm font-semibold text-[#111827]">
                  Healthcare &amp; Industrial Duty
                </h3>
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  Built for CT scanners, Cath Labs, ultrasound suites, and continuous 24/7 manufacturing lines.
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-sm font-semibold text-[#111827]">
                  Full-Load Validation
                </h3>
                <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                  Every unit undergoes multi-step inspection and load validation prior to site commissioning.
                </p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f2137] hover:underline"
              >
                <span>About Genesis Power Equipments</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CompanyIntroSection;
