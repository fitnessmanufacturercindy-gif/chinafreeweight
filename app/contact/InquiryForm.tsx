"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import LeadAttributionFields from "../components/LeadAttributionFields";
import { INQUIRY_FORM_ACTION, INQUIRY_FORM_METHOD, INQUIRY_FORM_TEMPLATE, INQUIRY_FORM_CAPTCHA } from "../../lib/forms/inquiry-endpoint";
import { useInquirySubmit } from "../components/forms/useInquirySubmit";
import InquiryStatus from "../components/forms/InquiryStatus";
import { inquiryCopy } from "../components/forms/inquiry-copy";
import { InquiryContactLine } from "../components/forms/InquiryContact";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  productCategory: string;
  quantity: string;
  projectType: string;
  productDemand: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  productCategory: "",
  quantity: "",
  projectType: "",
  productDemand: "",
  message: "",
  website: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]{7,24}$/;
const productCategories = [
  "Dumbbells",
  "Weight Plates",
  "Bumper Plates",
  "OEM",
  "Full Gym Solution"
];
const projectTypes = ["Gym Opening", "Distributor", "Retail", "OEM Brand"];

export default function InquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const { status, activationReason, clearStatus, handleInquirySubmit } = useInquirySubmit();
  const [showValidationError, setShowValidationError] = useState(false);

  function updateField(name: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    clearStatus();
    setShowValidationError(false);
  }

  function validate() {
    const nextErrors: FormErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid business email address.";
    }

    if (values.phone.trim() && !phonePattern.test(values.phone.trim())) {
      nextErrors.phone = "Use international format, e.g. +1 555 123 4567.";
    }

    if (values.website.trim()) {
      nextErrors.website = "Spam check failed.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    setErrors(nextErrors);
    const invalid = Object.keys(nextErrors).length > 0;
    setShowValidationError(invalid);
    if (invalid) {
      clearStatus();
      return;
    }

    void handleInquirySubmit(event, () => setValues(initialValues));
  }

  return (
    <form
      className="quote-form"
      action={INQUIRY_FORM_ACTION}
      method={INQUIRY_FORM_METHOD}
      onSubmit={handleSubmit}
      noValidate
    >
      <input type="hidden" name="_subject" value="New Inquiry from ChinaFreeWeight Website" />
      <input type="hidden" name="_template" value={INQUIRY_FORM_TEMPLATE} />
      <input type="hidden" name="_captcha" value={INQUIRY_FORM_CAPTCHA} />
      <input type="hidden" name="_next" value="https://www.chinafreeweight.com/contact?inquiry=sent#inquiry" />
      <input type="hidden" name="source" value="ChinaFreeWeight contact page" />
      <LeadAttributionFields language="en" />
      <input type="text" name="_honey" aria-hidden="true" className="spam-field" tabIndex={-1} autoComplete="off" />
      <label>
        Name <span className="required-mark">*</span>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          required
        />
        {errors.name && <small className="field-error">{errors.name}</small>}
      </label>

      <label>
        Email <span className="required-mark">*</span>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="name@company.com"
          aria-invalid={Boolean(errors.email)}
          required
        />
        {errors.email && <small className="field-error">{errors.email}</small>}
      </label>

      <label>
        Phone / WhatsApp (optional)
        <input
          type="tel"
          name="phone"
          value={values.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+1 555 123 4567"
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone && <small className="field-error">{errors.phone}</small>}
      </label>

      <label>
        Company Name
        <input
          type="text"
          name="company"
          value={values.company}
          onChange={(event) => updateField("company", event.target.value)}
          placeholder="Your company or gym name"
        />
      </label>

      <label>
        Country / Region
        <input
          type="text"
          name="country"
          value={values.country}
          onChange={(event) => updateField("country", event.target.value)}
          placeholder="United States / United Kingdom / Canada"
        />
      </label>

      <label>
        Product Demand
        <input
          type="text"
          name="productDemand"
          value={values.productDemand}
          onChange={(event) => updateField("productDemand", event.target.value)}
          placeholder="Dumbbells, weight plates, OEM, full gym solution..."
        />
      </label>

      <label>
        Product Category
        <select
          name="productCategory"
          value={values.productCategory}
          onChange={(event) => updateField("productCategory", event.target.value)}
        >
          <option value="">Select category</option>
          {productCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        Estimated Quantity
        <input
          type="text"
          name="quantity"
          value={values.quantity}
          onChange={(event) => updateField("quantity", event.target.value)}
          placeholder="e.g. 200 sets / 1 container"
        />
      </label>

      <label>
        Project Type
        <select
          name="projectType"
          value={values.projectType}
          onChange={(event) => updateField("projectType", event.target.value)}
        >
          <option value="">Select project type</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="full">
        Message
        <textarea
          name="message"
          value={values.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tell us quantity, logo needs, shipping country, budget, timeline, or gym project details."
        />
      </label>

      <label className="spam-field" aria-hidden="true" tabIndex={-1}>
        Website
        <input
          type="text"
          name="website" aria-hidden="true"
          tabIndex={-1}
          value={values.website}
          onChange={(event) => updateField("website", event.target.value)}
          autoComplete="off"
        />
      </label>

      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? inquiryCopy.en.sending : "Get My Quotation"} <Send size={20} />
      </button>

      <InquiryContactLine locale="en" />
      {showValidationError && (
        <div className="form-status error" role="alert">
          Please complete the required fields before submitting.
        </div>
      )}
      <InquiryStatus status={status} activationReason={activationReason} className={`form-status ${status}`} />
    </form>
  );
}
