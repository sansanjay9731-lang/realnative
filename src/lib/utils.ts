import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function rupees(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

/** Build a WhatsApp click-to-chat URL with prefilled message. */
export function whatsappLink(
  phone: string,
  message: string,
): string {
  const cleaned = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
