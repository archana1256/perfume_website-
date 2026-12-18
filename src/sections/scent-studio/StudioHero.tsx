import { ArrowRight } from "lucide-react";
import { studioImages } from "@/data/images";

export default function StudioHero() {
  return (
    <section className="studio-hero">
      <div className="studio-hero-image">
        <img
          src={studioImages.hero}
          alt="Luxury ROSÉLLE fragrance studio"
          className="studio-photo"
          fetchPriority="high"
        />
      </div>

      <div className="studio-hero-content">
        <div className="studio-eyebrow">
          
        <span />
        </div>

        <h1>
          Where Fragrances
          <br />
          <em>Come to Life</em>
        </h1>

        <p>
          Step inside our creative space, where rare
          ingredients, expert craftsmanship and personal
          stories blend into unique fragrances.
        </p>

        <a
          href="#studio-craft"
          className="studio-outline-button"
        >
          DISCOVER THE EXPERIENCE
          <ArrowRight size={16} strokeWidth={1.4} />
        </a>
      </div>
    </section>
  );
}