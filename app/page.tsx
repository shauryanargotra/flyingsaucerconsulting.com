import Link from "next/link";
import Image from "next/image";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  approach,
  caseStudies,
  company,
  expertise,
  proofPoints,
  softwareSolutions,
} from "@/lib/content";

export default function Home() {
  const airport = caseStudies[0];
  const featured = [caseStudies[1], caseStudies[2], caseStudies[6], caseStudies[3]];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow light">Canada-based · Globally proven</p>
              <h1>
                Find the constraint.
                <span>Unlock performance.</span>
              </h1>
              <p className="hero-lede">
                We help leaders improve project delivery, service quality, and
                profit by identifying what is holding the organization back—and
                working alongside their teams to remove it.
              </p>
              <div className="button-row">
                <Link className="button" href="/contact/">
                  Discuss your challenge
                </Link>
                <Link className="text-link light-link" href="/case-studies/">
                  See measurable results <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            <div className="orbit-system" aria-label="From constraint to enterprise performance">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="constraint-node">
                <span>Constraint</span>
              </div>
              <div className="orbit-label label-revenue">Revenue</div>
              <div className="orbit-label label-delivery">Delivery</div>
              <div className="orbit-label label-service">Service</div>
              <div className="orbit-label label-profit">Profit</div>
            </div>
          </div>
        </section>

        <section className="proof-rail" aria-label="Selected experience">
          <div className="shell proof-grid">
            {proofPoints.map((point) => (
              <div className="proof-item" key={point.label}>
                <strong>{point.value}</strong>
                <span>{point.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section section-intro" id="about">
          <div className="shell split-intro">
            <div>
              <p className="eyebrow">The question we solve</p>
              <h2>How can a company grow without taking unnecessary risk?</h2>
            </div>
            <div className="intro-copy">
              <p className="lead">
                Leaders face pressure to raise revenue and profit while risk,
                complexity, and competing priorities continue to multiply.
              </p>
              <p>
                Flying Saucer Consulting applies the Theory of Constraints,
                Critical Chain Project Management, and practical operating
                strategy to focus the organization on the few changes that can
                materially improve the whole system.
              </p>
              <p>
                Our work is hands-on and measurable: understand the reality,
                find the limiting constraint, design the intervention, and help
                teams embed the new way of working.
              </p>
            </div>
          </div>
        </section>

        <section className="section expertise-section">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Expertise</p>
                <h2>Focused interventions. Enterprise-level outcomes.</h2>
              </div>
              <Link className="text-link" href="/capabilities/">
                Explore all expertise <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="expertise-list">
              {expertise.map((item) => (
                <article className="expertise-row" key={item.number}>
                  <span className="expertise-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <ul>
                    {item.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section airport-feature">
          <div className="shell airport-grid">
            <div className="airport-copy">
              <p className="eyebrow light">Featured result · Airport operations</p>
              <h2>{airport.title}</h2>
              <p>{airport.summary}</p>
              <Link className="text-link light-link" href="/case-studies/#airport-service-transformation">
                Read the transformation <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="before-after">
              {airport.metrics.map((metric, index) => {
                const [before, after] = metric.value.split("→").map((value) => value.trim());
                return (
                  <div className="comparison-row" key={metric.label}>
                    <span className="comparison-label">{metric.label}</span>
                    <span className="comparison-before">{before}</span>
                    <span className="comparison-arrow" aria-hidden="true">→</span>
                    <strong>{after || metric.value}</strong>
                    {index === 0 ? <span className="comparison-note">after intervention</span> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section results-section">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Selected outcomes</p>
                <h2>Evidence from complex operating environments.</h2>
              </div>
              <Link className="text-link" href="/case-studies/">
                View all case studies <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="result-grid">
              {featured.map((study, index) => (
                <article className={`result-card ${index === 0 ? "result-card-wide" : ""}`} key={study.slug}>
                  <p className="card-label">{study.sector}</p>
                  <div className="result-metric">
                    <strong>{study.metrics[0].value}</strong>
                    <span>{study.metrics[0].label}</span>
                  </div>
                  <h3>{study.title}</h3>
                  <p>{study.summary}</p>
                  <Link className="card-link" href={`/case-studies/#${study.slug}`} aria-label={`Read ${study.title}`}>
                    Read case study <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section working-model">
          <div className="shell working-grid">
            <div className="working-copy">
              <p className="eyebrow">How we work</p>
              <h2>From diagnosis to an operating advantage.</h2>
              <p>
                We work with leadership and operating teams—not around them.
                The process is intentionally focused, confidential, and designed
                to move from insight to measurable implementation.
              </p>
              <Link className="text-link" href="/capabilities/#approach">
                See the full engagement path <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <ol className="approach-preview">
              {approach.slice(0, 5).map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step.title}</strong>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section industries-section">
          <div className="shell industry-grid">
            <div>
              <p className="eyebrow">Cross-sector perspective</p>
              <h2>The constraint changes. The discipline does not.</h2>
            </div>
            <div className="industry-list" aria-label="Industry experience">
              <span>Infrastructure & airports</span>
              <span>Construction & real estate</span>
              <span>Manufacturing & chemicals</span>
              <span>Healthcare</span>
              <span>Retail & hospitality</span>
              <span>Municipal & environmental services</span>
            </div>
          </div>
        </section>

        <section className="section software-section" id="software">
          <div className="shell">
            <div className="software-intro">
              <p className="eyebrow light">Software solutions</p>
              <h2>Technology built around operating reality.</h2>
              <p>
                Our configurable software concepts extend the consulting work
                by making priorities, flow, service, and performance visible to
                the people running the system.
              </p>
            </div>
            <div className="software-grid">
              {softwareSolutions.map((solution, index) => (
                <article className="software-card" key={solution.title}>
                  <span className="software-index">0{index + 1}</span>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <ul>
                    {solution.features.slice(0, 3).map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <Link className="text-link light-link" href="/capabilities/#software">
              Explore software capabilities <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        <section className="section credentials-section">
          <div className="shell credentials-grid">
            <div className="credentials-copy">
              <p className="eyebrow">Continuous learning</p>
              <h2>Management discipline, strengthened by modern AI fluency.</h2>
              <p>
                Flying Saucer Consulting combines decades of transformation and
                operating experience with continued development in AI-enabled
                business practice, supported by professional certifications.
              </p>
            </div>

            <div className="credentials-showcase">
              <div className="certificate-stack" aria-label="TOCICO professional certificates">
                <figure className="certificate-card">
                  <a
                    className="certificate-link"
                    href="/brand/certificate-1.jpeg"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View the full-size TOC Critical Chain Project Management Practitioner certificate"
                  >
                    <span className="certificate-frame">
                      <Image
                        src="/brand/certificate-1.jpeg"
                        alt="TOCICO certificate for Vishesh Nargotra as a TOC Critical Chain Project Management Practitioner"
                        width={1596}
                        height={1200}
                        sizes="(max-width: 720px) calc(100vw - 64px), (max-width: 1050px) calc((100vw - 82px) / 2), 390px"
                      />
                    </span>
                    <figcaption className="certificate-caption">
                      <span className="credential-kicker">TOCICO · Practitioner certification</span>
                      <strong>Critical Chain Project Management Practitioner</strong>
                      <span className="credential-meta">
                        <span>Issued November 2, 2007</span>
                        <span className="certificate-action">View full size <span aria-hidden="true">↗</span></span>
                      </span>
                    </figcaption>
                  </a>
                </figure>

                <figure className="certificate-card">
                  <a
                    className="certificate-link"
                    href="/brand/certificate-2.jpeg"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="View the full-size TOC Fundamentals certificate"
                  >
                    <span className="certificate-frame">
                      <Image
                        src="/brand/certificate-2.jpeg"
                        alt="TOCICO certificate for Vishesh Nargotra in the TOC Fundamentals"
                        width={1123}
                        height={797}
                        sizes="(max-width: 720px) calc(100vw - 64px), (max-width: 1050px) calc((100vw - 82px) / 2), 390px"
                      />
                    </span>
                    <figcaption className="certificate-caption">
                      <span className="credential-kicker">TOCICO · Professional certification</span>
                      <strong>Certified in the TOC Fundamentals</strong>
                      <span className="credential-meta">
                        <span>Issued July 3, 2007</span>
                        <span className="certificate-action">View full size <span aria-hidden="true">↗</span></span>
                      </span>
                    </figcaption>
                  </a>
                </figure>
              </div>

              <figure className="credential-card credential-ai">
                <div className="credential-ai-image">
                  <Image
                    src="/brand/perplexity-fellow.png"
                    alt="Perplexity AI Business Fellowship"
                    width={1200}
                    height={628}
                    sizes="(max-width: 720px) calc(100vw - 40px), (max-width: 1050px) 58vw, 430px"
                  />
                </div>
                <figcaption className="credential-ai-caption">
                  <span className="credential-kicker">Perplexity · AI Business Fellowship</span>
                  <strong>Continued development in AI-enabled business practice.</strong>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <div className="shell closing-grid">
            <div>
              <p className="eyebrow light">A confidential first conversation</p>
              <h2>What is the one problem slowing everything else down?</h2>
            </div>
            <div>
              <p>
                Share the challenge, the ambition, and what has already been
                tried. We will help you determine whether a constraint-led
                intervention can make a material difference.
              </p>
              <Link className="button" href="/contact/">
                Start the conversation
              </Link>
              <div className="closing-contact">
                <a href={`mailto:${company.email}`}>{company.email}</a>
                <span>{company.hours}</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
