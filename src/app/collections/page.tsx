import type { Metadata } from "next";
import CollectionsPage from "@/sections/collections/CollectionsPage";

export const metadata: Metadata = {
  title: "Collections | ROSÉLLE Fine Fragrances",
  description:
    "Explore the ROSÉLLE fragrance collection. Discover floral, woody, fresh and oriental fragrances crafted for every mood.",
};

export default function Page() {
  return <CollectionsPage />;
}