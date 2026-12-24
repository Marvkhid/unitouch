import { site } from "@/data/site";
import { formatNaira } from "@/lib/format";

/**
 * Builds a wa.me link carrying a pre-filled message, so a booking or an
 * order lands in the business's WhatsApp with no manual re-typing.
 */
export function buildWhatsAppLink(message: string, number: string = site.whatsapp) {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${number}?text=${encoded}`;
}

export function buildBookingMessage(input: {
  service: string;
  date?: string;
  time?: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
}) {
  const lines = [
    `Hi UNITOUCH, I'd like to book an experience.`,
    ``,
    `Service: ${input.service}`,
    input.date ? `Preferred date: ${input.date}` : null,
    input.time ? `Preferred time: ${input.time}` : null,
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    input.email ? `Email: ${input.email}` : null,
    input.notes ? `Notes: ${input.notes}` : null,
  ].filter(Boolean);

  return lines.join("\n");
}

export type OrderLine = {
  name: string;
  quantity: number;
  price: number;
  size?: string;
};

export function buildOrderMessage(items: OrderLine[], total?: number) {
  const lines = [
    `Hi UNITOUCH, I'd like to order the following:`,
    ``,
    ...items.map(
      (item) =>
        `• ${item.name}${item.size ? ` (${item.size})` : ""} × ${item.quantity} — ${formatNaira(
          item.price * item.quantity
        )}`
    ),
    ``,
    typeof total === "number" ? `Estimated total: ${formatNaira(total)}` : null,
    `Please confirm availability, delivery and payment.`,
  ].filter(Boolean);

  return lines.join("\n");
}
