import React, { useState, useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  ChevronRight,
  Send,
  Mail,
  Phone,
} from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";
import { getProducts, getProductBySlug } from "../services/productService";
import { submitQuoteRequest } from "../services/enquiryService";
import { Product } from "../types";

interface FormState {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  productSlug: string;
  capacity: string;
  message: string;
}

interface FormErrors {
  customerName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  productSlug?: string;
  message?: string;
}

export const RequestQuotePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get("product") || "";

  const allProducts: Product[] = useMemo(() => getProducts(), []);

  const productOptions = useMemo(() => [
    { value: "", label: "-- Select an Equipment Line --" },
    ...allProducts.map((p) => ({
      value: p.slug,
      label: `${p.name} (${p.category})`,
    })),
    { value: "general_power_consultation", label: "General Power Engineering Consultation" },
    { value: "other_custom", label: "Other / Custom Specification" },
  ], [allProducts]);

  const [formData, setFormData] = useState<FormState>({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    productSlug: "",
    capacity: "",
    message: "",
  });

  const selectedProductDetails = useMemo(() => {
    return formData.productSlug ? getProductBySlug(formData.productSlug) : undefined;
  }, [formData.productSlug]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [quoteReference, setQuoteReference] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  // Auto-select product if passed in URL query param
  useEffect(() => {
    if (preselectedProduct) {
      const match = getProductBySlug(preselectedProduct);
      if (match) {
        setFormData((prev) => ({ ...prev, productSlug: match.slug }));
      }
    }
  }, [preselectedProduct]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Contact person name is required.";
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company or facility name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Business email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telephone or mobile number is required.";
    } else if (formData.phone.trim().length < 8) {
      newErrors.phone = "Please enter a valid phone number (minimum 8 digits).";
    }

    if (!formData.productSlug) {
      newErrors.productSlug = "Please select an equipment model or service category.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe your site requirement or technical scope.";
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
      const selected = allProducts.find((p) => p.slug === formData.productSlug);
      const res = await submitQuoteRequest({
        customer_name: formData.customerName.trim(),
        company_name: formData.companyName.trim() || undefined,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        product_id: selected?.id ? Number(selected.id) : undefined,
        product_name: selected?.name || formData.productSlug,
        quantity: formData.capacity.trim() || undefined,
        requirement: formData.message.trim(),
        message: formData.message.trim(),
      });

      const refId = `GEN-QT-${String(res.id).padStart(5, "0")}`;
      setQuoteReference(refId);
      setSubmitted(true);
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        "We were unable to process your quotation request. Please check your network connection and try again.";
      setServerError(typeof msg === "string" ? msg : JSON.stringify(msg));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      customerName: "",
      companyName: "",
      email: "",
      phone: "",
      productSlug: "",
      capacity: "",
      message: "",
    });
    setErrors({});
    setSubmitted(false);
    setQuoteReference("");
    setServerError(null);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-12 sm:py-16 bg-[#f7f8fa] border-b border-[#d8dee6]">
        <Container size="md">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6b7280] mb-6">
            <Link to="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#6b7280]" aria-hidden="true" />
            <span className="text-[#111827] font-semibold">Request a Quote</span>
          </nav>

          <SectionHeader
            badge="Commercial Procurement"
            title="Request an Equipment Quotation"
            subtitle="Submit your power requirements and our engineering department will prepare a technical and commercial proposal."
            className="mb-0"
          />
        </Container>
      </section>

      {/* Main Body */}
      <section className="py-12 sm:py-16">
        <Container size="md" className="space-y-8">
          <div className="p-4 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] text-xs sm:text-sm text-[#4b5563]">
            <strong className="text-[#111827]">Technical Review:</strong>{" "}
            Quotations submitted via GenesisConnect are reviewed directly by application engineers for industrial UPS, stabilizers, and medical equipment sizing.
          </div>

          {serverError && (
            <div
              role="alert"
              className="p-4 rounded-[4px] bg-[#fef2f2] border border-[#b91c1c]/30 text-[#b91c1c] text-xs flex items-center justify-between"
            >
              <span>{serverError}</span>
              <button
                type="button"
                onClick={() => setServerError(null)}
                className="font-semibold underline ml-4"
              >
                Dismiss
              </button>
            </div>
          )}

          {submitted ? (
            <div className="bg-white rounded-[4px] border border-[#d8dee6] p-8 sm:p-12 text-center space-y-6">
              <div className="w-14 h-14 rounded-[4px] bg-[#f0fdf4] border border-[#15803d]/30 flex items-center justify-center text-[#15803d] mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                  Quotation Request Recorded
                </h2>
                <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                  Thank you for submitting your enquiry to{" "}
                  <strong className="text-[#111827]">Genesis Power Equipments Pvt. Ltd.</strong>
                </p>
              </div>

              <div className="p-5 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] max-w-md mx-auto text-left space-y-2.5 text-xs text-[#4b5563]">
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Enquiry Reference:</span>
                  <span className="font-mono font-semibold text-[#111827]">{quoteReference}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Contact Representative:</span>
                  <span className="font-semibold text-[#111827]">{formData.customerName}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Company / Plant:</span>
                  <span className="font-semibold text-[#111827]">{formData.companyName}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Selected Equipment:</span>
                  <span className="font-semibold text-[#0f2137]">
                    {allProducts.find((p) => p.slug === formData.productSlug)?.name || formData.productSlug}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Official Email:</span>
                  <span className="font-mono text-[#111827]">{formData.email}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Button variant="editorialOutline" size="md" onClick={handleReset}>
                  Submit Another Quotation Request
                </Button>
                <Link to="/products">
                  <Button variant="editorial" size="md">
                    Return to Products Catalog
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {selectedProductDetails && (
                <div className="p-4 rounded-[4px] bg-[#0f2137] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="text-[11px] text-white/70 uppercase tracking-[0.08em]">
                      Selected Catalogue Item
                    </div>
                    <div className="font-semibold text-sm text-white mt-0.5">
                      {selectedProductDetails.name}{" "}
                      <span className="text-white/75 text-xs font-normal">
                        ({selectedProductDetails.category})
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/products/${selectedProductDetails.slug}`}
                    className="text-white hover:underline font-medium flex-shrink-0 self-start sm:self-auto"
                  >
                    View Technical Specifications
                  </Link>
                </div>
              )}

              {/* Main Quotation Form */}
              <div className="bg-white rounded-[4px] border border-[#d8dee6] p-6 sm:p-10">
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Section 1: Customer Details */}
                  <div className="space-y-1 border-b border-[#eef1f5] pb-4">
                    <h2 className="font-heading text-base font-semibold text-[#111827]">
                      1. Customer &amp; Organization Details
                    </h2>
                    <p className="text-xs text-[#6b7280]">
                      Contact person and company details for quotation addressing.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Contact Person Name *"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      placeholder="e.g. S. Ramaswamy"
                      error={errors.customerName}
                      required
                    />

                    <Input
                      label="Company / Facility Name *"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Precision Manufacturing Ltd."
                      error={errors.companyName}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Official Business Email *"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      leftIcon={<Mail className="w-4 h-4 text-[#6b7280]" />}
                      error={errors.email}
                      required
                    />

                    <Input
                      label="Telephone / Mobile Number *"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98400 00000"
                      leftIcon={<Phone className="w-4 h-4 text-[#6b7280]" />}
                      error={errors.phone}
                      required
                    />
                  </div>

                  {/* Section 2: Equipment Scope */}
                  <div className="space-y-1 border-b border-[#eef1f5] pb-4 pt-3">
                    <h2 className="font-heading text-base font-semibold text-[#111827]">
                      2. Equipment Selection &amp; Capacity Scope
                    </h2>
                    <p className="text-xs text-[#6b7280]">
                      Specify the equipment model and desired power capacity.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Select
                      label="Equipment Line / Category *"
                      name="productSlug"
                      value={formData.productSlug}
                      onChange={handleChange}
                      options={productOptions}
                      error={errors.productSlug}
                      required
                    />

                    <Input
                      label="Estimated Capacity / Load Rating"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      placeholder="e.g. 50 kVA, 100 kVA, 500 kVA"
                      helperText="Leave blank if you require Genesis to calculate site capacity"
                    />
                  </div>

                  {/* Section 3: Project Requirement Notes */}
                  <div>
                    <Textarea
                      label="Project Scope / Specific Technical Notes *"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Mention installation location, indoor/outdoor requirement, battery autonomy duration, hospital equipment brand, or specific voltage constraints..."
                      error={errors.message}
                      required
                    />
                  </div>

                  {/* Submit Row */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#eef1f5]">
                    <span className="text-xs text-[#6b7280]">
                      Reviewed directly by Genesis application engineers.
                    </span>

                    <Button
                      type="submit"
                      variant="editorial"
                      size="lg"
                      isLoading={isSubmitting}
                      leftIcon={<Send className="w-4 h-4" />}
                      className="w-full sm:w-auto"
                    >
                      Submit Quotation Request
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
};

export default RequestQuotePage;
