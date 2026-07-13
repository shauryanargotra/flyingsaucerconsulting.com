import type { Metadata } from "next";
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

            <form
              className="contact-form"
              action={`mailto:${company.email}`}
              method="post"
              encType="text/plain"
            >
              <p className="eyebrow">Tell us what is stuck</p>
              <h2>Outline the current constraint.</h2>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="Name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Work email</label>
                  <input id="email" name="Email" type="email" autoComplete="email" required />
                </div>
                <div className="field">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="Company" type="text" autoComplete="organization" />
                </div>
                <div className="field">
                  <label htmlFor="topic">Primary area</label>
                  <select id="topic" name="Primary area" defaultValue="">
                    <option value="" disabled>Select one</option>
                    <option>Profit and growth</option>
                    <option>Project delivery</option>
                    <option>Leadership and transformation</option>
                    <option>Service delivery</option>
                    <option>Software solution</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field field-full">
                  <label htmlFor="challenge">What outcome is being constrained?</label>
                  <textarea
                    id="challenge"
                    name="Challenge"
                    placeholder="Briefly describe the current situation, the desired result, and what has already been tried."
                    required
                  />
                </div>
                <input type="hidden" name="Subject" value="New Flying Saucer Consulting inquiry" />
                <div className="field-full">
                  <button className="button" type="submit">Prepare email</button>
                  <p className="form-note">
                    This opens your email application so you can review the message
                    before sending it. The website itself does not store your entry.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
