export interface Collection {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  price: string;
}

export const collections: Collection[] = [
  {
    id: "travel",
    title: "Traveler's Heirloom",
    category: "Travel",
    description:
      "A timeless archive for journeys, landscapes and unforgettable adventures.",
    image: "/images/collection-travel.png",
    price: "From $280",
  },

  {
    id: "family",
    title: "Family Archive",
    category: "Family",
    description:
      "A beautiful home for generations of memories, celebrations and everyday moments.",
    image: "/images/collection-family.png",
    price: "From $350",
  },

  {
    id: "summer",
    title: "The European Summer",
    category: "Travel",
    description:
      "A refined collection for slow summers, beautiful places and unforgettable days.",
    image: "/images/collection-travel.png",
    price: "From $320",
  },

  {
    id: "memories",
    title: "Life in Moments",
    category: "Everyday",
    description:
      "The perfect place for the photographs that make ordinary days extraordinary.",
    image: "/images/collection-family.png",
    price: "From $300",
  },
];