import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function ContactDetails() {
  return (
    <section className="roselle-contact-details">

      <div className="roselle-contact-container">

        <div className="roselle-contact-details-grid">

          <ContactInformation />

          <ContactForm />

        </div>

      </div>

    </section>
  );
}