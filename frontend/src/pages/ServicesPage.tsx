import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ArrowRight, Check } from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Button } from "../components/ui/Button";
import { getAllServices, DetailedService } from "../data/services";

export const ServicesPage: React.FC = () => {
  const services = getAllServices();

  return (
    <div className="bg-white">
      {/* 1. Page Header & Breadcrumbs */}
      <section className="py-12 sm:py-16 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-6">
            <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
            <span className="text-[#111827] font-semibold">Services</span>
          </nav>

          <SectionHeader
            badge="Engineering Lifecycle"
            title="Industrial Power Engineering & Maintenance"
            subtitle="Lifecycle support for power conditioning equipment, online UPS systems, and industrial voltage stabilizers."
            className="mb-0"
          />
        </Container>
      </section>

      {/* 2. Hairline-Divided Horizontal Service Sections */}
      <section className="py-12 sm:py-16">
        <Container size="lg">
          <div className="divide-y divide-[#d8dee6] border-t border-b border-[#d8dee6]">
            {services.map((service: DetailedService, index: number) => (
              <article key={service.id} className="py-10 sm:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Overview Column */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="text-xs font-semibold tracking-[0.08em] text-[#6b7280]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#111827] tracking-tight">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#4b5563] font-medium leading-relaxed">
                      {service.tagline}
                    </p>
                    <div className="pt-4 border-t border-[#eef1f5]">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280] mb-1">
                        Target Deployment
                      </div>
                      <p className="text-xs sm:text-sm text-[#4b5563] leading-relaxed">
                        {service.ideal_for}
                      </p>
                    </div>
                  </div>

                  {/* Right Details Column: Description, Scope, Deliverables & Actions */}
                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6b7280] mb-2">
                        Service Description
                      </h3>
                      <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#eef1f5]">
                      {/* Scope of Work */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#111827]">
                          Scope of Engineering Inspection
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#4b5563]">
                          {service.scope_points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Deliverables */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#111827]">
                          Client Deliverables &amp; Records
                        </h4>
                        <ul className="space-y-2 text-xs sm:text-sm text-[#4b5563]">
                          {service.deliverables.map((deliv, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-0.5" aria-hidden="true" />
                              <span>{deliv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 border-t border-[#eef1f5] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#6b7280]">
                        Executed by Genesis field engineers.
                      </span>

                      <div className="flex flex-wrap gap-3">
                        <Link to={`/request-quote?service=${service.slug}`}>
                          <Button
                            variant="editorial"
                            size="sm"
                            rightIcon={<ChevronRight className="w-3.5 h-3.5" />}
                            className="text-xs"
                          >
                            Request Service Quotation
                          </Button>
                        </Link>
                        <Link to="/contact">
                          <Button variant="editorialOutline" size="sm" className="text-xs">
                            Inquire Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Service Delivery Methodology */}
      <section className="bg-[#0f2137] text-white py-16 sm:py-20">
        <Container size="lg">
          <div className="space-y-3 max-w-3xl mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
              Engineering Process
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Our Service Delivery Methodology
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              How Genesis approaches technical inspections, emergency breakdown restoration, and scheduled maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <div className="text-xs font-semibold tracking-[0.08em] text-white/60">01</div>
              <h3 className="font-heading text-base font-semibold text-white">
                Site &amp; Load Assessment
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Evaluation of electrical single-line diagrams, load profile charts, harmonic distortion levels, and physical room conditions.
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <div className="text-xs font-semibold tracking-[0.08em] text-white/60">02</div>
              <h3 className="font-heading text-base font-semibold text-white">
                Technical Sizing &amp; Proposal
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Clear technical proposals detailing scope of work, frequency of preventive visits, response windows, and spare parts coverage.
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <div className="text-xs font-semibold tracking-[0.08em] text-white/60">03</div>
              <h3 className="font-heading text-base font-semibold text-white">
                Scheduled Maintenance Execution
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Disciplined execution of scheduled health checks, infrared thermography, battery discharge profiling, and terminal torquing.
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-2.5">
              <div className="text-xs font-semibold tracking-[0.08em] text-white/60">04</div>
              <h3 className="font-heading text-base font-semibold text-white">
                Emergency Hotline &amp; Spares
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                Responsive dispatch of field engineers and genuine replacement components to minimize unscheduled downtime.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Contact & Inquiry Call to Action */}
      <section className="py-16 sm:py-20 bg-[#f7f8fa]">
        <Container size="lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="editorial-eyebrow">Service Consultation</div>
              <h3 className="font-heading text-2xl font-semibold text-[#111827] tracking-tight">
                Schedule an Inspection or Request an AMC Agreement
              </h3>
              <p className="text-sm sm:text-base text-[#4b5563]">
                Our service coordinators and power quality engineers will review your equipment roster and structure an appropriate maintenance plan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <Link to="/request-quote">
                <Button variant="editorial" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Request AMC Pricing
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="editorialOutline" size="md">
                  Contact Service Desk
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ServicesPage;
