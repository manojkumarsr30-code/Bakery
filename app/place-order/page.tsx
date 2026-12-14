"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Img from "@/components/Img";
import { useCart, type Line } from "@/components/CartProvider";
import { getProduct, inr, type Product } from "@/lib/products";
import { submitBakeryRequest } from "@/lib/relaxBakeryApi";

type OrderType = "customized" | "box-packing";
type CustomerDetails = {
  name: string;
  email: string;
  phone: string;
  doorNo: string;
  street: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
};
type CustomerField = keyof CustomerDetails;
type ErrorField = CustomerField | "orderType" | "customization";
type FormErrors = Partial<Record<ErrorField, string>>;
type OrderItem = { line: Line; product: Product };
type Confirmation = {
  customer: CustomerDetails;
  orderType: OrderType;
  customization: string;
  items: OrderItem[];
  total: number | undefined;
};

const initialDetails: CustomerDetails = {
  name: "",
  email: "",
  phone: "",
  doorNo: "",
  street: "",
  city: "",
  district: "",
  state: "",
  pincode: "",
};

const fields: { key: CustomerField; label: string; placeholder: string; type?: string; autoComplete?: string; inputMode?: "text" | "email" | "tel" | "numeric"; fullWidth?: boolean }[] = [
  { key: "name", label: "NAME", placeholder: "Enter your full name", autoComplete: "name" },
  { key: "email", label: "EMAIL", placeholder: "Enter your email address", type: "email", autoComplete: "email", inputMode: "email" },
  { key: "phone", label: "PHONE NUMBER", placeholder: "Enter your phone number", type: "tel", autoComplete: "tel", inputMode: "tel" },
  { key: "doorNo", label: "DOOR NO", placeholder: "Enter your door number", autoComplete: "address-line1" },
  { key: "street", label: "STREET NAME", placeholder: "Enter your street name", autoComplete: "address-line2" },
  { key: "city", label: "TOWN / CITY", placeholder: "Enter your town or city", autoComplete: "address-level2" },
  { key: "district", label: "DISTRICT", placeholder: "Enter your district" },
  { key: "state", label: "STATE", placeholder: "Enter your state", autoComplete: "address-level1" },
  { key: "pincode", label: "PINCODE", placeholder: "Enter your 6-digit pincode", autoComplete: "postal-code", inputMode: "numeric", fullWidth: true },
];

function validateField(field: CustomerField, value: string): string | undefined {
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
  if (field === "pincode" && !/^\d{6}$/.test(trimmed)) {
    return "Enter a valid 6-digit pincode.";
  }
}

function OrderItems({ items, showPrices = true }: { items: OrderItem[]; showPrices?: boolean }) {
  return <ul className="divide-y divide-choc/10">
    {items.map(({ line, product }) => <li key={`${product.slug}-${line.variant ?? ""}`} className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
        <Img src={product.img} alt={product.name} className="h-full w-full" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg leading-snug">{product.name}</p>
        {line.variant && <p className="mt-1 text-sm opacity-70">{line.variant}</p>}
        {showPrices && product.price !== undefined && <p className="mt-2 text-sm opacity-75">Qty {line.qty} × {inr(product.price)}</p>}
      </div>
      {showPrices && product.price !== undefined && <p className="shrink-0 pt-1 text-right text-sm font-semibold"><span className="mb-1 block text-xs font-normal opacity-70">Subtotal</span>{inr(product.price * line.qty)}</p>}
    </li>)}
  </ul>;
}

export default function PlaceOrderPage() {
  const { lines, remove } = useCart();
  const [cartReady, setCartReady] = useState(false);
  const [details, setDetails] = useState<CustomerDetails>(initialDetails);
  const [orderType, setOrderType] = useState<OrderType | "">("");
  const [customization, setCustomization] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const submissionLock = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setCartReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product ? [{ line, product }] : [];
  });
  const hasUnpricedItems = items.some(({ product }) => product.price === undefined);
  const total = items.reduce((sum, { line, product }) => sum + (product.price ?? 0) * line.qty, 0);

  const updateField = (field: CustomerField, value: string) => {
    setSubmitError("");
    setDetails((current) => ({ ...current, [field]: value }));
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

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    fields.forEach(({ key }) => {
      const error = validateField(key, details[key]);
      if (error) next[key] = error;
    });
    if (!orderType) next.orderType = "Choose an order type.";
    if (orderType === "customized" && !customization.trim()) {
      next.customization = "Enter your customization details.";
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionLock.current) return;
    setSubmitError("");
    setAttempted(true);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    if (!orderType) return;

    submissionLock.current = true;
    setSubmitting(true);
    try {
      await submitBakeryRequest({
        action: "place_order",
        data: {
          customer: {
            name: details.name.trim(),
            email: details.email.trim(),
            phone: details.phone.trim(),
            doorNo: details.doorNo.trim(),
            street: details.street.trim(),
            city: details.city.trim(),
            district: details.district.trim(),
            state: details.state.trim(),
            pincode: details.pincode.trim(),
          },
          orderType: orderType === "customized" ? "Customized Order" : "Box Packing",
          customizationDetails: orderType === "customized" ? customization.trim() : "",
          items: lines.map(({ slug, qty, variant }) => ({
            slug,
            quantity: qty,
            ...(variant ? { variant } : {}),
          })),
        },
      });
      setConfirmation({
        customer: details,
        orderType,
        customization,
        items,
        total: hasUnpricedItems ? undefined : total,
      });
      lines.forEach(({ slug, variant }) => remove(slug, variant));
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We couldn't send your order. Please try again later.",
      );
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  };

  const inputClass = "mt-2 w-full min-w-0 rounded-xl border border-choc/10 bg-white/80 px-4 py-3 text-base text-choc outline-none transition placeholder:text-choc/45 focus:border-caramel focus:ring-2 focus:ring-caramel/20";

  if (!cartReady) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm opacity-70 md:px-8" role="status">Preparing your order…</div>;
  }

  if (!items.length) {
    return <div className="mx-auto max-w-3xl px-4 py-20 text-center md:px-8">
      <h1 className="font-display text-4xl sm:text-5xl">Complete Your Order</h1>
      <p className="mt-4 opacity-75">Your cart is empty. Add something freshly baked to get started.</p>
      <Link href="/menu" className="btn btn-dark mt-8">Browse the menu</Link>
    </div>;
  }

  if (confirmation) {
    return <div className="mx-auto max-w-4xl px-4 py-14 md:px-8">
      <div className="rounded-3xl bg-butter px-6 py-10 text-center sm:px-10">
        <motion.div
          initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-choc text-cream"
        >
          <motion.svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
            <motion.path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.35 }} />
          </motion.svg>
        </motion.div>
        <h1 className="mt-6 font-display text-3xl sm:text-4xl">{confirmation.total === undefined ? "Your order request has been sent!" : "🎉 Your order has been placed successfully!"}</h1>
        <p className="mt-4">Thank you for choosing RELAX BAKERY. We appreciate your order.</p>
        {confirmation.total === undefined && <p className="mt-2 text-sm opacity-75">The bakery will confirm pricing before your order is finalized. No payment was collected.</p>}
      </div>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <section className="rounded-3xl border border-choc/10 bg-cream p-6">
          <h2 className="font-display text-2xl">Order details</h2>
          <p className="mt-4"><span className="font-semibold">Name:</span> {confirmation.customer.name}</p>
          <p className="mt-2"><span className="font-semibold">Order type:</span> {confirmation.orderType === "customized" ? "Customized Order" : "Box Packing"}</p>
          {confirmation.orderType === "customized" && <p className="mt-2"><span className="font-semibold">Customization:</span> {confirmation.customization}</p>}
        </section>
        <section className="rounded-3xl border border-choc/10 bg-cream p-6">
          <h2 className="font-display text-2xl">Your treats</h2>
          <div className="mt-4"><OrderItems items={confirmation.items} showPrices={confirmation.total !== undefined} /></div>
          {confirmation.total !== undefined
            ? <div className="mt-5 flex justify-between border-t border-choc/15 pt-4 font-semibold"><span>Total</span><span>{inr(confirmation.total)}</span></div>
            : <p className="mt-5 border-t border-choc/15 pt-4 text-sm opacity-75">Pricing will be confirmed by the bakery.</p>}
        </section>
      </div>
      <div className="mt-8 text-center">
        <Link href="/" className="btn btn-dark">Back to Home</Link>
      </div>
    </div>;
  }

  return <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
    <header className="mb-10 max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[.25em] text-caramel">RELAX BAKERY</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Complete Your Order</h1>
      <p className="mt-4 text-base opacity-75 sm:text-lg">{hasUnpricedItems ? "Send your order request and the bakery will confirm pricing with you." : "Just a few details and your favourite bakery treats are ready to be ordered."}</p>
    </header>

    <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.8fr)] xl:gap-12">
      <aside className="order-1 rounded-3xl bg-butter p-6 sm:p-8 xl:order-2">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <span className="rounded-full bg-cream/70 px-3 py-1 text-xs font-medium">{items.length} {items.length === 1 ? "item" : "items"}</span>
        </div>
        <div className="mt-6"><OrderItems items={items} showPrices={!hasUnpricedItems} /></div>
        {hasUnpricedItems
          ? <p className="mt-6 border-t border-choc/15 pt-5 text-sm opacity-75">Pricing will be confirmed by the bakery. No payment is collected at this step.</p>
          : <div className="mt-6 flex justify-between border-t border-choc/15 pt-5 font-display text-xl">
            <span>Total</span><span>{inr(total)}</span>
          </div>}
      </aside>

      <section className="order-2 rounded-3xl border border-choc/10 bg-cream p-5 sm:p-8 xl:order-1">
        <h2 className="font-display text-3xl">Customer Details</h2>
        <form className="mt-7" noValidate onSubmit={handleSubmit}>
          <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
            {fields.map(({ key, label, placeholder, type = "text", autoComplete, inputMode, fullWidth }) => {
              const errorId = `${key}-error`;
              return <label key={key} className={`block min-w-0 text-xs font-semibold tracking-[.12em] ${fullWidth ? "sm:col-span-2" : ""}`}>
                {label}
                <input
                  type={type}
                  name={key}
                  required
                  autoComplete={autoComplete}
                  inputMode={inputMode}
                  maxLength={key === "pincode" ? 6 : undefined}
                  pattern={key === "pincode" ? "[0-9]{6}" : undefined}
                  placeholder={placeholder}
                  value={details[key]}
                  onChange={(event) => updateField(key, event.target.value)}
                  aria-invalid={Boolean(errors[key])}
                  aria-describedby={errors[key] ? errorId : undefined}
                  className={`${inputClass} ${errors[key] ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
                />
                {errors[key] && <span id={errorId} className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors[key]}</span>}
              </label>;
            })}
          </div>

          <fieldset className="mt-8">
            <legend className="font-display text-2xl">Choose Your Order Type</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {([
                { value: "customized", title: "Customized Order", description: "Add a personal touch to your treats." },
                { value: "box-packing", title: "Box Packing", description: "Pack your treats together in a box." },
              ] as const).map((option) => <label key={option.value} className={`flex min-h-24 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${orderType === option.value ? "border-caramel bg-butter/70 ring-2 ring-caramel/20" : "border-choc/15 bg-white/60 hover:border-caramel/60"}`}>
                <input
                  type="radio"
                  name="orderType"
                  value={option.value}
                  required
                  checked={orderType === option.value}
                  onChange={() => {
                    setSubmitError("");
                    setOrderType(option.value);
                    setErrors((current) => ({ ...current, orderType: undefined, customization: option.value === "customized" ? current.customization : undefined }));
                  }}
                  className="mt-1 h-4 w-4 accent-caramel"
                />
                <span>
                  <span className="block font-semibold">{option.title}</span>
                  <span className="mt-1 block text-sm opacity-70">{option.description}</span>
                </span>
              </label>)}
            </div>
            {errors.orderType && <p className="mt-2 text-sm text-red-800" role="alert">{errors.orderType}</p>}
          </fieldset>

          {orderType === "customized" && <label className="mt-6 block text-xs font-semibold tracking-[.12em]">
            CUSTOMIZATION DETAILS
            <textarea
              name="customization"
              rows={4}
              required
              placeholder="Describe your customization requirements..."
              value={customization}
              onChange={(event) => {
                setSubmitError("");
                setCustomization(event.target.value);
                if (attempted) setErrors((current) => ({ ...current, customization: event.target.value.trim() ? undefined : "Enter your customization details." }));
              }}
              aria-invalid={Boolean(errors.customization)}
              aria-describedby={errors.customization ? "customization-error" : undefined}
              className={`${inputClass} resize-y ${errors.customization ? "border-red-700 focus:border-red-700 focus:ring-red-700/20" : ""}`}
            />
            {errors.customization && <span id="customization-error" className="mt-1 block text-sm font-normal tracking-normal text-red-800">{errors.customization}</span>}
          </label>}
          {orderType === "box-packing" && <p className="mt-6 rounded-xl bg-butter/60 px-4 py-3 text-sm font-medium">Box Packing Selected</p>}

          {submitError && <p role="alert" className="mt-6 rounded-xl bg-red-100 px-4 py-3 text-sm text-red-900">{submitError}</p>}

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-bl-md rounded-br-3xl rounded-tl-3xl rounded-tr-3xl bg-choc px-8 py-3 text-sm font-semibold tracking-[.16em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel hover:shadow-lg active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-cream/40 border-t-cream" />}
            {submitting ? "PLACING ORDER..." : "SUBMIT ORDER"}
          </button>
        </form>
      </section>
    </div>
  </div>;
}
