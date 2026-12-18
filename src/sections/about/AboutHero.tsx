import { ArrowRight } from "lucide-react";
import { aboutImages } from "@/data/aboutImages";

export default function AboutHero() {
  return (
    <section className="roselle-about-hero">
      <div className="roselle-about-hero-visual">
        <img
          src={aboutImages.hero}
          alt="Luxury perfume surrounded by deep red fabric"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <div className="roselle-about-hero-overlay" />

      <div className="roselle-about-container roselle-about-hero-inner">
        <div className="roselle-about-hero-content">
          <span className="roselle-about-eyebrow">
            ABOUT ROSÉLLE
            <span />
          </span>

          <h1>
            The Story
            <br />
            Behind The Scent
          </h1>

          <p>
            A modern fragrance house crafting timeless
            scents that celebrate emotion, memory
            and individuality.
          </p>

          <a
            href="#our-story"
            className="roselle-about-button"
          >
            OUR STORY
            <ArrowRight size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}