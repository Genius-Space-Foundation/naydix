export type GalleryCategory = "Makeup" | "Nails" | "Wigs" | "Bridal" | "Brows";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  /** Tall items take two rows in the masonry layout. */
  tall?: boolean;
}

/**
 * Demonstration imagery. These are not NayDix customer photos.
 * Replace each file in /public/images with real portfolio work before launch.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/hero.jpg",
    alt: "Soft glam makeup portrait with warm eyeshadow",
    title: "Soft glam portrait",
    category: "Makeup",
    tall: true,
  },
  {
    id: "g2",
    src: "/images/service-nails.jpg",
    alt: "Almond nail extensions in nude and burnt orange",
    title: "Almond extensions",
    category: "Nails",
  },
  {
    id: "g3",
    src: "/images/service-wig-installation.jpg",
    alt: "Long wavy lace front wig installed and styled",
    title: "Lace front install",
    category: "Wigs",
    tall: true,
  },
  {
    id: "g4",
    src: "/images/service-bridal.jpg",
    alt: "Bridal low bun with soft glam makeup",
    title: "Bridal beauty",
    category: "Bridal",
  },
  {
    id: "g5",
    src: "/images/service-brows.jpg",
    alt: "Defined permanent brows on glowing skin",
    title: "Defined brows",
    category: "Brows",
  },
  {
    id: "g6",
    src: "/images/gallery-glam.jpg",
    alt: "Bold editorial makeup with copper eyeshadow",
    title: "Editorial glam",
    category: "Makeup",
    tall: true,
  },
  {
    id: "g7",
    src: "/images/service-wig-making.jpg",
    alt: "Wig being constructed on a wig head",
    title: "Custom wig build",
    category: "Wigs",
  },
  {
    id: "g8",
    src: "/images/gallery-nails-2.jpg",
    alt: "French manicure nail extensions with orange tips",
    title: "French tips",
    category: "Nails",
  },
  {
    id: "g9",
    src: "/images/gallery-bridal-2.jpg",
    alt: "Bridal updo with gold hair accessories",
    title: "Bridal updo",
    category: "Bridal",
    tall: true,
  },
  {
    id: "g10",
    src: "/images/gallery-curly-bob.jpg",
    alt: "Curly bob wig styled with volume",
    title: "Curly bob",
    category: "Wigs",
  },
  {
    id: "g11",
    src: "/images/gallery-brows-2.jpg",
    alt: "Natural brows with dewy skin",
    title: "Natural brow shape",
    category: "Brows",
  },
  {
    id: "g12",
    src: "/images/service-makeup.jpg",
    alt: "Makeup artist applying makeup to a client",
    title: "Behind the brush",
    category: "Makeup",
  },
  {
    id: "g13",
    src: "/images/service-wig-ventilation.jpg",
    alt: "Hands ventilating lace for a wig",
    title: "Lace ventilation",
    category: "Wigs",
  },
  {
    id: "g14",
    src: "/images/about.jpg",
    alt: "Makeup artist working with a client in the studio",
    title: "Studio session",
    category: "Makeup",
  },
];

export const galleryCategories: Array<"All" | GalleryCategory> = [
  "All",
  "Makeup",
  "Nails",
  "Wigs",
  "Bridal",
  "Brows",
];
