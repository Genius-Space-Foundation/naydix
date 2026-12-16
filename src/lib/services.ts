export type ServiceCategory =
  | "Makeup"
  | "Nails"
  | "Brows"
  | "Wig Services"
  | "Bridal"
  | "Training"
  | "Products";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceHighlight {
  title: string;
  body: string;
}

export interface Service {
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  shortDescription: string;
  description: string[];
  image: string;
  imageAlt: string;
  keywords: string[];
  highlights: ServiceHighlight[];
  faqs: ServiceFaq[];
  featured?: boolean;
  /** Products are sold, not scheduled. They show an enquiry CTA instead of booking. */
  bookable: boolean;
}

const commonFaqs: ServiceFaq[] = [
  {
    question: "How do I book this service?",
    answer:
      "Use the Book button to open the booking panel, or visit the booking page. Choose one or more services, a date and a time. You can also send a WhatsApp message and our team will help you find a slot.",
  },
  {
    question: "Can I book more than one service?",
    answer:
      "Yes. Select all the services you want when you book. Our team will confirm the time needed for your full appointment before your visit.",
  },
  {
    question: "Do you offer home service?",
    answer:
      "Yes. We are available to travel if you want a home service. Choose Home service when you book and share your address so we can confirm the details with you.",
  },
  {
    question: "Do you offer training?",
    answer:
      "Yes. We offer training in all the services we provide. Choose Training when you book, or send us a message about the skill you want to learn.",
  },
  {
    question: "Why is there no price on this page?",
    answer:
      "Prices depend on the look, hair or products you choose. Send us a message and we will confirm the price for your specific request before your appointment.",
  },
  {
    question: "Where is NayDix Lit Makeover?",
    answer:
      "We are at Ho, HTU – Southern Gate, Ghana. Call 054 045 8370 if you need help finding us.",
  },
];

export const services: Service[] = [
  {
    slug: "makeup",
    name: "Makeup",
    category: "Makeup",
    tagline: "Soft glam, occasion and editorial looks",
    shortDescription:
      "Professional makeup for special occasions, photoshoots and everyday glam, matched to your skin tone and personal style.",
    description: [
      "Makeup at NayDix Lit Makeover is designed around you. We start with your skin, your outfit and the occasion, then build a look that feels like your best self.",
      "Choose a soft, natural finish or a full glam look. Every appointment includes a short consultation so the shades, finish and style match what you have in mind.",
    ],
    image: "/images/service-makeup.jpg",
    imageAlt: "Close-up of a soft glam makeup look with warm eyeshadow and glowing skin",
    keywords: ["makeup", "glam", "bridal makeup", "photoshoot", "face", "beauty", "soft glam"],
    highlights: [
      {
        title: "Skin prep and shade matching",
        body: "We prepare your skin and match products to your tone so the finish looks natural in photos and in person.",
      },
      {
        title: "A look designed with you",
        body: "Bring your inspiration or describe the mood. We plan the eyes, lips and finish together before we start.",
      },
      {
        title: "Long-wear finishing",
        body: "The look is set to hold through your event, from the ceremony to the last photo.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Can I bring my own inspiration photos?",
        answer:
          "Yes. Inspiration photos help us understand the look you want. We will tell you what works best for your skin and the occasion.",
      },
    ],
    featured: true,
    bookable: true,
  },
  {
    slug: "nails-extension",
    name: "Nails Extension",
    category: "Nails",
    tagline: "Shaped, finished and styled to your taste",
    shortDescription:
      "Nail extensions in the shape, length and finish you prefer, from clean natural sets to bold statement designs.",
    description: [
      "Our nail extension service gives you a neat, polished set in the shape and length you like. Choose a simple finish or a detailed design.",
      "Tell us the look you want when you book. We will confirm the design, products and timing with you before your appointment.",
    ],
    image: "/images/service-nails.jpg",
    imageAlt: "Manicured hands with long almond-shaped nail extensions in nude and burnt orange",
    keywords: ["nails", "nail extension", "manicure", "acrylic", "gel", "nail art", "beauty"],
    highlights: [
      {
        title: "Shape and length of your choice",
        body: "Almond, square, coffin or another shape. We agree the set before we begin.",
      },
      {
        title: "Finish and design options",
        body: "From a clean nude set to colour, chrome or art details, the design is planned with you.",
      },
      {
        title: "Neat, comfortable finish",
        body: "The set is shaped and finished so it feels comfortable and looks clean.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Can I request a specific nail design?",
        answer:
          "Yes. Send a photo on WhatsApp before your appointment so we can confirm the design and any extra time it needs.",
      },
    ],
    bookable: true,
  },
  {
    slug: "permanent-brow",
    name: "Permanent Brow",
    category: "Brows",
    tagline: "Defined brows that hold their shape",
    shortDescription:
      "Semi-permanent brow work that shapes and defines your eyebrows for a fuller, more balanced look.",
    description: [
      "Permanent brow work helps you keep a defined brow shape with less daily filling. We plan the shape around your face before any work starts.",
      "Because brow work is personal, we discuss the shape, shade and aftercare with you first. Message us to ask about the process and what to expect.",
    ],
    image: "/images/service-brows.jpg",
    imageAlt: "Close-up of defined, shaped eyebrows on glowing skin",
    keywords: ["brows", "permanent brow", "eyebrow", "microblading", "brow shaping", "beauty"],
    highlights: [
      {
        title: "Shape planned for your face",
        body: "We map the brow shape to your features so the result looks balanced and natural.",
      },
      {
        title: "Shade matched to your hair",
        body: "The colour is chosen to sit well with your natural brow hair and skin tone.",
      },
      {
        title: "Aftercare guidance",
        body: "You receive clear aftercare instructions to help your brows heal well.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Should I ask questions before booking brow work?",
        answer:
          "Yes. Send us a message with a clear photo of your brows. We will explain the options and answer your questions before you book.",
      },
    ],
    bookable: true,
  },
  {
    slug: "wig-making",
    name: "Wig Making",
    category: "Wig Services",
    tagline: "Custom wigs built to your measurements",
    shortDescription:
      "Custom wig construction with the cap size, density and style you want, made to fit you properly.",
    description: [
      "Wig making is the craft behind a natural-looking install. We build the wig to your head measurements, with the density, parting and finish you prefer.",
      "Bring your own hair or discuss the options with us. We will confirm the style, timeline and price for your custom wig before work begins.",
    ],
    image: "/images/service-wig-making.jpg",
    imageAlt: "Hands crafting a lace wig on a wig head with pins and hair strands",
    keywords: ["wig", "wig making", "custom wig", "lace wig", "hair", "wig cap", "beauty"],
    highlights: [
      {
        title: "Made to your measurements",
        body: "The cap is built to fit your head so the wig sits comfortably and looks natural.",
      },
      {
        title: "Your choice of density and parting",
        body: "We agree the density, lace and parting style before construction starts.",
      },
      {
        title: "Craft-focused finish",
        body: "Hairline, knots and finishing are handled with care so the wig looks clean and realistic.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "How long does a custom wig take?",
        answer:
          "Timing depends on the style and the hair you choose. Send us your request and we will confirm the timeline before you commit.",
      },
    ],
    featured: true,
    bookable: true,
  },
  {
    slug: "wig-installation-styling",
    name: "Wig Installation & Styling",
    category: "Wig Services",
    tagline: "A natural hairline and a styled finish",
    shortDescription:
      "Professional wig installation and styling for a secure, natural-looking finish that suits your face and outfit.",
    description: [
      "A good install makes the difference between a wig that looks like a wig and hair that looks like yours. We prepare your natural hair, fit the unit and style it to suit you.",
      "Choose a sleek look, soft waves, curls or a custom style. Tell us what you have in mind when you book so we can plan the appointment.",
    ],
    image: "/images/service-wig-installation.jpg",
    imageAlt: "Woman with a long wavy lace front wig installed and styled",
    keywords: ["wig", "installation", "styling", "lace front", "frontal", "hair", "beauty"],
    highlights: [
      {
        title: "Careful prep and fit",
        body: "Your natural hair is prepared and the unit is fitted so it sits flat and secure.",
      },
      {
        title: "Natural-looking hairline",
        body: "The lace is blended and finished so the hairline reads naturally.",
      },
      {
        title: "Styled for the occasion",
        body: "Sleek, wavy, curly or pinned. The style is set to match your look for the day.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Can you install a wig I already own?",
        answer:
          "Yes. Bring your unit or send a photo before your appointment so we can confirm the install and styling plan.",
      },
    ],
    featured: true,
    bookable: true,
  },
  {
    slug: "bridal-hair-styling",
    name: "Bridal Hair Styling",
    category: "Bridal",
    tagline: "Bridal hair planned around your day",
    shortDescription:
      "Bridal hair styling for your wedding day, engagement or traditional ceremony, planned around your dress and veil.",
    description: [
      "Bridal hair should hold from the first photo to the last dance. We plan the style around your dress, veil, accessories and the shape of your face.",
      "Book early so we can discuss your look, a trial if you want one, and the timing for your day. Message us to plan your bridal appointment.",
    ],
    image: "/images/service-bridal.jpg",
    imageAlt: "Bride with a sleek low bridal bun, soft glam makeup and pearl earrings",
    keywords: ["bridal", "wedding", "bride", "bridal hair", "updo", "engagement", "traditional wedding"],
    highlights: [
      {
        title: "Style planned with your dress",
        body: "We look at your dress, veil and accessories so the hair works with the full look.",
      },
      {
        title: "A style that holds",
        body: "The hair is set to stay in place through the ceremony, photos and reception.",
      },
      {
        title: "Timing for your day",
        body: "We plan the appointment around your ceremony time so you are ready with time to spare.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Should I book a bridal trial?",
        answer:
          "A trial helps you see the style before the day. Ask us about a trial when you send your wedding date and venue details.",
      },
      {
        question: "Can you travel to the venue?",
        answer:
          "Yes. We are available to travel if you want a home service. Choose Home service when you book and share the address so we can confirm the details for your date.",
      },
    ],
    featured: true,
    bookable: true,
  },
  {
    slug: "wig-ventilation",
    name: "Wig Ventilation",
    category: "Wig Services",
    tagline: "Hand-knotted lace for a natural hairline",
    shortDescription:
      "Hand ventilation of lace wigs, closures and frontals for a finer, more natural hairline.",
    description: [
      "Ventilation is the hand-knotting of hair into lace. It gives a softer hairline and a more natural finish than machine-made lace.",
      "We ventilate closures, frontals and full lace units. Send us photos of your lace and the result you want, and we will confirm what is possible.",
    ],
    image: "/images/service-wig-ventilation.jpg",
    imageAlt: "Hands knotting hair strands into lace with a ventilation needle",
    keywords: ["wig", "ventilation", "lace", "frontal", "closure", "hand tied", "hairline"],
    highlights: [
      {
        title: "Hand-knotted lace",
        body: "Hair is knotted strand by strand for a finer, more natural hairline.",
      },
      {
        title: "Closures and frontals",
        body: "We ventilate closures, frontals and full lace units to your preferred density.",
      },
      {
        title: "Density you choose",
        body: "Tell us how full you want the hairline and parting, and we will match it.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Can you ventilate lace I already have?",
        answer:
          "Send clear photos of your lace on WhatsApp. We will check the lace type and tell you what result is possible.",
      },
    ],
    bookable: true,
  },
  {
    slug: "training",
    name: "Training",
    category: "Training",
    tagline: "Learn the skills behind every service we offer",
    shortDescription:
      "Training in all the services we provide, planned around the skill you want to learn and your current level.",
    description: [
      "We offer training in all the services we provide. If you want to learn makeup, nail extensions, permanent brows, wig making, wig installation and styling, bridal hair styling or wig ventilation, tell us which skill you want to build.",
      "Training is planned around the service you choose and what you already know. Send us a message about the skill you want to learn, or choose Training when you book. Our team will confirm the training plan, timing and price with you before you start.",
    ],
    image: "/images/service-training.jpg",
    imageAlt: "Beauty professional teaching makeup application to a learner in a studio",
    keywords: [
      "training",
      "learn",
      "class",
      "makeup training",
      "nail training",
      "wig training",
      "bridal training",
      "brow training",
      "beauty school",
    ],
    highlights: [
      {
        title: "Training in every service we offer",
        body: "Makeup, nails, brows, wig services and bridal hair styling. Tell us which one you want to learn.",
      },
      {
        title: "Planned around your level",
        body: "Share what you already know and what you want to practise. We will confirm the focus of the training with you.",
      },
      {
        title: "Clear details before you book",
        body: "Timing and price depend on the skill you choose. We confirm both with you before your training starts.",
      },
    ],
    faqs: [
      ...commonFaqs,
      {
        question: "Do I need experience to start training?",
        answer:
          "Tell us your current level when you enquire. We will confirm what training is possible for the skill you want to learn.",
      },
    ],
    bookable: true,
  },
  {
    slug: "makeup-products",
    name: "Quality Makeup Products",
    category: "Products",
    tagline: "Products we trust for your own kit",
    shortDescription:
      "A selection of quality makeup products for your personal kit, recommended by the NayDix team.",
    description: [
      "We stock makeup products we use and trust in the studio. Ask us what suits your skin tone, skin type and the looks you like to wear.",
      "Product availability changes, so message us for what is currently in stock and the price. We will not list a product we cannot confirm.",
    ],
    image: "/images/service-products.jpg",
    imageAlt: "Premium makeup products arranged on cream fabric",
    keywords: ["products", "makeup products", "lipstick", "foundation", "shop", "beauty products"],
    highlights: [
      {
        title: "Recommended by our team",
        body: "We suggest products we use in the studio and know well.",
      },
      {
        title: "Shade help",
        body: "Tell us your skin tone and type and we will help you choose a match.",
      },
      {
        title: "Ask about stock",
        body: "Message us for current stock and prices before you visit.",
      },
    ],
    faqs: [
      {
        question: "How do I buy a product?",
        answer:
          "Message us on WhatsApp with the product you want. We will confirm stock, price and how to collect or receive it.",
      },
      {
        question: "Can I see the products in person?",
        answer:
          "Yes. Visit us at Ho, HTU – Southern Gate, or message first to check that the item you want is in stock.",
      },
    ],
    bookable: false,
  },
];

export const serviceCategories: Array<"All Services" | ServiceCategory> = [
  "All Services",
  "Makeup",
  "Nails",
  "Brows",
  "Wig Services",
  "Bridal",
  "Training",
  "Products",
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured);
}

export function getRelatedServices(service: Service, limit = 3): Service[] {
  const sameCategory = services.filter(
    (item) => item.slug !== service.slug && item.category === service.category,
  );
  const others = services.filter(
    (item) => item.slug !== service.slug && item.category !== service.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function searchServices(query: string, category: string): Service[] {
  const term = query.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCategory = category === "All Services" || service.category === category;
    if (!matchesCategory) return false;
    if (!term) return true;
    const haystack = [
      service.name,
      service.category,
      service.tagline,
      service.shortDescription,
      ...service.description,
      ...service.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  });
}
