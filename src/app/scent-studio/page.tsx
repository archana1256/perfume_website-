import type { Metadata } from "next";
import ScentStudioPage from "@/sections/scent-studio/ScentStudioPage";

export const metadata: Metadata = {
  title: "The Scent Studio | ROSÉLLE",
  description:
    "Discover the art of perfumery, exceptional ingredients and bespoke fragrance experiences at the ROSÉLLE Scent Studio.",
};

export default function Page() {
  return <ScentStudioPage />;
}