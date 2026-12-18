import type { Metadata } from "next";
import AboutPage from "@/sections/about/AboutPage";

export const metadata: Metadata = {
  title: "About ROSÉLLE | The Story Behind The Scent",
  description:
    "Discover the story, craftsmanship and inspiration behind ROSÉLLE fine fragrances.",
};

export default function Page() {
  return <AboutPage />;
}