import type {Metadata} from "next";
import Link from "next/link";

import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {serviceItems, treatmentGroups} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Treatments | Your Smile Clinic",
  description:
    "Explore whitening, Invisalign, bonding, veneers, implants, and restorative dentistry at Your Smile Clinic in Manchester.",
};

export default function TreatmentsPage() {
  return (
    <SiteShell cta="Request consultation">
      <main>
        <PageHero
          eyebrow="Treatments"
          title="Cosmetic, restorative, and replacement care tailored to your smile goals."
          copy="Explore the clinic’s core treatment areas, from whitening and Invisalign through to bonding, veneers, implants, and long-term smile maintenance."
          image="/generated/invisalign-campaign.png"
          imageAlt="Invisalign campaign visual"
          primaryCta={{href: "/booking", label: "Book a consultation"}}
          secondaryCta={{href: "/fees-and-finance", label: "Fees & finance"}}
        />

        <section className="services">
          <div className="section-heading reveal">
            <p className="eyebrow">Treatment areas</p>
            <h2>Choose the route that best matches what you want to change.</h2>
          </div>
          <div className="services-grid">
            {serviceItems.map((item) => (
              <article className={`service-card reveal${item.featured ? " service-featured" : ""}`} key={item.title}>
                <span>{item.eyebrow}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery">
          <div className="section-heading reveal">
            <p className="eyebrow">Planning your treatment</p>
            <h2>Cosmetic goals, comfort, and long-term care all matter.</h2>
          </div>
          <div className="treatment-grid">
            {treatmentGroups.map((group) => (
              <article className="treatment-card reveal" key={group.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={group.image} alt={group.title} />
                <div className="treatment-card-copy">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-cta reveal">
          <div className="section-heading compact">
            <p className="eyebrow">Need guidance?</p>
            <h2>Use the AI Smile Concierge or book a consultation with the team.</h2>
          </div>
          <div className="hero-actions">
            <Link className="button" href="/booking">
              Book consultation
            </Link>
            <Link className="button button-secondary" href="/">
              Try smile concierge
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
