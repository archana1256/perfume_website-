import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { editorialImages } from "@/data/images";
import HeroAnimation from "../../components/animation/HeroAnimation";

export default function Hero() {
  return (
    <section className="hero-section">

      <div
        className="hero-background"
        style={{
          backgroundImage: `url(${editorialImages.hero.desktop})`,
        }}
      />

      <div className="hero-overlay" />

      <HeroAnimation />

      <div className="hero-content">

        <span className="eyebrow">
          THE ART OF FINE FRAGRANCE
        </span>

        <h1>
          Elegance
          <br />
          in Every
          <br />
          <span>Note.</span>
        </h1>

        <div className="hero-line" />

        <p>
          Discover fragrances that express your individuality,
          capture emotions and leave a lasting impression.
        </p>

        <div className="hero-buttons">

          <Link href="/collections" className="btn-gold">
            DISCOVER COLLECTION
            <ArrowRight size={16} />
          </Link>

          <Link href="/about" className="btn-outline">
            OUR STORY
          </Link>

        </div>

      </div>

      <div className="hero-bottom">

        <span>01 — THE SIGNATURE COLLECTION</span>

        <span>CRAFTED TO BE REMEMBERED</span>

      </div>

      <div className="hero-scroll">
        <span>SCROLL TO DISCOVER</span>
        <div />
      </div>

    </section>
  );
}