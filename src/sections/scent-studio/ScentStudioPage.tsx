import StudioHero from "./StudioHero";
import Craftsmanship from "./Craftsmanship";
import IngredientGallery from "./IngredientGallery";
import BespokeExperience from "./BespokeExperience";
import StudioClosing from "./StudioClosing";

export default function ScentStudioPage() {
  return (
    <main className="studio-page">
      <StudioHero />

      <Craftsmanship />

      <IngredientGallery />

      <BespokeExperience />

      <StudioClosing />
    </main>
  );
}