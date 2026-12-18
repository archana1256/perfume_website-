"use client";

import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";

import {
  ArrowRight,
  ChevronDown,
  Mail,
} from "lucide-react";

import { contactDetails } from "../../data/contact";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

interface ContactFormContentProps {
  product: string;
}

function ContactFormContent({
  product,
}: ContactFormContentProps) {

  const productSubject = product
    ? `Product Enquiry — ${product}`
    : "";

  const [form, setForm] = useState({
    ...initialForm,

    subject: productSubject,

    message: product
      ? `Hello ROSÉLLE,\n\nI am interested in ${product} and would like to know more about its availability and purchase options.\n\nThank you.`
      : "",
  });

  const [emailOpened, setEmailOpened] =
    useState(false);

  const subjects = Array.from(
    new Set([
      ...(productSubject ? [productSubject] : []),
      ...contactDetails.subjects,
    ])
  );

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setEmailOpened(false);
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `ROSÉLLE Enquiry — ${form.subject}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Subject: ${form.subject}\n\n` +
      `Message:\n${form.message}`
    );

    window.location.href =
      `mailto:${contactDetails.email}` +
      `?subject=${subject}&body=${body}`;

    setEmailOpened(true);
  }

  return (
    <div className="roselle-contact-form-card">

      <h2>Send a Message</h2>

      <form
        className="roselle-contact-form"
        onSubmit={handleSubmit}
      >

        {/* NAME */}

        <input
          type="text"
          name="name"
          aria-label="Your Name"
          placeholder="Your Name"
          autoComplete="name"
          value={form.name}
          onChange={(event) =>
            updateField("name", event.target.value)
          }
          required
          minLength={2}
          maxLength={100}
        />

        {/* EMAIL */}

        <input
          type="email"
          name="email"
          aria-label="Your Email"
          placeholder="Your Email"
          autoComplete="email"
          value={form.email}
          onChange={(event) =>
            updateField("email", event.target.value)
          }
          required
        />

        {/* SUBJECT */}

        <div className="roselle-contact-select-wrap">

          <select
            name="subject"
            aria-label="Subject"
            value={form.subject}
            onChange={(event) =>
              updateField("subject", event.target.value)
            }
            required
          >

            <option value="" disabled>
              Subject
            </option>

            {subjects.map((subject) => (
              <option
                key={subject}
                value={subject}
              >
                {subject}
              </option>
            ))}

          </select>

          <ChevronDown
            size={17}
            strokeWidth={1.4}
          />

        </div>

        {/* MESSAGE */}

        <textarea
          name="message"
          aria-label="Your Message"
          placeholder="Your Message"
          rows={5}
          value={form.message}
          onChange={(event) =>
            updateField("message", event.target.value)
          }
          required
          minLength={10}
          maxLength={2000}
        />

        {/* SUBMIT BUTTON */}

        <button
          type="submit"
          className="roselle-contact-submit"
        >
          SEND ENQUIRY

          <ArrowRight
            size={17}
            strokeWidth={1.5}
          />

        </button>

        {/* EMAIL STATUS */}

        {emailOpened && (
          <div
            className="roselle-contact-form-status"
            role="status"
          >
            <Mail
              size={19}
              strokeWidth={1.4}
            />

            <p>
              Complete your enquiry in your email
              application to send the message.
            </p>

          </div>
        )}

      </form>

    </div>
  );
}

/* READ SELECTED PRODUCT FROM URL */

function ContactFormWithParams() {
  const searchParams = useSearchParams();

  const product = (
    searchParams.get("product") || ""
  ).trim().slice(0, 100);

  return (
    <ContactFormContent
      key={product}
      product={product}
    />
  );
}

/* MAIN CONTACT FORM */

export default function ContactForm() {
  return (
    <Suspense
      fallback={<ContactFormContent product="" />}
    >
      <ContactFormWithParams />
    </Suspense>
  );
}