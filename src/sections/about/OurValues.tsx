import {
  Leaf,
  Gem,
  Infinity as InfinityIcon,
  Gift,
} from "lucide-react";

const values = [
  {
    id: 1,
    icon: Leaf,
    title: "Premium Ingredients",
    description:
      "Carefully sourced, high quality naturals and oils.",
  },
  {
    id: 2,
    icon: Gem,
    title: "Artisan Craftsmanship",
    description:
      "Blending tradition with modern perfumery.",
  },
  {
    id: 3,
    icon: InfinityIcon,
    title: "Long-Lasting Scents",
    description:
      "Formulated to stay with you all day.",
  },
  {
    id: 4,
    icon: Gift,
    title: "Elegant Packaging",
    description:
      "Thoughtfully designed for a luxurious experience.",
  },
];

export default function OurValues() {
  return (
    <section className="roselle-about-values">
      <div className="roselle-about-container">

        <div className="roselle-about-section-heading">
          <span />
          <h2>Our Values</h2>
          <span />
        </div>

        <div className="roselle-about-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article
                key={value.id}
                className="roselle-about-value"
              >
                <Icon
                  size={44}
                  strokeWidth={1.15}
                  className="roselle-about-value-icon"
                />

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}