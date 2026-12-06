import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { Button } from "../ui/Button";
import { getAllServices, DetailedService } from "../../data/services";

export const ServicesOverviewSection: React.FC = () => {
  const services = getAllServices();

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-[#d8dee6]">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            badge="Engineering Support"
            title="Industrial Power Services"
            subtitle="Lifecycle support covering preventive maintenance agreements, power quality audits, and calibrated load bank commissioning."
            align="left"
            className="mb-0"
          />

          <Link to="/services" className="self-start md:self-auto flex-shrink-0">
            <Button
              variant="editorialOutline"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Explore All Services
            </Button>
          </Link>
        </div>

        {/* Numbered 2x2 Editorial Service Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#d8dee6]">
          {services.slice(0, 4).map((service: DetailedService, index: number) => (
            <div
              key={service.id}
              className="p-6 sm:p-8 border-r border-b border-[#d8dee6] bg-white flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-[0.08em] text-[#6b7280]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-semibold text-[#111827]">
                  {service.title}
                </h3>
                <p className="text-sm text-[#4b5563] leading-relaxed">
                  {service.short_description}
                </p>
              </div>

              <div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f2137] hover:underline"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesOverviewSection;
