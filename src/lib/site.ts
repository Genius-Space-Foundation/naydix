export const site = {
  name: "NayDix Lit Makeover",
  shortName: "NayDix",
  tagline: "Beauty & Transformation",
  description:
    "Professional makeup, nails, brows, wig, bridal and training services in Ho, Ghana. Book one or more services at the studio or as a home service.",
  phoneDisplay: "054 045 8370",
  phoneTel: "+233540458370",
  whatsappNumber: "233540458370",
  instagramHandle: "@naydix_lit_makeover",
  instagramUrl: "https://www.instagram.com/naydix_lit_makeover",
  tiktokUrl: "https://www.tiktok.com/@naydix_lit_makeover",
  facebookUrl: "https://www.facebook.com/naydix_lit_makeover",
  address: {
    line1: "Ho, HTU – Southern Gate",
    country: "Ghana",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://naydixlitmakeover.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=NayDix+Lit+Makeover+Ho+HTU+Southern+Gate+Ghana",
} as const;

export const defaultWhatsAppMessage =
  "Hello NayDix Lit Makeover. I would like to enquire about your services and booking availability.";

export function whatsappLink(message: string = defaultWhatsAppMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Training", href: "/services/training" },
  { label: "Our Work", href: "/our-work" },
  { label: "Contact", href: "/contact" },
] as const;

export const fullAddress = `${site.address.line1}, ${site.address.country}`;
