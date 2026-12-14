"use client";

import { useState } from "react";
import { submitBakeryRequest } from "@/lib/relaxBakeryApi";

type Field = "name" | "email" | "phone" | "message";
type FormValues = Record<Field, string>;
type FormErrors = Partial<Record<Field, string>>;

const initialValues: FormValues = { name: "", email: "", phone: "", message: "" };
const durozenMapQuery = encodeURIComponent(
  "Durozen Technologies Pvt. Ltd., 6/54A, Melapatti, N. Pudupatti, Namakkal, Tamil Nadu 637020, India",
);

function validateField(field: Field, value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "This field is required.";
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return "Enter a valid email address.";
  }
  if (field === "phone") {
    const digits = trimmed.replace(/\D/g, "");
    if (!/^\+?[\d\s().-]+$/.test(trimmed) || digits.length < 7 || digits.length > 15) {
      return "Enter a valid phone number.";
    }
  }
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as Field[]).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

export default function Page() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const updateField = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
    setSubmitError("");
    if (attempted) {
      setErrors((current) => {
        const next = { ...current };
        const error = validateField(field, value);
        if (error) next[field] = error;
        else delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);
    setSubmitted(false);
    setSubmitError("");
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitBakeryRequest({
        action: "contact_enquiry",
        data: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          message: values.message.trim(),
        },
      });
      setSubmitted(true);
      setValues(initialValues);
      setErrors({});
      setAttempted(false);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We couldn't send your message. Please try again later.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "mt-2 w-full rounded-xl border border-choc/10 bg-cream px-4 py-3 text-base text-choc outline-none transition focus:border-caramel focus:ring-2 focus:ring-caramel/20";

  return <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 md:px-8 xl:grid-cols-2 xl:gap-12">
    <div>
      <h1 className="font-display text-5xl">Contact Us</h1>
      <address className="mt-6 space-y-2 text-lg not-italic">
        <p>No. 41, Ashok Nagar, Velacherry, Chennai – 600 042.</p>
        <p>Phone: <a className="underline underline-offset-4" href="tel:+918122339694">81223 39694</a></p>
      </address>
      <a className="btn btn-line mt-6" target="_blank" rel="noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=6%2F54A%2C+Melapatti%2C+N.+Pudupatti%2C+Namakkal%2C+Tamil+Nadu+637020">Get Directions</a>
      <section aria-labelledby="durozen-heading" className="mt-10">
        <h2 id="durozen-heading" className="font-display text-3xl">DUROZEN TECHNOLOGIES</h2>
        <div className="mt-4 overflow-hidden rounded-3xl">
          <iframe
            title="Durozen Technologies Pvt. Ltd. location"
            src={`https://www.google.com/maps?q=${durozenMapQuery}&output=embed`}
            className="h-72 w-full border-0 sm:h-96"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>

    <div className="rounded-3xl bg-butter p-6 sm:p-8">
      <h2 className="font-display text-3xl">We’d love to hear from you</h2>
      <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-xs font-semibold tracking-[.12em]">
            NAME
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onBlur={() => setErrors((current) => ({ ...current, name: validateField("name", values.name) }))}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={inputClass}
            />
            {errors.name && <span id="name-error" className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors.name}</span>}
          </label>

          <label className="block text-xs font-semibold tracking-[.12em]">
            EMAIL
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email address"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              onBlur={() => setErrors((current) => ({ ...current, email: validateField("email", values.email) }))}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={inputClass}
            />
            {errors.email && <span id="email-error" className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors.email}</span>}
          </label>
        </div>

        <label className="block text-xs font-semibold tracking-[.12em]">
          PHONE NUMBER
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Enter your phone number"
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            onBlur={() => setErrors((current) => ({ ...current, phone: validateField("phone", values.phone) }))}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
          {errors.phone && <span id="phone-error" className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors.phone}</span>}
        </label>

        <label className="block text-xs font-semibold tracking-[.12em]">
          MESSAGE
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us how we can help you..."
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            onBlur={() => setErrors((current) => ({ ...current, message: validateField("message", values.message) }))}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputClass} resize-y`}
          />
          {errors.message && <span id="message-error" className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors.message}</span>}
        </label>

        {submitted && <p role="status" className="rounded-xl bg-cream px-4 py-3 text-sm text-choc">Your message has been sent successfully.</p>}
        {submitError && <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900">{submitError}</p>}

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-bl-md rounded-br-3xl rounded-tl-3xl rounded-tr-3xl bg-choc px-8 py-3 text-sm font-semibold tracking-[.16em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel hover:shadow-lg active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />}
          SUBMIT
        </button>
      </form>
    </div>
  </div>;
}
