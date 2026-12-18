import Link from "next/link";
import {
  ArrowUpRight,
  UserRound,
  SlidersHorizontal,
  Gift,
} from "lucide-react";

import { studioImages } from "@/data/images";

const experiences = [
  {
    icon: UserRound,
    title: "Personal Consultation",
  },
  {
    icon: SlidersHorizontal,
    title: "Bespoke Composition",
  },
  {
    icon: Gift,
    title: "Signature Presentation",
  },
];

export default function BespokeExperience() {
  return (
    <section className="studio-bespoke studio-container">
      <div className="studio-bespoke-content">
        <div className="studio-section-number">
          03 <span /> THE BESPOKE EXPERIENCE
        </div>

        <h2>
          A scent that
          <br />
          belongs only
          <br />
          <em>to you.</em>
        </h2>

        <p>
          Your memories. Your emotions. Your individuality.
          Translated into a fragrance that is unmistakably yours.
        </p>

        <p>
          Work with our fragrance specialists to discover
          your personal olfactory identity and compose
          a scent that tells your story.
        </p>

        <div className="studio-experience-features">
          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <div
                key={experience.title}
                className="studio-experience-feature"
              >
                <Icon size={23} strokeWidth={1.2} />
                <span>{experience.title}</span>
              </div>
            );
          })}
        </div>

        <Link
          href="/contact"
          className="studio-gold-button"
        >
          BOOK YOUR EXPERIENCE
          <ArrowUpRight size={17} strokeWidth={1.5} />
        </Link>

        <span className="studio-bespoke-note">
          BY APPOINTMENT ONLY
        </span>
      </div>

      <div className="studio-bespoke-visual">
        <div
          className="studio-bespoke-image"
          role="img"
          aria-label="Luxury signature fragrance"
          style={{
            backgroundImage: `url("${studioImages.bespoke}")`,
          }}
        />

        <div className="studio-image-caption">
          <span>FIG. 02</span>
          <span>AN EXPRESSION OF YOU</span>
        </div>
      </div>
    </section>
  );
}