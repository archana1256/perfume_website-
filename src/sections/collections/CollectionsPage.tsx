import CollectionsHero from "././CollectionsHero";
import CollectionCatalog from "./CollectionCatalog";
import SignatureBanner from "./SignatureBanner";

export default function CollectionsPage() {
  return (
    <main className="roselle-collection-page">

      <CollectionsHero />

      <CollectionCatalog />

      <SignatureBanner />

    </main>
  );
}