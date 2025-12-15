export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  images: string[];
  thumbnail: string;
  badge?: string;
  colors: string[];
  sizes: string[];
  categoryId: string;
  description: string;
  highlights: string[];
  bestseller?: boolean;
  featured?: boolean;
};

export const categories: Category[] = [
  { id: "cat-performance", name: "Performance", slug: "performance" },
  { id: "cat-lifestyle", name: "Lifestyle", slug: "lifestyle" },
  { id: "cat-limited", name: "Limited Edition", slug: "limited-edition" }
];

export const products: Product[] = [
  {
    id: "prod-apex-runner-1",
    name: "Apex Runner 1.0",
    slug: "apex-runner-1",
    price: 220,
    thumbnail:
      "https://images.pexels.com/photos/2529159/pexels-photo-2529159.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200"
    ],
    badge: "New",
    colors: ["#f5f5f5", "#111827", "#4b5563"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
    categoryId: "cat-performance",
    description:
      "Engineered for all‑day comfort and explosive performance, the Apex Runner 1.0 combines a precision knit upper with a responsive cushioning system.",
    highlights: [
      "Lightweight knit upper with adaptive fit",
      "Responsive midsole for impact protection",
      "Breathable panels for temperature control",
      "Grippy outsole for multi‑surface traction"
    ],
    bestseller: true,
    featured: true
  },
  {
    id: "prod-studio-low",
    name: "Studio Low Minimal",
    slug: "studio-low-minimal",
    price: 190,
    thumbnail:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/2529149/pexels-photo-2529149.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    badge: "Essentials",
    colors: ["#f9fafb", "#111827"],
    sizes: ["US 6", "US 7", "US 8", "US 9", "US 10"],
    categoryId: "cat-lifestyle",
    description:
      "A low‑profile silhouette with a crisp minimalist aesthetic, designed to transition seamlessly from studio to street.",
    highlights: [
      "Premium leather upper with subtle texture",
      "Cushioned footbed for day‑long wear",
      "Understated branding for a clean look",
      "Rubber outsole with refined traction pattern"
    ],
    bestseller: true
  },
  {
    id: "prod-spectra-limited",
    name: "Spectra Limited Drop",
    slug: "spectra-limited-drop",
    price: 280,
    thumbnail:
      "https://images.pexels.com/photos/2529157/pexels-photo-2529157.jpeg?auto=compress&cs=tinysrgb&w=1200",
    images: [
      "https://images.pexels.com/photos/2529158/pexels-photo-2529158.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg?auto=compress&cs=tinysrgb&w=1200"
    ],
    badge: "Limited",
    colors: ["#111827", "#1f2937", "#f59e0b"],
    sizes: ["US 7", "US 8", "US 9", "US 10"],
    categoryId: "cat-limited",
    description:
      "A bold, collectible silhouette featuring gradient midsole accents and reflective panels that come alive under city lights.",
    highlights: [
      "Reflective overlays for after‑dark visibility",
      "Gradient midsole with responsive cushioning",
      "Numbered edition with custom insole artwork",
      "Premium laces and hardware details"
    ],
    featured: true
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}


