import Link from "next/link";
import Image from "next/image";
import { company } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand brand-footer" href="/">
            <span className="brand-mark-wrap">
              <Image
                className="brand-mark"
                src="/brand/flying-saucer-mark-transparent.png"
                alt=""
                width={238}
                height={75}
                sizes="74px"
              />
            </span>
            <span className="brand-name">
              <strong>Flying Saucer</strong>
              <span>Consulting Inc.</span>
            </span>
          </Link>
          <p className="footer-positioning">
            Constraint-led transformation for measurable business performance.
          </p>
        </div>

        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            <Link href="/capabilities/">Expertise</Link>
            <Link href="/case-studies/">Case studies</Link>
            <Link href="/capabilities/#software">Software</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>

        <div>
          <p className="footer-label">Canadian office</p>
          <address>
            {company.address}
            <br />
            {company.hours}
          </address>
          <a className="footer-email" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>
      </div>

      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Flying Saucer Consulting Inc.</p>
        <Link href="/privacy/">Privacy</Link>
      </div>
    </footer>
  );
}
