const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 60 -> "₹60", 1250 -> "₹1,250" */
export function formatINR(amount: number): string {
  return inr.format(amount);
}

/** Builds a wa.me link with a prefilled message. */
export function whatsappLink(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
