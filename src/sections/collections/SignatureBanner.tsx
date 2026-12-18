import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collectionImages } from "@/lib/collectionImages";

export default function SignatureBanner() {
  return (
    <section className="roselle-signature-section">

      <div className="roselle-collection-container">

        <div className="roselle-signature-banner">

          <div className="roselle-signature-banner-image">
            <img
              src={collectionImages.signature}
              alt="Luxury signature perfume collection"
              loading="lazy"
            />
          </div>

          <div className="roselle-signature-banner-overlay" />

          <div className="roselle-signature-banner-content">

            <span className="roselle-collection-eyebrow">
              SIGNATURE COLLECTION
              <span />
            </span>

            <h2>Élégance Intense</h2>

            <p>
              Our most exclusive fragrances, crafted
              <br className="roselle-desktop-break" />
              for those who appreciate the extraordinary.
            </p>

            <Link
              href="/collections#fragrance-catalog"
              className="roselle-collection-outline-button"
            >
              EXPLORE SIGNATURE
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}