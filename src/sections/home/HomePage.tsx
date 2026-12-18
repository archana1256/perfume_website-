import Link from "next/link";

import Hero from "./Hero";
import FeatureStrip from "./FeatureStrip";

import {
  editorialImages,
  fragranceFamilyImages,
} from "@/data/images";

export default function HomePage() {
  return (
    <main className="roselle-home-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <Hero />

      {/* =====================================
          FEATURE STRIP
      ===================================== */}

      <FeatureStrip />

      {/* =====================================
          BRAND INTRODUCTION
      ===================================== */}

      <section className="brand-section section-padding">

        <div className="brand-image">

          <img
            src={editorialImages.brandStory}
            alt="ROSÉLLE luxury fragrance editorial"
            loading="lazy"
          />

          <span className="image-caption">
            THE ESSENCE OF ROSÉLLE
          </span>

        </div>

        <div className="brand-copy">

          <span className="eyebrow">
            OUR PHILOSOPHY
          </span>

          <h2>
            Beyond a Fragrance.
            <br />
            <span>Beyond Ordinary.</span>
          </h2>

          <p>
            A fragrance is more than a scent. It is an
            expression of who you are, a memory waiting
            to be made and an invisible signature that
            stays long after you leave.
          </p>

          <Link
            href="/about"
            className="text-link"
          >
            DISCOVER OUR STORY →
          </Link>

        </div>

      </section>

      {/* =====================================
          FRAGRANCE FAMILIES
      ===================================== */}

      <section className="families-section section-padding">

        <div className="section-heading">

          <span className="eyebrow">
            EXPLORE YOUR SENSES
          </span>

          <h2>Find Your Signature.</h2>

          <p>
            Six fragrance families. Endless expressions
            of individuality.
          </p>

        </div>

        <div className="family-grid">

          {fragranceFamilyImages.map((family) => (

            <Link
              href="/collections"
              className="family-card"
              key={family.name}
            >

              <img
                src={family.image}
                alt={`${family.name} fragrance collection`}
                loading="lazy"
              />

              <div className="family-overlay">

                <h3>{family.name}</h3>

                <p>{family.description}</p>

                <span>
                  EXPLORE COLLECTION →
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>

      {/* =====================================
          EDITORIAL STUDIO BANNER
      ===================================== */}

      <section className="studio-section">

        <img
          src={editorialImages.studio}
          alt="ROSÉLLE luxury fragrance inspiration"
          loading="lazy"
        />

        <div className="studio-overlay" />

        <div className="studio-content">

          <span className="eyebrow">
            THE ROSÉLLE EXPERIENCE
          </span>

          <h2>
            What Does Your
            <br />
            Personality Smell Like?
          </h2>

          <p>
            Discover the fragrance that feels uniquely
            yours.
          </p>

          <Link
            href="/scent-studio"
            className="btn-gold"
          >
            ENTER THE SCENT STUDIO →
          </Link>

        </div>

      </section>

      {/* =====================================
          LIMITED EDITION
      ===================================== */}

      <section className="limited-section section-padding">

        <div className="limited-copy">

          <span className="eyebrow">
            RARE BY NATURE
          </span>

          <h2>
            Beyond the Ordinary.
            <br />
            <span>Rare by Nature.</span>
          </h2>

          <p>
            Discover exclusive compositions created for
            those who appreciate the extraordinary.
          </p>

          <Link
            href="/collections"
            className="text-link"
          >
            EXPLORE LIMITED EDITIONS →
          </Link>

        </div>

        <div className="limited-image">

          <img
            src={editorialImages.limitedEdition}
            alt="ROSÉLLE exclusive limited edition fragrance"
            loading="lazy"
          />

        </div>

      </section>

    </main>
  );
}