import { aboutImages } from "@/data/aboutImages";

export default function OurInspiration() {
  return (
    <section className="roselle-about-inspiration">

      <div className="roselle-about-inspiration-image">
        <img
          src={aboutImages.inspiration}
          alt="Delicate red rose petals covered in water droplets"
          loading="lazy"
        />
      </div>

      <div className="roselle-about-inspiration-content">
        <span className="roselle-about-eyebrow">
          OUR INSPIRATION
        </span>

        <h2>
          Nature in
          <br />
          Every Note
        </h2>

        <p>
          From delicate florals to warm woods, our
          fragrances are inspired by nature&apos;s
          most expressive elements.
        </p>
      </div>

    </section>
  );
}