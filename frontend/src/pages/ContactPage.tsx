import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  X,
} from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Input } from "../components/ui/Input";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";
import { COMPANY_INFO } from "../data/company";
import { apiClient } from "../services/api";
import { submitContactMessage } from "../services/enquiryService";
import { ContactInfo } from "../types";

interface ContactFormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

interface SubmittedContactData {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  referenceId: string;
}

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedContactData | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [liveContact, setLiveContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    let isMounted = true;
    apiClient
      .get<ContactInfo>("/content/contact")
      .then((res) => {
        if (isMounted) setLiveContact(res.data);
      })
      .catch(() => {
        // Fallback silently to COMPANY_INFO
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};

    // 1. Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Your name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    // 2. Email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address (e.g. name@company.com).";
    }

    // 3. Phone validation
    const phoneTrimmed = formData.phone.trim();
    const phoneDigits = phoneTrimmed.replace(/\D/g, "");
    if (!phoneTrimmed) {
      newErrors.phone = "Phone or mobile number is required.";
    } else if (!/^[\d\s\+\-\(\)\.]{7,25}$/.test(phoneTrimmed) || phoneDigits.length < 8) {
      newErrors.phone = "Please enter a valid telephone or mobile number (minimum 8 digits).";
    }

    // 4. Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = "Message subject is required.";
    } else if (formData.subject.trim().length < 2) {
      newErrors.subject = "Subject must be at least 2 characters.";
    }

    // 5. Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message text is required.";
    } else if (formData.message.trim().length < 5) {
      newErrors.message = "Please provide more details in your message (minimum 5 characters).";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    setServerError(null);

    try {
      const res = await submitContactMessage({
        name: formData.name.trim(),
        company: formData.company.trim() || undefined,
        company_name: formData.company.trim() || undefined,
        email: formData.email.trim(),
        phone: formData.phone.trim() || undefined,
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      const refId = `GEN-MSG-${String(res.id).padStart(5, "0")}`;
      setSubmittedData({
        name: formData.name.trim(),
        company: formData.company.trim() || undefined,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        subject: formData.subject.trim(),
        referenceId: refId,
      });

      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setErrors({});
      setSubmitted(true);
    } catch (err: any) {
      console.error("Failed to submit contact message:", err);
      let errorMsg = "Unable to transmit your message at this time. Please check your network connection and try again.";

      if (err.response?.data?.detail) {
        const detail = err.response.data.detail;
        if (typeof detail === "string") {
          errorMsg = detail;
        } else if (Array.isArray(detail)) {
          const fieldErrors: ContactFormErrors = {};
          const messages: string[] = [];

          detail.forEach((item: any) => {
            const field = item.loc?.[item.loc.length - 1];
            const msg = item.msg || "Invalid value";
            if (field && ["name", "company", "company_name", "email", "phone", "subject", "message"].includes(field)) {
              const mappedField = field === "company_name" ? "company" : field;
              fieldErrors[mappedField as keyof ContactFormErrors] = msg;
            }
            messages.push(`${field ? field + ": " : ""}${msg}`);
          });

          if (Object.keys(fieldErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...fieldErrors }));
          }
          errorMsg = messages.join(" | ");
        } else if (typeof detail === "object") {
          errorMsg = JSON.stringify(detail);
        }
      } else if (err.message) {
        errorMsg = err.message;
      }

      setServerError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setErrors({});
    setSubmitted(false);
    setSubmittedData(null);
    setServerError(null);
  };

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="py-12 sm:py-16 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="lg">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-6">
            <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
            <span className="text-[#111827] font-semibold">Contact Us</span>
          </nav>

          <SectionHeader
            badge="Communications"
            title="Contact Genesis Power Equipments"
            subtitle="Reach our application engineers, technical support desk, or corporate headquarters in Bengaluru."
            className="mb-0"
          />
        </Container>
      </section>

      {/* Main Contact Directory & Form */}
      <section className="py-12 sm:py-16">
        <Container size="lg" className="space-y-8">
          <div className="p-4 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] text-xs sm:text-sm text-[#4b5563]">
            <strong className="text-[#111827]">Direct Engineering Routing:</strong>{" "}
            Inquiries submitted here are routed directly to our application engineering and support desks in Bengaluru.
          </div>

          {serverError && (
            <div
              role="alert"
              className="p-4 rounded-[4px] bg-[#fef2f2] border border-[#b91c1c]/30 text-[#b91c1c] text-xs flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{serverError}</span>
              </div>
              <button
                type="button"
                onClick={() => setServerError(null)}
                className="p-1 hover:opacity-80"
                aria-label="Dismiss error notification"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Corporate Directory */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#f7f8fa] rounded-[4px] border border-[#d8dee6] p-6 sm:p-8 space-y-6">
                <div className="space-y-1 border-b border-[#d8dee6] pb-4">
                  <span className="editorial-eyebrow block">Corporate Headquarters</span>
                  <h2 className="font-heading text-lg font-semibold text-[#111827]">
                    {liveContact?.company_name || COMPANY_INFO.legalName}
                  </h2>
                </div>

                <div className="space-y-5 text-sm text-[#4b5563]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#111827]">Registered Office</div>
                      <div>{liveContact?.address_line1 || COMPANY_INFO.contact.address.line1}</div>
                      <div>
                        {liveContact
                          ? `${liveContact.city}, ${liveContact.state} ${liveContact.postal_code}, ${liveContact.country}`
                          : `${COMPANY_INFO.contact.address.city}, ${COMPANY_INFO.contact.address.state} ${COMPANY_INFO.contact.address.postalCode}, ${COMPANY_INFO.contact.address.country}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#111827]">Telephone &amp; Technical Support</div>
                      <a
                        href={`tel:${liveContact?.phone_board || COMPANY_INFO.contact.phones.boardRaw}`}
                        className="text-[#0f2137] hover:underline font-mono text-xs sm:text-sm block"
                      >
                        {liveContact?.phone_board || COMPANY_INFO.contact.phones.board}
                      </a>
                      {liveContact?.phone_hotline &&
                        liveContact.phone_hotline !== liveContact.phone_board && (
                          <a
                            href={`tel:${liveContact.phone_hotline}`}
                            className="text-[#4b5563] hover:underline font-mono text-xs block mt-0.5"
                          >
                            Hotline: {liveContact.phone_hotline}
                          </a>
                        )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#0f2137] flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#111827]">Email</div>
                      <a
                        href={`mailto:${liveContact?.email_general || COMPANY_INFO.contact.emails.general}`}
                        className="text-[#0f2137] hover:underline block"
                      >
                        {liveContact?.email_general || COMPANY_INFO.contact.emails.general}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-[#d8dee6]">
                    <Clock className="w-4 h-4 text-[#6b7280] flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="font-semibold text-[#111827]">Operating Hours</div>
                      <div>{liveContact?.office_hours || COMPANY_INFO.contact.workingHours.office}</div>
                      <div className="text-xs text-[#6b7280] mt-0.5">
                        {liveContact?.support_hours || COMPANY_INFO.contact.workingHours.technicalSupport}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Procurement Links */}
              <div className="p-6 rounded-[4px] bg-[#0f2137] text-white space-y-4">
                <h3 className="font-heading text-base font-semibold text-white">
                  Direct Procurement Consultation
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  If you already have equipment specifications or a single-line diagram, submit directly via our dedicated forms:
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    to="/request-quote"
                    className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-[4px] bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
                  >
                    <span>Request an Equipment Quotation</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/customized-requirement"
                    className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-[4px] bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors"
                  >
                    <span>Custom Engineering Requirement</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Message Form */}
            <div className="lg:col-span-7">
              {submitted && submittedData ? (
                <div className="bg-white rounded-[4px] border border-[#d8dee6] p-8 sm:p-12 text-center space-y-6">
                  <div className="w-14 h-14 rounded-[4px] bg-[#f0fdf4] border border-[#15803d]/30 flex items-center justify-center text-[#15803d] mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                      Inquiry Message Transmitted
                    </h2>
                    <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                      Thank you. Your message has been received by{" "}
                      <strong className="text-[#111827]">Genesis Power Equipments Pvt. Ltd.</strong>
                    </p>
                  </div>

                  <div className="p-5 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] max-w-md mx-auto text-left space-y-2.5 text-xs text-[#4b5563]">
                    <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                      <span>Inquiry ID:</span>
                      <span className="font-mono font-semibold text-[#111827]">{submittedData.referenceId}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                      <span>Sender Name:</span>
                      <span className="font-semibold text-[#111827]">{submittedData.name}</span>
                    </div>
                    {submittedData.company && (
                      <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                        <span>Company:</span>
                        <span className="font-medium text-[#111827]">{submittedData.company}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                      <span>Subject:</span>
                      <span className="font-medium text-[#111827]">{submittedData.subject}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email:</span>
                      <span className="font-mono text-[#111827]">{submittedData.email}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#6b7280] max-w-sm mx-auto">
                    A Genesis application engineer will review your inquiry and reply promptly.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                    <Button variant="editorialOutline" size="md" onClick={handleReset}>
                      Send Another Message
                    </Button>
                    <Link to="/">
                      <Button variant="editorial" size="md">
                        Return to Home
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-[4px] border border-[#d8dee6] p-6 sm:p-10">
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="space-y-1 border-b border-[#eef1f5] pb-4">
                      <h2 className="font-heading text-lg font-semibold text-[#111827]">
                        Send Direct Message to Engineering Team
                      </h2>
                      <p className="text-xs text-[#6b7280]">
                        Fill out the details below and an application engineer will reply promptly.
                      </p>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-[4px] bg-[#fef2f2] border border-[#b91c1c]/30 text-[#b91c1c] text-xs flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          <span>{serverError}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setServerError(null)}
                          className="p-1"
                          aria-label="Dismiss error"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <Input
                        label="Your Name"
                        name="name"
                        id="contact-name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        error={errors.name}
                        required
                        disabled={isSubmitting}
                      />

                      <Input
                        label="Company / Facility Name"
                        name="company"
                        id="contact-company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Precision Industries"
                        error={errors.company}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <Input
                        label="Email Address"
                        type="email"
                        name="email"
                        id="contact-email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ramesh@company.com"
                        leftIcon={<Mail className="w-4 h-4 text-[#6b7280]" />}
                        error={errors.email}
                        required
                        disabled={isSubmitting}
                      />

                      <Input
                        label="Phone / Mobile Number"
                        type="tel"
                        name="phone"
                        id="contact-phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98400 00000"
                        leftIcon={<Phone className="w-4 h-4 text-[#6b7280]" />}
                        error={errors.phone}
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <Input
                      label="Inquiry Subject"
                      name="subject"
                      id="contact-subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Inquiry regarding Industrial UPS maintenance / IGBT stabilizer"
                      error={errors.subject}
                      required
                      disabled={isSubmitting}
                    />

                    <Textarea
                      label="Your Message"
                      name="message"
                      id="contact-message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Please describe your equipment inquiry, site location, or service requirement..."
                      error={errors.message}
                      required
                      disabled={isSubmitting}
                    />

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#eef1f5]">
                      <span className="text-xs text-[#6b7280]">
                        All inquiries reviewed by Genesis engineering team.
                      </span>

                      <Button
                        type="submit"
                        variant="editorial"
                        size="lg"
                        isLoading={isSubmitting}
                        disabled={isSubmitting}
                        leftIcon={<Send className="w-4 h-4" />}
                        className="w-full sm:w-auto"
                      >
                        {isSubmitting ? "Transmitting Message..." : "Transmit Message"}
                      </Button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ContactPage;
