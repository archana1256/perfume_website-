import { ArrowRight } from "lucide-react";

import { contactImages } from "../../data/images";
import { contactDetails } from "../../data/contact";

export default function StoreExperience() {
  return (
    <section className="roselle-contact-store">

      <div className="roselle-contact-store-card">

        <div className="roselle-contact-store-image">

          <img
            src={contactImages.boutique}
            alt="ROSÉLLE luxury fragrance boutique"
            loading="lazy"
          />

        </div>

        <div className="roselle-contact-store-content">

          <div className="roselle-contact-eyebrow">
            VISIT OUR STORE
            <span />
          </div>

          <h2>
            Experience
            <br />
            ROSÉLLE In Person
          </h2>

          <p>
            Discover our full collection, get
            personalised recommendations and
            experience the fragrances up close.
          </p>

          <a
            href={contactDetails.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="roselle-contact-outline-button"
          >
            FIND A STORE

            <ArrowRight
              size={16}
              strokeWidth={1.4}
            />
          </a>

        </div>

      </div>

    </section>
  );
}