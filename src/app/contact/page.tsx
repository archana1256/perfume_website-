import type { Metadata } from "next";

import ContactPage from "../../sections/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | ROSÉLLE",

  description:
    "Get in touch with ROSÉLLE. Discover personalised fragrance recommendations, customer assistance and our luxury fragrance boutique.",
};

export default function Page() {
  return <ContactPage />;
}