import { ArrowUpRight } from "lucide-react";
import { studioImages } from "@/data/images";

export default function Craftsmanship() {
  return (
    <section
      id="studio-craft"
      className="studio-craft studio-container"
    >
      <div className="studio-craft-image">
  <img
    src={studioImages.craftsmanship}
    alt="Artisan fragrance craftsmanship"
    className="studio-photo"
    loading="lazy"
  />
</div>

      <div className="studio-craft-content">
        <div className="studio-section-number">
          01 <span /> THE CRAFT
        </div>

        <h2>
          Made with
          <br />
          <em>intention.</em>
        </h2>

        <p>
          An intimate balance of rare ingredients, precision
          and imagination. A fragrance is never simply made.
          It is composed.
        </p>

        <p>
          At ROSÉLLE, every composition begins with an emotion.
          Through thoughtful experimentation and meticulous
          craftsmanship, individual notes come together to
          create something truly distinctive.
        </p>

        <div className="studio-craft-quote">
          “The extraordinary lies in the smallest details.”
        </div>

        <a
          href="#studio-ingredients"
          className="studio-text-link"
        >
          DISCOVER OUR INGREDIENTS
          <ArrowUpRight size={17} strokeWidth={1.4} />
        </a>
      </div>
    </section>
  );
}