import { collectionImages } from "@/lib/collectionImages";

export type FragranceCategory =
  | "Floral"
  | "Woody"
  | "Fresh"
  | "Oriental";

export interface CollectionProduct {
  id: number;
  name: string;
  slug: string;
  category: FragranceCategory;
  description: string;
  price: number;
  image: string;
  limited: boolean;
}

export const collectionProducts: CollectionProduct[] = [
  {
    id: 1,
    name: "Velvet Rose",
    slug: "velvet-rose",
    category: "Floral",
    description:
      "A rich floral embrace with notes of rose, amber and soft musk.",
    price: 4999,
    image: collectionImages.velvetRose,
    limited: false,
  },
  {
    id: 2,
    name: "Amber Noir",
    slug: "amber-noir",
    category: "Oriental",
    description:
      "A warm, sophisticated blend of amber, spice and woods.",
    price: 5299,
    image: collectionImages.amberNoir,
    limited: true,
  },
  {
    id: 3,
    name: "Ocean Breeze",
    slug: "ocean-breeze",
    category: "Fresh",
    description:
      "A fresh and invigorating scent with marine and citrus notes.",
    price: 4799,
    image: collectionImages.oceanBreeze,
    limited: false,
  },
  {
    id: 4,
    name: "Citrus Verde",
    slug: "citrus-verde",
    category: "Fresh",
    description:
      "A bright, energetic fragrance with citrus, neroli and green notes.",
    price: 4599,
    image: collectionImages.citrusVerde,
    limited: false,
  },
  {
    id: 5,
    name: "Midnight Oud",
    slug: "midnight-oud",
    category: "Woody",
    description:
      "A bold and luxurious blend of oud, leather and exotic spices.",
    price: 5799,
    image: collectionImages.midnightOud,
    limited: true,
  },
  {
    id: 6,
    name: "Blush Petal",
    slug: "blush-petal",
    category: "Floral",
    description:
      "A soft, romantic scent with peony, jasmine and a hint of vanilla.",
    price: 4899,
    image: collectionImages.blushPetal,
    limited: false,
  },
];