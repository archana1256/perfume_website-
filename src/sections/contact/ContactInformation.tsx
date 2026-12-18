import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

import { contactDetails } from "../../data/contact";

export default function ContactInformation() {
  return (
    <div className="roselle-contact-information">

      {/* PHONE */}

      <div className="roselle-contact-info-item">

        <div className="roselle-contact-info-icon">
          <Phone size={27} strokeWidth={1.3} />
        </div>

        <div className="roselle-contact-info-content">

          <h2>Call Us</h2>

          <a href={`tel:${contactDetails.phoneLink}`}>
            {contactDetails.phone}
          </a>

          <p>{contactDetails.workingHours}</p>

        </div>

      </div>

      {/* EMAIL */}

      <div className="roselle-contact-info-item">

        <div className="roselle-contact-info-icon">
          <Mail size={27} strokeWidth={1.3} />
        </div>

        <div className="roselle-contact-info-content">

          <h2>Email Us</h2>

          <a href={`mailto:${contactDetails.email}`}>
            {contactDetails.email}
          </a>

          <p>{contactDetails.responseTime}</p>

        </div>

      </div>

      {/* ADDRESS */}

      <div className="roselle-contact-info-item">

        <div className="roselle-contact-info-icon">
          <MapPin size={29} strokeWidth={1.3} />
        </div>

        <div className="roselle-contact-info-content">

          <h2>Visit Us</h2>

          <address>
            {contactDetails.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>

          <a
            href={contactDetails.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="roselle-contact-map-link"
          >
            View on Map
            <ArrowRight size={15} strokeWidth={1.4} />
          </a>

        </div>

      </div>

    </div>
  );
}