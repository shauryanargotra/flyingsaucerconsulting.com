import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a confidential conversation with Flying Saucer Consulting in Pickering, Ontario.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <header className="interior-header">
          <div className="shell">
            <p className="eyebrow light">Contact</p>
            <h1>Start with the challenge that matters most.</h1>
            <p>
              A focused first conversation can establish the ambition, the
              current reality, and whether a constraint-led intervention could
              make a material difference.
            </p>
          </div>
        </header>

        <section className="interior-section">
          <div className="shell contact-layout">
            <aside className="contact-details">
              <p className="eyebrow">Canadian office</p>
              <h2>Pickering, Ontario.</h2>
              <div className="contact-block">
                <span>Email</span>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </div>
              <div className="contact-block">
                <span>Office</span>
                <address>{company.address}</address>
              </div>
              <div className="contact-block">
                <span>Service hours</span>
                <p>{company.hours}</p>
              </div>
              <div className="contact-block">
                <span>Confidentiality</span>
                <p>
                  A non-disclosure agreement can be put in place before deeper
                  operational or financial information is shared.
                </p>
              </div>
            </aside>

            <ContactForm recipient={company.email} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
