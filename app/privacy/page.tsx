import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for the Flying Saucer Consulting website.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="interior-header">
          <div className="shell">
            <p className="eyebrow light">Privacy</p>
            <h1>A simple website with a minimal data footprint.</h1>
          </div>
        </header>
        <section className="interior-section">
          <div className="shell privacy-copy">
            <p>
              This website presents information about Flying Saucer Consulting
              Inc. It does not use an account system, advertising trackers, or a
              website database to collect inquiry details.
            </p>
            <h2>Contact inquiries</h2>
            <p>
              When you select Prepare email, your browser passes an encoded draft
              to your chosen email application for review. That application may
              process or save the draft under its own privacy practices. Nothing
              is submitted to this website or a third-party form service. We
              receive the information only if you choose to send the email, and
              use it to respond to your request and discuss potential services.
            </p>
            <h2>Hosting data</h2>
            <p>
              The website is hosted through GitHub Pages. Like most hosting
              providers, GitHub may process routine technical information needed
              to deliver and secure the site. Please refer to GitHub&apos;s own
              privacy documentation for its practices.
            </p>
            <h2>Questions</h2>
            <p>
              For a privacy question, email <a className="text-link" href={`mailto:${company.email}`}>{company.email}</a>.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
