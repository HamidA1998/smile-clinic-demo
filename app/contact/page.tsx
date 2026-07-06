import type {Metadata} from "next";

import {EnquiryForm} from "@/components/enquiry-form";
import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {clinic, contactOptions} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact | Your Smile Clinic",
  description:
    "Contact Your Smile Clinic in Manchester to book a consultation, ask a question, or speak to the team about cosmetic, restorative, or urgent dental care.",
};

export default function ContactPage() {
  return (
    <SiteShell cta="Call now">
      <main>
        <PageHero
          eyebrow="Contact"
          title="Book a consultation, ask a question, or talk through the best next step."
          copy="Whether you are interested in cosmetic dentistry, general care, or urgent advice, the clinic team can help guide you to the most suitable appointment."
          image="/generated/invisalign-campaign.png"
          imageAlt="Consultation visual"
          primaryCta={{href: "/booking", label: "Open booking page"}}
          secondaryCta={{href: "tel:01613272878", label: "Call 0161 327 2878"}}
        />

        <section className="proof">
          <div className="section-heading reveal">
            <p className="eyebrow">Ways to get started</p>
            <h2>Choose the route that feels easiest for you.</h2>
          </div>
          <div className="proof-grid">
            {contactOptions.map((item) => (
              <article className="reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact">
          <div className="contact-copy reveal">
            <p className="eyebrow">Contact the clinic</p>
            <h2>Tell us what you would like to improve.</h2>
            <p>
              Share your goals, ask about a consultation, or let the team know if you
              are feeling nervous or need urgent advice.
            </p>
            <ul className="contact-points">
              <li>{clinic.address}</li>
              <li>{clinic.phone}</li>
              <li>Complimentary consultation routes</li>
            </ul>
          </div>
          <EnquiryForm buttonLabel="Send enquiry" />
        </section>
      </main>
    </SiteShell>
  );
}
