import { landingPageData } from "@/content/landing";

export function getWhatsAppUrl(message: string) {
  const url = new URL(landingPageData.contact.whatsappUrl);
  url.searchParams.set("text", message);
  return url.toString();
}
