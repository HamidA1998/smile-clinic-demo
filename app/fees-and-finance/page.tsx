import type {Metadata} from "next";

import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {financeItems} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Fees & Finance | Your Smile Clinic",
  description:
    "Understand consultations, staged treatment planning, and finance-friendly routes at Your Smile Clinic in Manchester.",
};

export default function FeesAndFinancePage() {
  return (
    <SiteShell cta="Ask about finance">
      <main>
        <PageHero
          eyebrow="Fees & finance"
          title="Clearer conversations around treatment planning, affordability, and staged care."
          copy="Private dentistry often needs more context than a single number. This page gives patients a calmer explanation of consultations, finance support, and how larger treatment plans can be approached."
          image="/generated/makeover-campaign.png"
          imageAlt="Smile makeover visual"
          primaryCta={{href: "/booking", label: "Discuss your options"}}
        />

        <section className="proof">
          <div className="section-heading reveal">
            <p className="eyebrow">What patients want to know</p>
            <h2>Finance and planning should feel clear long before booking day.</h2>
          </div>
          <div className="proof-grid">
            {financeItems.map((item) => (
              <article className="reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="services">
          <div className="section-heading reveal">
            <p className="eyebrow">A better pricing experience</p>
            <h2>Patients should understand the route before they commit to treatment.</h2>
            <p className="section-copy">
              The right digital experience helps patients understand whether they are
              exploring a quick cosmetic improvement, a staged smile design, or a
              more involved implant or restorative plan.
            </p>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
