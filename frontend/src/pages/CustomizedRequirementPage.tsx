import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  Mail,
  Phone,
  ChevronRight,
  Lock,
} from "lucide-react";
import { Container } from "../components/common/Container";
import { SectionHeader } from "../components/common/SectionHeader";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Textarea } from "../components/ui/Textarea";
import { Button } from "../components/ui/Button";
import { submitCustomRequirement } from "../services/enquiryService";
import { uploadEnquiryDocument } from "../services/storageService";

interface CustomFormState {
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  productType: string;
  capacity: string;
  batterySpecs: string;
  backupRequirements: string;
  equipmentInfo: string;
  additionalRequirements: string;
}

interface CustomFormErrors {
  customerName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  capacity?: string;
  equipmentInfo?: string;
}

export const CustomizedRequirementPage: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const productOptions = [
    { value: "industrial_ups", label: "Industrial Online Double-Conversion UPS" },
    { value: "ct_cath_lab_ups", label: "Healthcare / CT Scanner / Cath Lab UPS" },
    { value: "igbt_stabilizer", label: "IGBT Static PWM Voltage Stabilizer" },
    { value: "servo_stabilizer", label: "Heavy Duty Servo Voltage Stabilizer" },
    { value: "cvcf_converter", label: "CVCF Static Frequency Converter (50/60/400 Hz)" },
    { value: "custom_power_plant", label: "Turnkey Power System / Custom Switchgear" },
    { value: "other_specialized", label: "Other Specialized Electrical Architecture" },
  ];

  const [formData, setFormData] = useState<CustomFormState>({
    customerName: "",
    companyName: "",
    email: "",
    phone: "",
    productType: "industrial_ups",
    capacity: "",
    batterySpecs: "",
    backupRequirements: "",
    equipmentInfo: "",
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<CustomFormErrors>({});
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [selectedRawFile, setSelectedRawFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [requirementReference, setRequirementReference] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof CustomFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (file) {
      const isPdf = file.name.toLowerCase().endsWith(".pdf") || file.type === "application/pdf";
      if (!isPdf) {
        setFileError("Only technical specification documents in PDF format are accepted.");
        setSelectedFile(null);
        setSelectedRawFile(null);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setFileError("Document size exceeds the maximum limit of 10 MB.");
        setSelectedFile(null);
        setSelectedRawFile(null);
        return;
      }

      const sizeStr =
        file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.round(file.size / 1024)} KB`;
      setSelectedFile({ name: file.name, size: sizeStr });
      setSelectedRawFile(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setSelectedRawFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validate = (): boolean => {
    const newErrors: CustomFormErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Contact representative name is required.";
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company or facility name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Official business email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Mobile or contact number is required.";
    } else if (formData.phone.trim().length < 8) {
      newErrors.phone = "Please enter a valid phone number (minimum 8 digits).";
    }

    if (!formData.capacity.trim()) {
      newErrors.capacity = "Desired capacity rating is required (e.g. 100 kVA, 500 kVA).";
    }

    if (!formData.equipmentInfo.trim()) {
      newErrors.equipmentInfo = "Please describe the equipment or plant load characteristics.";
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

    let docUrl: string | undefined = undefined;
    let docName: string | undefined = undefined;

    if (selectedRawFile) {
      try {
        const uploadRes = await uploadEnquiryDocument(selectedRawFile);
        docUrl = uploadRes.storage_key;
        docName = uploadRes.filename || selectedRawFile.name;
      } catch (uploadErr: any) {
        const errDetail =
          uploadErr.response?.data?.detail ||
          "Failed to upload technical specification PDF. Please ensure file is under 10MB.";
        setServerError(typeof errDetail === "string" ? errDetail : JSON.stringify(errDetail));
        setIsSubmitting(false);
        return;
      }
    }

    try {
      const res = await submitCustomRequirement({
        customer_name: formData.customerName.trim(),
        company_name: formData.companyName.trim() || undefined,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        product: formData.productType,
        capacity: formData.capacity.trim(),
        battery_specifications: formData.batterySpecs.trim() || undefined,
        backup_requirements: formData.backupRequirements.trim() || undefined,
        equipment_information: formData.equipmentInfo.trim(),
        additional_requirements: formData.additionalRequirements.trim() || undefined,
        document_url: docUrl,
        document_name: docName,
      });

      const refId = `GEN-REQ-${String(res.id).padStart(5, "0")}`;
      setRequirementReference(refId);
      setSubmitted(true);
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        "We were unable to submit your customized requirement. Please check your network connection and try again.";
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
      productType: "industrial_ups",
      capacity: "",
      batterySpecs: "",
      backupRequirements: "",
      equipmentInfo: "",
      additionalRequirements: "",
    });
    setErrors({});
    setSelectedFile(null);
    setSelectedRawFile(null);
    setSubmitted(false);
    setRequirementReference("");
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
            <span className="text-[#111827] font-semibold">Customized Requirement</span>
          </nav>

          <SectionHeader
            badge="Specialized Engineering"
            title="Customized Power Requirement Specification"
            subtitle="For non-standard electrical loads, specialized diagnostic imaging suites, high ambient temperature sites, or custom multi-unit synchronization."
            className="mb-0"
          />
        </Container>
      </section>

      {/* Main Body */}
      <section className="py-12 sm:py-16">
        <Container size="md" className="space-y-8">
          {/* 3-Step Process Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#d8dee6] bg-[#f7f8fa]">
            <div className="p-4 border-r border-b border-[#d8dee6] space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">Step 01</div>
              <div className="text-xs font-semibold text-[#111827]">Specify Electrical Parameters</div>
            </div>
            <div className="p-4 border-r border-b border-[#d8dee6] space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">Step 02</div>
              <div className="text-xs font-semibold text-[#111827]">Attach SLD or Spec PDF (Optional)</div>
            </div>
            <div className="p-4 border-r border-b border-[#d8dee6] space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6b7280]">Step 03</div>
              <div className="text-xs font-semibold text-[#111827]">Engineering Review &amp; Proposal</div>
            </div>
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
                  Custom Engineering Specification Recorded
                </h2>
                <p className="text-sm text-[#4b5563] max-w-md mx-auto leading-relaxed">
                  Thank you. Your customized engineering requirement has been recorded for evaluation by{" "}
                  <strong className="text-[#111827]">Genesis Power Equipments Pvt. Ltd.</strong>
                </p>
              </div>

              <div className="p-5 rounded-[4px] bg-[#f7f8fa] border border-[#d8dee6] max-w-md mx-auto text-left space-y-2.5 text-xs text-[#4b5563]">
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Requirement Reference:</span>
                  <span className="font-mono font-semibold text-[#111827]">{requirementReference}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Representative:</span>
                  <span className="font-semibold text-[#111827]">{formData.customerName}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Company / Plant:</span>
                  <span className="font-semibold text-[#111827]">{formData.companyName}</span>
                </div>
                <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                  <span>Desired Capacity:</span>
                  <span className="font-semibold text-[#0f2137]">{formData.capacity}</span>
                </div>
                {selectedFile && (
                  <div className="flex justify-between border-b border-[#d8dee6] pb-2">
                    <span>Attached Drawing:</span>
                    <span className="font-mono text-[#111827] truncate max-w-[200px]">{selectedFile.name}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Official Email:</span>
                  <span className="font-mono text-[#111827]">{formData.email}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <Button variant="editorialOutline" size="md" onClick={handleReset}>
                  Submit Another Requirement
                </Button>
                <Link to="/products">
                  <Button variant="editorial" size="md">
                    View Standard Products
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[4px] border border-[#d8dee6] p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                {/* 1. Client & Facility Details */}
                <div className="space-y-4">
                  <div className="space-y-1 border-b border-[#eef1f5] pb-3">
                    <h2 className="font-heading text-base font-semibold text-[#111827]">
                      1. Client &amp; Facility Information
                    </h2>
                    <p className="text-xs text-[#6b7280]">
                      Primary contact person and plant or hospital location.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Representative Name *"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      placeholder="e.g. K. Narayanan"
                      error={errors.customerName}
                      required
                    />

                    <Input
                      label="Company / Facility Name *"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Precision Engineering Ltd."
                      error={errors.companyName}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Official Email Address *"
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
                      label="Mobile / Contact No. *"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 94440 00000"
                      leftIcon={<Phone className="w-4 h-4 text-[#6b7280]" />}
                      error={errors.phone}
                      required
                    />
                  </div>
                </div>

                {/* 2. Technical Power Parameters */}
                <div className="space-y-4">
                  <div className="space-y-1 border-b border-[#eef1f5] pb-3">
                    <h2 className="font-heading text-base font-semibold text-[#111827]">
                      2. Electrical Sizing &amp; Parameters
                    </h2>
                    <p className="text-xs text-[#6b7280]">
                      Capacity ratings, battery autonomy duration, and equipment class.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Select
                      label="Target Equipment Architecture *"
                      name="productType"
                      value={formData.productType}
                      onChange={handleChange}
                      options={productOptions}
                      required
                    />

                    <Input
                      label="Desired Total Capacity (kVA / kW) *"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      placeholder="e.g. 150 kVA / 120 kW (3-Phase 415V)"
                      error={errors.capacity}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Battery Specifications & Chemistry"
                      name="batterySpecs"
                      value={formData.batterySpecs}
                      onChange={handleChange}
                      placeholder="e.g. 12V SMF VRLA / 2V Tubular / LiFePO4"
                      helperText="Specify preferred brand or chemistry if any"
                    />

                    <Input
                      label="Required Backup Autonomy Duration"
                      name="backupRequirements"
                      value={formData.backupRequirements}
                      onChange={handleChange}
                      placeholder="e.g. 15 minutes, 30 minutes, 2 hours"
                      helperText="Calculated at 100% full continuous load"
                    />
                  </div>
                </div>

                {/* 3. Site Constraints & Load Details */}
                <div className="space-y-4">
                  <div className="space-y-1 border-b border-[#eef1f5] pb-3">
                    <h2 className="font-heading text-base font-semibold text-[#111827]">
                      3. Equipment Information &amp; Site Conditions
                    </h2>
                    <p className="text-xs text-[#6b7280]">
                      Load characteristics, environmental constraints, and switchgear requirements.
                    </p>
                  </div>

                  <div>
                    <Textarea
                      label="Equipment Information & Load Characteristics *"
                      name="equipmentInfo"
                      value={formData.equipmentInfo}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Describe connected machinery (e.g. CT scanner, CNC machining center, non-linear harmonic loads, motor inrush factor)..."
                      error={errors.equipmentInfo}
                      required
                    />
                  </div>

                  <div>
                    <Textarea
                      label="Additional Requirements & Site Constraints"
                      name="additionalRequirements"
                      value={formData.additionalRequirements}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Mention ambient room temperature, IP rating (e.g. IP54/IP55), manual bypass switchboard requirement, external isolation transformer, or cable entry direction..."
                    />
                  </div>
                </div>

                {/* 4. Document / SLD Upload */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#111827]">
                    4. Single Line Diagram (SLD) or Technical Drawing (Optional)
                  </label>

                  {selectedFile ? (
                    <div className="flex items-center justify-between p-4 rounded-[4px] bg-[#f7f8fa] border border-[#0f2137]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[4px] bg-[#0f2137] text-white flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-[#111827] truncate max-w-xs sm:max-w-md">
                            {selectedFile.name}
                          </div>
                          <div className="text-[11px] text-[#6b7280]">
                            Size: {selectedFile.size} | Ready for technical review
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveFile}
                        className="p-1.5 rounded-[4px] text-[#6b7280] hover:text-[#b91c1c] hover:bg-[#fef2f2] transition-colors"
                        aria-label="Remove attached file"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-dashed border-[#9ca3af] hover:border-[#0f2137] rounded-[4px] p-6 text-center bg-[#f7f8fa] hover:bg-[#eef1f5] transition-colors cursor-pointer"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      <div className="w-10 h-10 rounded-[4px] bg-white border border-[#d8dee6] flex items-center justify-center text-[#0f2137] mx-auto mb-3">
                        <UploadCloud className="w-5 h-5" />
                      </div>

                      <div className="text-xs font-semibold text-[#111827]">
                        Click to upload Electrical Single Line Diagram (SLD) or Technical Specification
                      </div>
                      <div className="text-[11px] text-[#6b7280] mt-1">
                        PDF format only, maximum file size 10 MB
                      </div>
                    </div>
                  )}

                  {fileError && (
                    <div className="p-2.5 rounded-[4px] bg-[#fef2f2] border border-[#b91c1c]/30 text-xs text-[#b91c1c]">
                      {fileError}
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 text-[11px] text-[#6b7280]">
                    <Lock className="w-3.5 h-3.5 text-[#0f2137] flex-shrink-0" aria-hidden="true" />
                    <span>Stored in a private encrypted document vault and used solely for engineering review.</span>
                  </div>
                </div>

                {/* Submit Row */}
                <div className="pt-4 border-t border-[#eef1f5] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-[#6b7280]">
                    Reviewed by Genesis application engineers.
                  </span>

                  <Button
                    type="submit"
                    variant="editorial"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full sm:w-auto"
                  >
                    Submit Custom Engineering Requirement
                  </Button>
                </div>
              </form>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
};

export default CustomizedRequirementPage;
