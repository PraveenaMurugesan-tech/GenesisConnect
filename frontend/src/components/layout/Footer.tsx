import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import { COMPANY_INFO } from "../../data/company";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f2137] text-white/80 border-t border-white/15 mt-20" role="contentinfo">
      {/* Top Pre-Footer Callout */}
      <div className="border-b border-white/10 bg-[#091524] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white tracking-tight">
                Discuss Your Industrial Power Requirement
              </h3>
              <p className="text-sm text-white/70 mt-1 max-w-xl">
                Our engineers consult on UPS sizing, load bank testing, voltage stabilization, and turnkey electrical installations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/request-quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#f7f8fa] text-[#0f2137] font-semibold text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/customized-requirement"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-transparent hover:bg-white/10 text-white border border-white/30 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Customized Requirement
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/images/genesis-logo.png"
                alt="Genesis"
                className="h-7 w-auto object-contain bg-white px-2 py-1 rounded-[2px] shrink-0"
              />
              <div>
                <span className="font-heading text-xs sm:text-sm font-bold tracking-tight text-white block leading-snug">
                  {COMPANY_INFO.legalName}
                </span>
                <span className="text-[11px] uppercase tracking-[0.08em] text-white/60 block font-medium">
                  GenesisConnect Platform
                </span>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Industrial power conditioning engineering company specializing in online double-conversion UPS systems, IGBT static and servo voltage stabilizers, CVCF converters, and lifecycle maintenance services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">Products</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/customized-requirement" className="hover:text-white transition-colors">Customized Requirement</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Equipment Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white">
              Equipment Lines
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <Link to="/products/industrial-ups" className="hover:text-white transition-colors">Industrial Online UPS</Link>
              </li>
              <li>
                <Link to="/products/ct-scanner-ups" className="hover:text-white transition-colors">Medical &amp; CT Scanner UPS</Link>
              </li>
              <li>
                <Link to="/products/igbt-static-voltage-stabilizers" className="hover:text-white transition-colors">IGBT Static Voltage Stabilizers</Link>
              </li>
              <li>
                <Link to="/products/servo-stabilizers" className="hover:text-white transition-colors">Servo Voltage Stabilizers</Link>
              </li>
              <li>
                <Link to="/products/cvcf-systems" className="hover:text-white transition-colors">CVCF Frequency Converters</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">Preventive Maintenance AMCs</Link>
              </li>
            </ul>
          </div>

          {/* Headquarters & Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-white">
              Headquarters
            </h4>
            <address className="not-italic text-sm text-white/70 space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-white/60 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {COMPANY_INFO.legalName}<br />
                  35, Kempegowda Service Road,<br />
                  Domlur I Stage, Bengaluru, Karnataka 560071
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-white/60 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+919341252590" className="hover:text-white transition-colors">
                  +91 93412 52590
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-white/60 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:genesisupsinfo@gmail.com" className="hover:text-white transition-colors">
                  genesisupsinfo@gmail.com
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-white/60 gap-4">
          <p>
            &copy; {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>GenesisConnect</span>
            <Link
              to="/admin/login"
              className="text-white/70 hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Staff Login</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
