import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Selected outcomes from Flying Saucer Consulting engagements across airports, real estate, manufacturing, healthcare, environmental services, and global growth.",
  alternates: { canonical: "/case-studies/" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="interior-header">
          <div className="shell">
            <p className="eyebrow light">Selected results</p>
            <h1>Measurable change in complex operating environments.</h1>
            <p>
              The organizations remain confidential where appropriate. The
              problems, interventions, and reported outcomes show how focused
              constraint management translates into operational and economic
              performance.
            </p>
          </div>
        </header>

        <section className="interior-section stone">
          <div className="shell case-study-list">
            {caseStudies.map((study) => (
              <article className="case-study-detail" id={study.slug} key={study.slug}>
                <div className="case-study-heading">
                  <div>
                    <p className="eyebrow">{study.sector}</p>
                    <h2>{study.title}</h2>
                    <p>{study.summary}</p>
                  </div>
                  <div className="case-primary-metric">
                    <strong>{study.metrics[0].value}</strong>
                    <span>{study.metrics[0].label}</span>
                  </div>
                </div>
                <div className="case-narrative">
                  <div>
                    <h3>Challenge</h3>
                    <p>{study.challenge}</p>
                  </div>
                  <div>
                    <h3>Intervention</h3>
                    <p>{study.intervention}</p>
                  </div>
                  <div>
                    <h3>Reported outcome</h3>
                    <p>{study.outcome}</p>
                  </div>
                </div>
                <div className="case-metrics" aria-label="Case study measures">
                  {study.metrics.map((metric) => (
                    <span key={metric.label}>
                      <strong>{metric.value}</strong> {metric.label}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="closing-cta">
          <div className="shell closing-grid">
            <div>
              <p className="eyebrow light">Apply the learning</p>
              <h2>Your constraint will be specific. The discipline is transferable.</h2>
            </div>
            <div>
              <p>
                Tell us where performance is stuck. We will help you frame the
                constraint and the smallest set of changes capable of improving
                the whole system.
              </p>
              <Link className="button" href="/contact/">
                Start a confidential conversation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
