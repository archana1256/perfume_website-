import { contactImages } from "../../data/images";

export default function ContactHero() {
  return (
    <section className="roselle-contact-hero">

      <div className="roselle-contact-hero-image">
        <img
          src={contactImages.hero}
          alt="Luxury ROSÉLLE perfume with roses"
          fetchPriority="high"
        />
      </div>

      <div className="roselle-contact-hero-overlay" />

      <div className="roselle-contact-hero-content">

        <div className="roselle-contact-eyebrow">
          CONTACT US
          <span />
        </div>

        <h1>Get in Touch</h1>

        <p>
          We&apos;re here to help you find your perfect
          fragrance, answer your queries or assist
          with your order.
        </p>

      </div>

    </section>
  );
}