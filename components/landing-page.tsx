import Link from "next/link";

import {EnquiryForm} from "@/components/enquiry-form";
import {TreatmentFinder} from "@/components/treatment-finder";
import {SiteShell} from "@/components/site-shell";
import {
  clinic,
  featuredQuote,
  galleryItems,
  homeTrustPoints,
  homepageAiFeatures,
  homepageMetrics,
  homepageNarrative,
  homepageProcess,
  treatmentRail,
  testimonials,
} from "@/lib/site-data";

export function LandingPage() {
  return (
    <SiteShell cta="Book consultation">
      <main id="top">
        <section className="home-hero">
          <div className="home-hero-copy reveal">
            <p className="eyebrow">Private cosmetic and general dentistry</p>
            <h1>A calmer Manchester clinic with sharper private-practice polish.</h1>
            <p className="lede">{clinic.description}</p>
            <div className="hero-actions">
              <Link className="button" href="/contact">
                Request consultation
              </Link>
              <Link className="button button-secondary" href="/treatments">
                Explore treatments
              </Link>
            </div>
            <ul className="hero-metrics home-metrics">
              {homepageMetrics.map((item) => (
                <li key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="home-hero-visual reveal">
            <figure className="hero-poster hero-poster-main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={clinic.heroImage} alt="Smile makeover campaign visual" />
            </figure>
            <div className="floating-panel hero-note-panel">
              <span className="badge">A refined first impression</span>
              <h2>Designed to feel clinical, calm, and quietly premium.</h2>
              {homeTrustPoints.map((point) => (
                <div className="panel-row" key={point}>
                  <strong>{point}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="treatment-marquee reveal" aria-label="Treatment highlights">
          <div className="treatment-marquee-track">
            {treatmentRail.concat(treatmentRail).map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </section>

        <section className="homepage-editorial">
          <div className="section-heading compact reveal">
            <p className="eyebrow">The clinic story</p>
            <h2>Cosmetic care, restorative quality, and clearer treatment routing from the first click.</h2>
          </div>
          <div className="editorial-grid">
            <div className="editorial-copy reveal">
              {homepageNarrative.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
            <figure className="editorial-quote reveal">
              <blockquote>{featuredQuote.quote}</blockquote>
              <figcaption>{featuredQuote.author}</figcaption>
            </figure>
          </div>
        </section>

        <section className="homepage-gallery" id="gallery">
          <div className="section-heading compact reveal">
            <p className="eyebrow">Atmosphere</p>
            <h2>Campaign-led visuals with a cleaner private-clinic tone.</h2>
          </div>
          <div className="gallery-hero-grid">
            <figure className="gallery-hero-main reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={galleryItems[0].src} alt={galleryItems[0].alt} />
            </figure>
            <div className="gallery-hero-stack">
              {galleryItems.slice(1, 4).map((item) => (
                <figure className="gallery-hero-small reveal" key={item.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="homepage-ai" id="ai-stack">
          <div className="homepage-ai-shell">
            <div className="section-heading compact reveal">
              <p className="eyebrow">AI growth layer</p>
              <h2>The digital operating system this clinic should actually have.</h2>
              <p className="section-copy">
                For a business like Your Smile Clinic, AI should not feel like a gimmick.
                It should route leads, reduce front-desk friction, qualify bigger cases,
                and bring lapsed patients back into the pipeline.
              </p>
            </div>
            <div className="homepage-ai-grid">
              <div className="homepage-ai-list">
                {homepageAiFeatures.map((item) => (
                  <article className="ai-line-item reveal" key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
              <div className="homepage-ai-tools reveal">
                <div className="section-heading compact">
                  <p className="eyebrow">Live intake</p>
                  <h2>Start the right consultation sooner.</h2>
                </div>
                <TreatmentFinder />
              </div>
            </div>
          </div>
        </section>

        <section className="homepage-process">
          <div className="process-grid">
            {homepageProcess.map((item) => (
              <article className="process-step reveal" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="homepage-testimonials">
          <div className="section-heading compact reveal">
            <p className="eyebrow">Patient experience</p>
            <h2>Designed to feel measured, reassuring, and never rushed.</h2>
          </div>
          <div className="testimonial-columns">
            {testimonials.map((item) => (
              <article className="testimonial-line reveal" key={item.quote}>
                <p>{item.quote}</p>
                <strong>{item.author}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="contact contact-home" id="contact">
          <div className="contact-copy reveal">
            <p className="eyebrow">Book your visit</p>
            <h2>Talk to the clinic about cosmetic, restorative, or urgent care.</h2>
            <p>
              Whether you are exploring whitening, Invisalign, bonding, veneers,
              implants, or a more urgent issue, the team can guide you to the best next step.
            </p>
            <ul className="contact-points">
              <li>{clinic.address}</li>
              <li>{clinic.phone}</li>
              <li>Complimentary consultation routes available</li>
              <li>New and nervous patients welcome</li>
            </ul>
          </div>
          <EnquiryForm />
        </section>
      </main>
    </SiteShell>
  );
}
