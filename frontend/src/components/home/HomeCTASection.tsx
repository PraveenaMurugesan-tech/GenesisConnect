import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container } from "../common/Container";
import { Button } from "../ui/Button";

export const HomeCTASection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#f7f8fa] border-t border-[#d8dee6]">
      <Container size="lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="editorial-eyebrow">
              Direct Engineering Consultation
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
              Have a Specific Power Requirement?
            </h2>
            <p className="text-base text-[#4b5563] leading-relaxed">
              Whether sizing an online UPS for a hospital radiology wing, stabilizing voltage fluctuations in a manufacturing plant, or specifying custom switchgear, our engineers are ready to assist.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
            <Link to="/request-quote">
              <Button
                variant="editorial"
                size="lg"
                fullWidth
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Request a Quote
              </Button>
            </Link>

            <Link to="/customized-requirement">
              <Button variant="editorialOutline" size="lg" fullWidth>
                Customized Requirement
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeCTASection;
