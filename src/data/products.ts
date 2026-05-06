export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  collection: string;
  rating: number;
  reviews: number;
  gradient: string;
  image: string;
  badge?: "New" | "Sale" | "Hot" | "Limited";
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  details: string[];
}

export const collections = [
  "All",
  "Avant-Garde",
  "Streetwear",
  "Minimalist",
  "Accessories",
] as const;

export type Collection = (typeof collections)[number];

export const products: Product[] = [
  {
    id: "1",
    name: "Deconstructed Blazer",
    price: 80920,
    originalPrice: 98000,
    description:
      "A bold reimagining of the classic blazer with raw-edge detailing, asymmetric lapels, and an oversized silhouette. Crafted from premium Italian wool blend.",
    collection: "Avant-Garde",
    rating: 4.8,
    reviews: 124,
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    badge: "Sale",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Midnight", hex: "#1a1a2e" },
      { name: "Charcoal", hex: "#2d3436" },
      { name: "Ivory", hex: "#f5f0e1" },
    ],
    inStock: true,
    details: [
      "Italian wool blend",
      "Raw-edge detailing",
      "Asymmetric lapels",
      "Oversized fit",
    ],
  },
  {
    id: "2",
    name: "Asymmetric Drape Coat",
    price: 124600,
    description:
      "Architectural draping meets modern tailoring in this statement coat. Features a dramatic cascade hemline and hidden snap closures.",
    collection: "Avant-Garde",
    rating: 4.9,
    reviews: 89,
    gradient: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Plum", hex: "#2d1b69" },
      { name: "Forest", hex: "#1b4332" },
    ],
    inStock: true,
    details: [
      "Cascade hemline",
      "Hidden snap closures",
      "Fully lined",
      "Statement silhouette",
    ],
  },
  {
    id: "3",
    name: "Sculptural Shoulder Top",
    price: 49840,
    description:
      "Elevated shoulders create a striking silhouette in this architectural top. Jersey fabric ensures comfort while maintaining structure.",
    collection: "Avant-Garde",
    rating: 4.6,
    reviews: 67,
    gradient: "linear-gradient(135deg, #0c0c0c 0%, #3a3a3a 50%, #1a1a1a 100%)",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800",
    badge: "Hot",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Obsidian", hex: "#0c0c0c" },
      { name: "Storm", hex: "#4a5568" },
    ],
    inStock: true,
    details: [
      "Structured shoulders",
      "Jersey fabric",
      "Relaxed body",
      "Back zip closure",
    ],
  },
  {
    id: "4",
    name: "Pleated Volume Dress",
    price: 145600,
    originalPrice: 182000,
    description:
      "Cascading accordion pleats create mesmerizing movement in this floor-length dress. A fusion of sculpture and couture.",
    collection: "Avant-Garde",
    rating: 5.0,
    reviews: 42,
    gradient: "linear-gradient(135deg, #4a1942 0%, #c62368 50%, #f85f73 100%)",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800",
    badge: "Sale",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Crimson", hex: "#c62368" },
      { name: "Noir", hex: "#0a0a0a" },
    ],
    inStock: true,
    details: [
      "Accordion pleats",
      "Floor-length",
      "Side pockets",
      "Concealed back zip",
    ],
  },
  {
    id: "5",
    name: "Graffiti Oversized Hoodie",
    price: 40600,
    description:
      "Hand-painted graffiti artwork adorns this heavyweight cotton hoodie. Each piece features a unique spray-painted design by local artists.",
    collection: "Streetwear",
    rating: 4.7,
    reviews: 312,
    gradient: "linear-gradient(135deg, #ff6b6b 0%, #feca57 50%, #48dbfb 100%)",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800",
    badge: "Hot",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Multi", hex: "#ff6b6b" },
      { name: "Monochrome", hex: "#2d3436" },
    ],
    inStock: true,
    details: [
      "Heavyweight cotton",
      "Hand-painted artwork",
      "Kangaroo pocket",
      "Ribbed cuffs",
    ],
  },
  {
    id: "6",
    name: "Patchwork Cargo Pants",
    price: 54600,
    originalPrice: 67200,
    description:
      "Reconstructed from vintage military fabrics, each pair tells its own story. Multiple cargo pockets with exposed zipper details.",
    collection: "Streetwear",
    rating: 4.5,
    reviews: 198,
    gradient: "linear-gradient(135deg, #4b6043 0%, #6b705c 50%, #a5a58d 100%)",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    badge: "Sale",
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Olive", hex: "#4b6043" },
      { name: "Sand", hex: "#a5a58d" },
    ],
    inStock: true,
    details: [
      "Vintage military fabrics",
      "Cargo pockets",
      "Exposed zippers",
      "Adjustable ankle",
    ],
  },
  {
    id: "7",
    name: "Mesh Layer Tee",
    price: 24920,
    description:
      "Double-layered mesh creates depth and texture. Inner solid layer paired with an outer mesh featuring embossed logo graphics.",
    collection: "Streetwear",
    rating: 4.4,
    reviews: 245,
    gradient: "linear-gradient(135deg, #232526 0%, #414345 100%)",
    image: "https://images.unsplash.com/photo-1529139513055-07f912ccd11e?auto=format&fit=crop&q=80&w=800",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#232526" },
      { name: "White", hex: "#f8f9fa" },
      { name: "Red", hex: "#c0392b" },
    ],
    inStock: true,
    details: [
      "Double-layer mesh",
      "Embossed graphics",
      "Relaxed fit",
      "100% polyester mesh",
    ],
  },
  {
    id: "8",
    name: "Distressed Denim Jacket",
    price: 63000,
    description:
      "Japanese selvedge denim with hand-distressed detailing. Custom hardware and an oversized back patch complete the rebellious look.",
    collection: "Streetwear",
    rating: 4.8,
    reviews: 176,
    gradient: "linear-gradient(135deg, #2c3e50 0%, #3498db 100%)",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo", hex: "#2c3e50" },
      { name: "Washed", hex: "#7f8c8d" },
    ],
    inStock: true,
    details: [
      "Japanese selvedge denim",
      "Hand-distressed",
      "Custom hardware",
      "Oversized fit",
    ],
  },
  {
    id: "9",
    name: "Structured Linen Shirt",
    price: 46200,
    description:
      "Impeccably tailored from Belgian linen. Clean lines and a concealed button placket embody quiet luxury at its finest.",
    collection: "Minimalist",
    rating: 4.7,
    reviews: 203,
    gradient: "linear-gradient(135deg, #f5f0e1 0%, #d5c4a1 50%, #c4b89c 100%)",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800",
    badge: "New",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ecru", hex: "#f5f0e1" },
      { name: "Cloud", hex: "#e8e8e8" },
      { name: "Ink", hex: "#1a1a2e" },
    ],
    inStock: true,
    details: [
      "Belgian linen",
      "Concealed buttons",
      "Regular fit",
      "Mother of pearl buttons",
    ],
  },
  {
    id: "10",
    name: "Tailored Wide-Leg Trousers",
    price: 58800,
    description:
      "Fluid drape meets sharp tailoring. High-waisted with pressed creases and a flowing wide leg that moves with effortless grace.",
    collection: "Minimalist",
    rating: 4.6,
    reviews: 157,
    gradient: "linear-gradient(135deg, #2d3436 0%, #636e72 100%)",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Graphite", hex: "#2d3436" },
      { name: "Cream", hex: "#f5f0e1" },
      { name: "Navy", hex: "#1a1a4e" },
    ],
    inStock: true,
    details: [
      "High-waisted",
      "Pressed creases",
      "Side pockets",
      "Wool blend",
    ],
  },
  {
    id: "11",
    name: "Monochrome Cashmere Knit",
    price: 89600,
    description:
      "Pure Mongolian cashmere in a relaxed crew neck silhouette. Ultra-soft hand feel with a subtle ribbed texture throughout.",
    collection: "Minimalist",
    rating: 4.9,
    reviews: 98,
    gradient: "linear-gradient(135deg, #dfe6e9 0%, #b2bec3 50%, #636e72 100%)",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800",
    badge: "Limited",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Fog", hex: "#dfe6e9" },
      { name: "Camel", hex: "#b08968" },
      { name: "Black", hex: "#0a0a0a" },
    ],
    inStock: true,
    details: [
      "100% Mongolian cashmere",
      "Ribbed texture",
      "Crew neck",
      "Relaxed fit",
    ],
  },
  {
    id: "12",
    name: "Seamless Wrap Dress",
    price: 77000,
    description:
      "A single continuous cut wraps and ties to create an endlessly flattering silhouette. No seams, no zippers—just pure form.",
    collection: "Minimalist",
    rating: 4.8,
    reviews: 134,
    gradient: "linear-gradient(135deg, #2c2c2c 0%, #4a4a4a 50%, #6c6c6c 100%)",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Onyx", hex: "#2c2c2c" },
      { name: "Ivory", hex: "#fffff0" },
    ],
    inStock: true,
    details: [
      "Single-cut construction",
      "Wrap-and-tie closure",
      "Midi length",
      "Crepe fabric",
    ],
  },
  {
    id: "13",
    name: "Geometric Leather Bag",
    price: 107800,
    description:
      "Angular panels of vegetable-tanned leather form a striking geometric shape. Handcrafted with precision in a small Florentine atelier.",
    collection: "Accessories",
    rating: 4.9,
    reviews: 76,
    gradient: "linear-gradient(135deg, #1a0f0f 0%, #4a2c2c 50%, #8b4513 100%)",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    badge: "Hot",
    sizes: ["One Size"],
    colors: [
      { name: "Cognac", hex: "#8b4513" },
      { name: "Black", hex: "#1a0f0f" },
    ],
    inStock: true,
    details: [
      "Vegetable-tanned leather",
      "Handcrafted in Florence",
      "Angular panels",
      "Brass hardware",
    ],
  },
  {
    id: "14",
    name: "Chain-Link Statement Belt",
    price: 43400,
    originalPrice: 54600,
    description:
      "Interlocking sculptural chain links in brushed gold finish. Transforms any outfit into a runway moment.",
    collection: "Accessories",
    rating: 4.5,
    reviews: 143,
    gradient: "linear-gradient(135deg, #d4a853 0%, #b8860b 50%, #8b6914 100%)",
    image: "https://images.unsplash.com/photo-1618333234977-67ca60570b04?auto=format&fit=crop&q=80&w=800",
    badge: "Sale",
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Gold", hex: "#d4a853" },
      { name: "Silver", hex: "#c0c0c0" },
    ],
    inStock: true,
    details: [
      "Sculptural chain links",
      "Brushed finish",
      "Adjustable length",
      "Zinc alloy",
    ],
  },
  {
    id: "15",
    name: "Architectural Earrings",
    price: 33600,
    description:
      "Gravity-defying geometric forms in sterling silver. Each earring is a miniature sculpture that catches light from every angle.",
    collection: "Accessories",
    rating: 4.7,
    reviews: 201,
    gradient: "linear-gradient(135deg, #c0c0c0 0%, #808080 50%, #404040 100%)",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    badge: "New",
    sizes: ["One Size"],
    colors: [
      { name: "Silver", hex: "#c0c0c0" },
      { name: "Gold", hex: "#d4a853" },
    ],
    inStock: true,
    details: [
      "Sterling silver",
      "Geometric forms",
      "Butterfly backs",
      "Handcrafted",
    ],
  },
  {
    id: "16",
    name: "Woven Silk Scarf",
    price: 27440,
    description:
      "Abstract expressionist prints on the finest mulberry silk. Each scarf is a wearable work of art, hand-finished with rolled edges.",
    collection: "Accessories",
    rating: 4.6,
    reviews: 167,
    gradient: "linear-gradient(135deg, #e74c3c 0%, #9b59b6 50%, #3498db 100%)",
    image: "https://images.unsplash.com/photo-1601924582970-d44ce9147ee4?auto=format&fit=crop&q=80&w=800",
    badge: "Limited",
    sizes: ["One Size"],
    colors: [
      { name: "Abstract Multi", hex: "#e74c3c" },
      { name: "Monochrome", hex: "#2c2c2c" },
    ],
    inStock: true,
    details: [
      "Mulberry silk",
      "Abstract prints",
      "Hand-rolled edges",
      "90cm x 90cm",
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCollection(collection: string): Product[] {
  if (collection === "All") return products;
  return products.filter((p) => p.collection === collection);
}
