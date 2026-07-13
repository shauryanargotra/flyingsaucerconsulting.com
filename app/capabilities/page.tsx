import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  advisoryExperience,
  approach,
  expertise,
  softwareSolutions,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Expertise & Software",
  description:
    "Explore Flying Saucer Consulting's expertise in Theory of Constraints, Critical Chain Project Management, leadership, service excellence, and operating software.",
  alternates: { canonical: "/capabilities/" },
};

export default function CapabilitiesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="interior-header">
          <div className="shell">
            <p className="eyebrow light">Expertise & operating solutions</p>
            <h1>Focus the organization on what changes the whole system.</h1>
            <p>
              From strategy to front-line implementation, our work connects the
              limiting constraint to the measures, leadership behaviours, and
              operating routines required for lasting performance.
            </p>
          </div>
        </header>

        <section className="interior-section">
          <div className="shell page-intro-grid">
            <div>
              <p className="eyebrow">Management consulting</p>
              <h2>Four disciplines. One performance system.</h2>
            </div>
            <div>
              <p className="lead">
                Improvement is rarely blocked by a lack of ideas. It is blocked
                by diffuse priorities, local optimization, and measures that do
                not reveal the system constraint.
              </p>
              <p>
                Flying Saucer Consulting combines Theory of Constraints, CCPM,
                leadership alignment, service design, value engineering, and
                practical implementation. The result is a focused transformation
                agenda with clear economic and operating outcomes.
              </p>
            </div>
          </div>
        </section>

        <section className="interior-section stone">
          <div className="shell capability-detail-grid">
            {expertise.map((item) => (
              <article className="capability-detail" key={item.number}>
                <span className="expertise-number">{item.number}</span>
                <h2>{item.title}</h2>
                <p>{item.summary}</p>
                <ul className="detail-list">
                  {item.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="interior-section" id="approach">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Engagement path</p>
                <h2>Concise diagnosis. Shared blueprint. Hands-on implementation.</h2>
              </div>
              <Link className="text-link" href="/contact/">
                Begin confidentially <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="approach-detail-grid">
              {approach.map((step, index) => (
                <article className="approach-detail" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-section stone" id="software">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Software solutions</p>
                <h2>Make flow, service, and performance visible.</h2>
              </div>
            </div>
            <div className="software-detail-grid">
              {softwareSolutions.map((solution, index) => (
                <article className="software-detail" key={solution.title}>
                  <div>
                    <span className="expertise-number">0{index + 1}</span>
                    <h3>{solution.title}</h3>
                    <p>{solution.description}</p>
                  </div>
                  <ul className="detail-list">
                    {solution.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="interior-section">
          <div className="shell">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Advisory experience</p>
                <h2>Strategy and transformation across sectors and continents.</h2>
              </div>
            </div>
            <ul className="experience-list">
              {advisoryExperience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="closing-cta">
          <div className="shell closing-grid">
            <div>
              <p className="eyebrow light">The next constraint</p>
              <h2>Bring us the problem that resists conventional solutions.</h2>
            </div>
            <div>
              <p>
                A focused executive conversation is enough to establish the
                ambition, the current reality, and whether our approach is a fit.
              </p>
              <Link className="button" href="/contact/">
                Discuss your challenge
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
