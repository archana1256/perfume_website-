import { aboutImages } from "@/data/aboutImages";

export default function OurStory() {
  return (
    <section
      id="our-story"
      className="roselle-about-story"
    >
      <div className="roselle-about-container">
        <div className="roselle-about-story-grid">

          <div className="roselle-about-story-image">
            <img
              src={aboutImages.ourStory}
              alt="Artisan perfumer carefully blending fragrance oils"
              loading="lazy"
            />
          </div>

          <div className="roselle-about-story-content">
            <span className="roselle-about-eyebrow">
              OUR STORY
            </span>

            <h2>
              A Passion for
              <br />
              Fine Fragrance
            </h2>

            <p>
              ROSÉLLE was born from a simple belief —
              that a fragrance is more than a scent,
              it&apos;s a feeling, a memory, and a
              part of who you are. We blend the art
              of traditional perfumery with modern
              expression to create fragrances that
              are distinctive, refined and lasting.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}