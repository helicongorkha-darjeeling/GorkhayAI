export const site = {
  name: "GorkhayAI",
  // www is the host that answers. The apex 307s here, so canonical and social URLs use www.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gorkhayai.com").replace(/\/$/, ""),
  title: "GorkhayAI · Front and back office for your hotel, from your phone",
  description:
    "GorkhayAI builds internal hotel software, dashboards, websites and AI booking for hill hotels and homestays. Run your front desk, transport and enquiries from your phone, anywhere in the world. Made in Darjeeling.",
  founder: "Upesh Bishwakarma",
  location: "Darjeeling, West Bengal, India",
  // Digits only, with country code. NEXT_PUBLIC_WHATSAPP_NUMBER overrides it.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918882621953",
  phone: "+91 88826 21953",
  phoneHref: "tel:+918882621953",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "ceo@gorkhayai.com",
  caseStudyUrl: "https://mainalihospitality.com",
} as const;

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#insights", label: "Insights" },
  { href: "/#about", label: "About" },
] as const;

/** Null if no WhatsApp number is configured. An empty wa.me link is a dead end. */
export function whatsappLink(text = "Hi GorkhayAI, I'd like to talk about my property.") {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
