export type ContactEnquiryData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type OrderSubmissionData = {
  customer: {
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
  orderType: "Customized Order" | "Box Packing";
  customizationDetails: string;
  items: { slug: string; quantity: number; variant?: string }[];
};

type BakerySubmission =
  | { action: "contact_enquiry"; data: ContactEnquiryData }
  | { action: "place_order"; data: OrderSubmissionData };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function submitBakeryRequest(submission: BakerySubmission): Promise<void> {
  const response = await fetch("/api/relax-bakery", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });

  let result: unknown;
  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok || !isRecord(result) || result.success !== true) {
    const message =
      isRecord(result) && typeof result.error === "string"
        ? result.error
        : "We couldn't submit your request. Please try again.";
    throw new Error(message);
  }
}
