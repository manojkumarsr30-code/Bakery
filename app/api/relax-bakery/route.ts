import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";

type JsonRecord = Record<string, unknown>;

type Customer = {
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

class InputError extends Error {}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredText(
  source: JsonRecord,
  key: string,
  label: string,
  maxLength: number,
): string {
  const raw = source[key];
  if (typeof raw !== "string" || !raw.trim()) {
    throw new InputError(`${label} is required.`);
  }
  const value = raw.trim();
  if (value.length > maxLength) {
    throw new InputError(`${label} is too long.`);
  }
  return value;
}

function validateEmail(email: string): void {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    throw new InputError("Enter a valid email address.");
  }
}

function validatePhone(phone: string): void {
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s().-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    throw new InputError("Enter a valid phone number.");
  }
}

function parseContact(data: JsonRecord) {
  const name = requiredText(data, "name", "Name", 120);
  const email = requiredText(data, "email", "Email", 254);
  const phone = requiredText(data, "phone", "Phone number", 40);
  const message = requiredText(data, "message", "Message", 5000);
  validateEmail(email);
  validatePhone(phone);
  return { name, email, phone, message };
}

function parseCustomer(value: unknown): Customer {
  if (!isRecord(value)) {
    throw new InputError("Customer details are required.");
  }

  const customer: Customer = {
    name: requiredText(value, "name", "Name", 120),
    email: requiredText(value, "email", "Email", 254),
    phone: requiredText(value, "phone", "Phone number", 40),
    doorNo: requiredText(value, "doorNo", "Door number", 120),
    street: requiredText(value, "street", "Street name", 180),
    city: requiredText(value, "city", "Town or city", 120),
    district: requiredText(value, "district", "District", 120),
    state: requiredText(value, "state", "State", 120),
    pincode: requiredText(value, "pincode", "Pincode", 6),
  };
  validateEmail(customer.email);
  validatePhone(customer.phone);
  if (!/^\d{6}$/.test(customer.pincode)) {
    throw new InputError("Enter a valid 6-digit pincode.");
  }
  return customer;
}

function parseOrder(data: JsonRecord, origin: string) {
  const customer = parseCustomer(data.customer);
  const orderType = data.orderType;
  if (orderType !== "Customized Order" && orderType !== "Box Packing") {
    throw new InputError("Choose a valid order type.");
  }

  const customizationDetails =
    typeof data.customizationDetails === "string"
      ? data.customizationDetails.trim()
      : "";
  if (customizationDetails.length > 2000) {
    throw new InputError("Customization details are too long.");
  }
  if (orderType === "Customized Order" && !customizationDetails) {
    throw new InputError("Customization details are required.");
  }

  if (!Array.isArray(data.items) || data.items.length < 1 || data.items.length > 50) {
    throw new InputError("The order must contain at least one valid product.");
  }

  const items = data.items.map((entry) => {
    if (!isRecord(entry)) {
      throw new InputError("An order item is invalid.");
    }

    const slug = requiredText(entry, "slug", "Product", 100);
    const product = getProduct(slug);
    if (!product) {
      throw new InputError("An order contains an unknown product.");
    }

    const quantity = entry.quantity;
    if (
      typeof quantity !== "number" ||
      !Number.isSafeInteger(quantity) ||
      quantity < 1 ||
      quantity > 9999
    ) {
      throw new InputError("A product quantity is invalid.");
    }

    let variant: string | undefined;
    if (entry.variant !== undefined && entry.variant !== null && entry.variant !== "") {
      if (typeof entry.variant !== "string" || !product.variants?.includes(entry.variant)) {
        throw new InputError("A product option is invalid.");
      }
      variant = entry.variant;
    }

    const imageUrl = new URL(product.img, origin);
    return {
      name: product.name,
      ...(imageUrl.protocol === "https:" ? { imageUrl: imageUrl.toString() } : {}),
      ...(variant ? { variant } : {}),
      quantity,
      ...(product.price === undefined
        ? {}
        : {
            unitPrice: product.price,
            subtotal: product.price * quantity,
          }),
    };
  });

  const totalAmount = items.every((item) => item.subtotal !== undefined)
    ? items.reduce((total, item) => total + (item.subtotal ?? 0), 0)
    : undefined;

  return {
    customer,
    orderType,
    customizationDetails: orderType === "Customized Order" ? customizationDetails : "",
    items,
    ...(totalAmount === undefined ? {} : { totalAmount }),
  };
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse("Request body must be valid JSON.", 400);
  }

  if (!isRecord(body)) {
    return errorResponse("Request body must be a JSON object.", 400);
  }
  if (body.action !== "place_order" && body.action !== "contact_enquiry") {
    return errorResponse("Unsupported action.", 400);
  }
  if (!isRecord(body.data)) {
    return errorResponse("Request data is required.", 400);
  }

  let data: ReturnType<typeof parseContact> | ReturnType<typeof parseOrder>;
  try {
    data =
      body.action === "contact_enquiry"
        ? parseContact(body.data)
        : parseOrder(body.data, new URL(request.url).origin);
  } catch (error) {
    if (error instanceof InputError) {
      return errorResponse(error.message, 400);
    }
    return errorResponse("Request data is invalid.", 400);
  }

  const webAppUrl = process.env.GOOGLE_APPS_SCRIPT_WEB_APP_URL;
  const sharedSecret = process.env.GOOGLE_APPS_SCRIPT_SHARED_SECRET;
  if (!webAppUrl || !sharedSecret) {
    return errorResponse("Email service is not configured.", 503);
  }

  let destination: URL;
  try {
    destination = new URL(webAppUrl);
  } catch {
    return errorResponse("Email service configuration is invalid.", 503);
  }
  if (
    destination.protocol !== "https:" ||
    destination.hostname !== "script.google.com" ||
    !destination.pathname.startsWith("/macros/s/") ||
    !destination.pathname.endsWith("/exec")
  ) {
    return errorResponse("Email service configuration is invalid.", 503);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: body.action,
        sharedSecret,
        data,
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    const responseText = await response.text();
    let scriptResponse: unknown;
    try {
      scriptResponse = JSON.parse(responseText);
    } catch {
      console.error("Email service returned an invalid response.", {
        status: response.status,
        contentType: response.headers.get("content-type"),
      });
      return errorResponse("Email service returned an invalid response.", 502);
    }

    if (!response.ok || !isRecord(scriptResponse) || scriptResponse.success !== true) {
      const message =
        isRecord(scriptResponse) && typeof scriptResponse.error === "string"
          ? scriptResponse.error
          : "Email service could not send the notification.";
      console.error("Email service rejected the notification.", {
        status: response.status,
        error: message,
      });
      return errorResponse(message, 502);
    }

    return NextResponse.json({ success: true });
  } catch {
    if (controller.signal.aborted) {
      console.error("Email service request timed out.");
      return errorResponse("Email service timed out. Please try again.", 504);
    }
    console.error("Email service request failed.");
    return errorResponse("Email service is temporarily unavailable.", 502);
  } finally {
    clearTimeout(timeout);
  }
}
