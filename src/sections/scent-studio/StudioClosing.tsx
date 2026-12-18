import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function StudioClosing() {
  return (
    <section className="studio-closing">
      <div className="studio-closing-content">
        <div className="studio-eyebrow">
          <span />
          THE ROSÉLLE PHILOSOPHY
          <span />
        </div>

        <h2>
          Some stories are best
          <br />
          told through <em>scent.</em>
        </h2>

        <p>
          Discover a fragrance that becomes a part of who you are.
        </p>

        <Link
          href="/collections"
          className="studio-outline-button"
        >
          EXPLORE THE COLLECTION
          <ArrowRight size={16} strokeWidth={1.4} />
        </Link>
      </div>
    </section>
  );
}