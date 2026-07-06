import type {Metadata} from "next";

import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {aboutPillars, clinic} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About | Your Smile Clinic",
  description:
    "Learn more about Your Smile Clinic in Manchester, the clinic philosophy, and the calmer private-practice approach behind cosmetic and restorative care.",
};

export default function AboutPage() {
  return (
    <SiteShell cta="Get in touch">
      <main>
        <PageHero
          eyebrow="About the clinic"
          title="A more considered private dental experience in Manchester city centre."
          copy="Your Smile Clinic combines cosmetic focus, restorative quality, and a calmer patient experience for people who want thoughtful dentistry as much as they want beautiful results."
          image="https://static.wixstatic.com/media/c18190_44c752c71cd346c288e12a564de23c40~mv2_d_6240_4160_s_4_2.jpg/v1/fill/w_980,h_1400,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c18190_44c752c71cd346c288e12a564de23c40~mv2_d_6240_4160_s_4_2.jpg"
          imageAlt="Clinic interior"
          primaryCta={{href: "/contact", label: "Book a visit"}}
        />

        <section className="proof">
          <div className="section-heading reveal">
            <p className="eyebrow">Philosophy</p>
            <h2>Private dentistry should feel calm, well-guided, and properly tailored.</h2>
          </div>
          <div className="proof-grid">
            {aboutPillars.map((item) => (
              <article className="reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact">
          <div className="contact-copy reveal">
            <p className="eyebrow">Visit</p>
            <h2>Conveniently placed for city-centre patients.</h2>
            <p>
              Located at {clinic.address}, the clinic is designed for consultations,
              treatment planning, and ongoing care with a calmer private-practice feel.
            </p>
          </div>
          <div className="contact-form reveal">
            <div className="contact-card">
              <h3>Address</h3>
              <p>{clinic.address}</p>
            </div>
            <div className="contact-card">
              <h3>Phone</h3>
              <p>{clinic.phone}</p>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
