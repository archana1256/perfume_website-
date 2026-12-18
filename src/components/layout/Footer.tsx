import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">

      <h2>ROSÉLLE</h2>

      <p>ELEGANCE IN EVERY NOTE.</p>

      <div className="footer-links">

        <Link href="/">HOME</Link>

        <Link href="/about">ABOUT</Link>

        <Link href="/collections">COLLECTIONS</Link>

        <Link href="/scent-studio">SCENT STUDIO</Link>

        <Link href="/contact">CONTACT</Link>

      </div>

      <span>
        © 2026 ROSÉLLE. ALL RIGHTS RESERVED.
      </span>

    </footer>
  );
}