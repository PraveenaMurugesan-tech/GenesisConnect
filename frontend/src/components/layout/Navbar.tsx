import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  Mail,
  ChevronRight,
  Lock,
} from "lucide-react";
import { Button } from "../ui/Button";
import { AnnouncementBanner } from "../common/AnnouncementBanner";
import { COMPANY_INFO } from "../../data/company";

export interface NavItem {
  name: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Services", path: "/services" },
  { name: "Request a Quote", path: "/request-quote" },
  { name: "Customized Requirement", path: "/customized-requirement" },
  { name: "Contact Us", path: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#d8dee6]">
      {/* Dynamic Announcement Banner */}
      <AnnouncementBanner />

      {/* Top Utility & Contact Bar */}
      <div className="bg-[#0f2137] text-white/85 text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Contact Details */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="tel:+919341252590"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-[2px] px-1"
            >
              <Phone className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
              <span>+91 93412 52590 (Technical Support)</span>
            </a>
            <a
              href="mailto:genesisupsinfo@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-[2px] px-1"
            >
              <Mail className="w-3.5 h-3.5 text-white/75" aria-hidden="true" />
              <span>genesisupsinfo@gmail.com</span>
            </a>
          </div>

          {/* Corporate Tagline & Staff Portal */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center text-white/70">
              Industrial Power Systems &amp; Engineering Solutions
            </span>
            <span className="hidden sm:inline-block text-white/30">|</span>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-[2px] px-1"
            >
              <Lock className="w-3 h-3 text-white/75" aria-hidden="true" />
              <span>Staff Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Corporate Identity */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] rounded-[4px] p-1 min-w-0"
          >
            <img
              src="/images/genesis-logo.png"
              alt="Genesis"
              className="h-7 sm:h-8 w-auto object-contain shrink-0"
            />
            <div className="font-heading text-[10px] sm:text-xs font-semibold tracking-[0.04em] text-[#111827] leading-tight">
              <span className="block whitespace-nowrap">
                {COMPANY_INFO.legalName.replace(" PRIVATE LIMITED", "")}
              </span>
              <span className="block whitespace-nowrap">
                PRIVATE LIMITED
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                aria-current={location.pathname === item.path ? "page" : undefined}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] ${isActive
                    ? "text-[#0f2137] border-[#0f2137] font-semibold"
                    : "text-[#4b5563] border-transparent hover:text-[#111827] font-medium"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action: Request Quote CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/request-quote">
              <Button
                variant="editorial"
                size="md"
                rightIcon={<ChevronRight className="w-4 h-4" />}
              >
                Request a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden items-center gap-2">
            <Link to="/request-quote" className="sm:hidden">
              <Button variant="editorial" size="sm">
                Quote
              </Button>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-[4px] text-[#4b5563] hover:text-[#111827] hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f2137] transition-colors"
              aria-controls="mobile-nav"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-nav"
          className="xl:hidden fixed inset-x-0 top-[113px] sm:top-[116px] bottom-0 bg-[#111827]/50 z-40 transition-opacity"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="bg-white border-b border-[#d8dee6] max-h-[calc(100vh-120px)] overflow-y-auto px-4 py-6 sm:px-6">
            <nav aria-label="Mobile Navigation" className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  aria-current={location.pathname === item.path ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-[4px] text-base transition-colors ${isActive
                      ? "text-[#0f2137] bg-[#f7f8fa] font-semibold border-l-4 border-[#0f2137]"
                      : "text-[#111827] font-medium hover:bg-[#f7f8fa]"
                    }`
                  }
                >
                  <span>{item.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#6b7280]" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-6 pt-6 border-t border-[#d8dee6] space-y-3">
              <Link
                to="/request-quote"
                onClick={() => setMobileMenuOpen(false)}
                className="block"
              >
                <Button variant="editorial" size="lg" fullWidth>
                  Request a Quote
                </Button>
              </Link>

              <div className="bg-[#f7f8fa] p-4 rounded-[4px] border border-[#d8dee6] text-xs text-[#4b5563] space-y-2">
                <div className="font-semibold text-[#111827]">Direct Engineering Hotline:</div>
                <div className="flex items-center gap-2 text-[#111827]">
                  <Phone className="w-4 h-4 text-[#0f2137] flex-shrink-0" />
                  <span>+91 93412 52590</span>
                </div>
                <div className="flex items-center gap-2 text-[#111827]">
                  <Mail className="w-4 h-4 text-[#0f2137] flex-shrink-0" />
                  <span>genesisupsinfo@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
