import { studioImages } from "./images";

export interface StudioIngredient {
  id: number;
  name: string;
  botanicalName: string;
  description: string;
  image: string;
  note: string;
  color: string;
}

export const studioIngredients: StudioIngredient[] = [
  {
    id: 1,
    name: "Damask Rose",
    botanicalName: "Rosa Damascena",
    description: "Romantic, delicate and timeless.",
    image: studioImages.ingredients.rose,
    note: "Floral Heart Note",
    color: "#541523",
  },
  {
    id: 2,
    name: "Sandalwood",
    botanicalName: "Santalum Album",
    description: "Warm, creamy and deeply sensual.",
    image: studioImages.ingredients.sandalwood,
    note: "Woody Base Note",
    color: "#51351f",
  },
  {
    id: 3,
    name: "Vanilla",
    botanicalName: "Vanilla Planifolia",
    description: "Soft, comforting and captivating.",
    image: studioImages.ingredients.vanilla,
    note: "Warm Base Note",
    color: "#64503b",
  },
];