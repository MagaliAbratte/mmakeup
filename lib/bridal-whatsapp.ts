import { bridalData } from "@/content/bridal";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export function getBridalWhatsAppUrl(inquiryId?: string) {
  const message = inquiryId
    ? `¡Hola! Estoy organizando mi casamiento y me gustaría consultar disponibilidad para ${inquiryId}.`
    : bridalData.contact.message;
  return getWhatsAppUrl(message);
}
