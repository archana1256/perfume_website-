import {
  Leaf,
  Gem,
  Clock3,
  Gift,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "FINE INGREDIENTS",
    description: "Exceptional fragrance materials",
  },
  {
    icon: Gem,
    title: "ARTISAN CRAFT",
    description: "A refined art of perfumery",
  },
  {
    icon: Clock3,
    title: "LASTING IMPRESSION",
    description: "Scents that stay with you",
  },
  {
    icon: Gift,
    title: "SIGNATURE PACKAGING",
    description: "An experience worth remembering",
  },
];

export default function FeatureStrip() {
  return (
    <section className="feature-strip">

      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div className="feature-item" key={feature.title}>

            <Icon size={25} strokeWidth={1} />

            <div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>

          </div>
        );
      })}

    </section>
  );
}