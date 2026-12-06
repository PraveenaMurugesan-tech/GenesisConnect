import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight, Check } from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Button } from "../components/ui/Button";

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* 1. Page Header & Breadcrumbs */}
      <section className="py-12 sm:py-16 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-6">
            <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
            <span className="text-[#111827] font-semibold">About Us</span>
          </nav>

          <SectionHeader
            badge="Company Overview"
            title="About Genesis Power Equipments Pvt. Ltd."
            subtitle="An established engineering company dedicated to industrial power conditioning, online double-conversion UPS, precision voltage stabilization, and healthcare power resilience."
            className="mb-0"
          />
        </Container>
      </section>

      {/* 2. Company Overview & Core Principles */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#d8dee6]">
        <Container size="lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5 text-[#4b5563] text-base leading-relaxed">
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                Engineering Electrical Resilience for Demanding Applications
              </h2>

              <p>
                <strong className="font-semibold text-[#111827]">Genesis Power Equipments Pvt. Ltd.</strong> specializes in the design, configuration, supply, and servicing of high-reliability power systems. Headquartered at 35, Kempegowda Service Road, Domlur I Stage, Bengaluru, Karnataka 560071, we address complex electrical power quality challenges for manufacturing industries, healthcare facilities, scientific institutions, and commercial infrastructure.
              </p>

              <p>
                Modern electrical environments are vulnerable to voltage sags, chronic brownouts, utility grid switching spikes, and severe harmonic distortion caused by non-linear loads. Our objective is to ensure that critical equipment operates reliably without interruption, thermal stress, or premature component degradation.
              </p>

              <p>
                From compact workstations to high-capacity multi-kilovolt-ampere industrial plants, our systems are engineered for continuous operational duty and tested against rigorous performance benchmarks.
              </p>

              <div className="pt-4 border-t border-[#d8dee6] text-xs sm:text-sm text-[#4b5563]">
                <span className="font-semibold text-[#111827]">Registered Office: </span>
                35, Kempegowda Service Road, Domlur I Stage, Bengaluru, Karnataka 560071, India
              </div>
            </div>

            {/* Right Sidebar: Core Principles */}
            <div className="lg:col-span-5 bg-[#f7f8fa] border border-[#d8dee6] rounded-[4px] p-6 sm:p-8 space-y-6">
              <div className="editorial-eyebrow border-b border-[#d8dee6] pb-3">
                Core Engineering Principles
              </div>

              <div className="space-y-5 text-sm">
                <div className="space-y-1">
                  <div className="font-semibold text-[#111827]">
                    01. Technical Integrity
                  </div>
                  <p className="text-[#4b5563] leading-relaxed">
                    We specify equipment ratings and topologies based on empirical load analysis and measured electrical site profiles.
                  </p>
                </div>

                <div className="space-y-1 pt-4 border-t border-[#d8dee6]">
                  <div className="font-semibold text-[#111827]">
                    02. Mission-Critical Reliability
                  </div>
                  <p className="text-[#4b5563] leading-relaxed">
                    Power continuity for life-critical healthcare diagnostic suites and automated industrial production lines.
                  </p>
                </div>

                <div className="space-y-1 pt-4 border-t border-[#d8dee6]">
                  <div className="font-semibold text-[#111827]">
                    03. Responsive Partnership
                  </div>
                  <p className="text-[#4b5563] leading-relaxed">
                    Direct engineering support from initial specification review through installation, commissioning, and preventive maintenance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Engineering Approach (3-Step Horizontal Strip) */}
      <section className="py-16 sm:py-20 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="lg">
          <SectionHeader
            badge="Methodology"
            title="Our Engineering Approach"
            subtitle="How Genesis designs and delivers power solutions from initial load profiling to ongoing operation."
            align="left"
            className="mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#d8dee6] bg-white">
            <div className="p-6 sm:p-8 border-r border-b border-[#d8dee6] space-y-3">
              <div className="text-xs font-semibold tracking-[0.08em] text-[#6b7280]">01</div>
              <h3 className="font-heading text-lg font-semibold text-[#111827]">
                Load Profiling &amp; Sizing
              </h3>
              <p className="text-sm text-[#4b5563] leading-relaxed">
                We analyze motor inrush multipliers, pulsed diagnostic current draws, non-linear crest factors, and ambient site parameters to prevent undersizing and nuisance tripping.
              </p>
            </div>

            <div className="p-6 sm:p-8 border-r border-b border-[#d8dee6] space-y-3">
              <div className="text-xs font-semibold tracking-[0.08em] text-[#6b7280]">02</div>
              <h3 className="font-heading text-lg font-semibold text-[#111827]">
                Power Electronics Topology
              </h3>
              <p className="text-sm text-[#4b5563] leading-relaxed">
                Implementing true online double conversion, solid-state IGBT PWM switching, and galvanic isolation transformers suited to the electrical noise profile of the site.
              </p>
            </div>

            <div className="p-6 sm:p-8 border-r border-b border-[#d8dee6] space-y-3">
              <div className="text-xs font-semibold tracking-[0.08em] text-[#6b7280]">03</div>
              <h3 className="font-heading text-lg font-semibold text-[#111827]">
                Lifecycle Maintenance
              </h3>
              <p className="text-sm text-[#4b5563] leading-relaxed">
                Structured maintenance agreements, thermal infrared connection audits, battery health diagnostic tracking, and responsive on-site breakdown support.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Domain & Product Expertise */}
      <section className="py-16 sm:py-20 bg-[#0f2137] text-white">
        <Container size="lg">
          <div className="space-y-3 max-w-3xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
              Technical Specialization
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Domain &amp; Product Expertise
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Engineering capability spanning healthcare diagnostic imaging, heavy manufacturing, and power conditioning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="pt-6 border-t border-white/15 space-y-4">
              <div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  Healthcare &amp; Diagnostic Imaging Power
                </h3>
                <span className="text-xs uppercase tracking-[0.06em] text-white/60">
                  CT Scanners, Cath Labs &amp; Ultrasound
                </span>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                High-energy diagnostic medical systems require instantaneous pulse absorption without voltage dips that compromise imaging resolution. Genesis supplies CT Scanner UPS, Cath Laboratory UPS, and specialized Ultrasound EMI filters to protect sensitive imaging suites.
              </p>
              <div className="text-xs text-white/70">
                Focus: Zero Scan Abortion, Medical Isolation, Sub-Cycle Response
              </div>
            </div>

            <div className="pt-6 border-t border-white/15 space-y-4">
              <div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  Industrial &amp; Turnkey Power Systems
                </h3>
                <span className="text-xs uppercase tracking-[0.06em] text-white/60">
                  Continuous Duty Plant Resilience
                </span>
              </div>
              <p className="text-sm text-white/75 leading-relaxed">
                Continuous manufacturing operations, automation cells, and process facilities rely on online industrial UPS and high-speed IGBT static voltage stabilizers designed to operate reliably in high ambient temperatures with heavy harmonic distortion.
              </p>
              <div className="text-xs text-white/70">
                Focus: IGBT Solid State, Servo Controlled, CVCF Conversion
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Quality Assurance & Verification */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#d8dee6]">
        <Container size="lg">
          <div className="space-y-6">
            <SectionHeader
              badge="Quality Protocol"
              title="Quality Assurance &amp; Verification"
              subtitle="Prior to customer dispatch, every unit is subjected to functional safety checks, insulation resistance verification, full-load burn-in testing, and static transfer validation."
              align="left"
              className="mb-0"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#d8dee6] text-sm text-[#4b5563]">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Full-load temperature rise and heat dissipation verification</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Waveform harmonic distortion (THD) oscilloscope testing</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Sub-cycle transient voltage recovery measurement</span>
              </div>
            </div>

            <div className="p-4 bg-[#f7f8fa] border border-[#d8dee6] rounded-[4px] text-xs text-[#4b5563]">
              <strong className="text-[#111827]">Documentation Notice:</strong> Specifications, compliance records, and formal test reports are provided by Genesis Power Equipments Pvt. Ltd. upon project consultation.
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Call To Action */}
      <section className="py-16 sm:py-20 bg-[#f7f8fa]">
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-heading text-2xl font-semibold text-[#111827] tracking-tight">
                Looking for Engineered Power Protection?
              </h3>
              <p className="text-sm sm:text-base text-[#4b5563]">
                Connect directly with our engineering department to discuss equipment specifications, site parameters, or maintenance requirements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link to="/request-quote">
                <Button
                  variant="editorial"
                  size="md"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Request a Quote
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="editorialOutline" size="md">
                  Contact Our Office
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutPage;
