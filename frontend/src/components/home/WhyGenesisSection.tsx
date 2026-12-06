import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";

export const WhyGenesisSection: React.FC = () => {
  const capabilities = [
    {
      title: "Engineering-Focused Solutions",
      description:
        "We evaluate power quality, inrush current characteristics, harmonic loads, and facility constraints to configure systems suited to your electrical environment.",
    },
    {
      title: "Healthcare Diagnostic Power",
      description:
        "Experience safeguarding pulsed medical imaging equipment including CT scanners, Cath Labs, and ultrasound systems where voltage stability is essential.",
    },
    {
      title: "Custom Technical Configurations",
      description:
        "Accommodation for non-standard input voltages, battery runtime requirements, weatherized enclosures, and maintenance bypass switchgear.",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "Equipment undergoes functional safety verification, dielectric inspection, and full-load validation prior to site commissioning.",
    },
    {
      title: "Core Power Electronics Range",
      description:
        "Domain focus across online double-conversion UPS, IGBT static voltage stabilizers, servo stabilizers, and CVCF frequency converters.",
    },
    {
      title: "Dedicated Lifecycle Support",
      description:
        "After-sales field service, structured Annual Maintenance Contracts (AMC), genuine replacement components, and breakdown response.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-[#0f2137] text-white">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Section Heading & Context */}
          <div className="lg:col-span-4 space-y-5">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
              Engineering Standards
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-snug">
              Engineered Reliability &amp; Domain Capability
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Our engineering approach is grounded in empirical load profiling, disciplined testing, and direct technical collaboration with client teams.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
              >
                <span>Read About Genesis</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Hairline-Divided Capability List */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {capabilities.map((item, idx) => (
              <div
                key={idx}
                className="pt-5 border-t border-white/15 space-y-2"
              >
                <h3 className="font-heading text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default WhyGenesisSection;
