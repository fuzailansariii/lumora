import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "traveler",
    name: "Traveler's Heirloom",
    category: "Travel",
    description:
      "A timeless photobook for journeys, landscapes and unforgettable adventures.",
    price: 280,
    image: "/images/traveler.jpg",
    images: [
      "/images/traveler.jpg",
      "/images/traveler-2.jpg",
    ],
    sizes: ["Medium", "Large"],
    covers: ["Linen", "Hardcover"],
  },

  {
    id: "european-summer",
    name: "The European Summer",
    category: "Travel",
    description:
      "A beautifully curated archive of slow summers and European adventures.",
    price: 320,
    image: "/images/european-summer.jpg",
    sizes: ["Medium", "Large"],
    covers: ["Linen", "Hardcover"],
  },

  {
    id: "family-archive",
    name: "Family Archive",
    category: "Family",
    description:
      "A beautiful home for generations of memories.",
    price: 350,
    image: "/images/family.jpg",
    sizes: ["Medium", "Large"],
    covers: ["Linen", "Hardcover"],
  },
];