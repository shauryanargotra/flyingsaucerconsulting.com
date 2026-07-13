import Link from "next/link";
import Image from "next/image";

const nav = [
  { href: "/capabilities/", label: "Expertise" },
  { href: "/case-studies/", label: "Results" },
  { href: "/capabilities/#software", label: "Software" },
  { href: "/#about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Flying Saucer Consulting home">
          <span className="brand-mark-wrap">
            <Image
              className="brand-mark"
              src="/brand/flying-saucer-mark-transparent.png"
              alt=""
              width={238}
              height={75}
              sizes="74px"
              priority
            />
          </span>
          <span className="brand-name">
            <strong>Flying Saucer</strong>
            <span>Consulting Inc.</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-small header-cta" href="/contact/">
          Discuss your challenge
        </Link>

        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <Link className="button" href="/contact/">
              Discuss your challenge
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
