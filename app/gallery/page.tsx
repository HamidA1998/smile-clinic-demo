import type {Metadata} from "next";

import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {galleryItems, testimonials} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Gallery | Your Smile Clinic",
  description:
    "Browse smile design, whitening, and clinic visuals from Your Smile Clinic in Manchester, with a more polished presentation of care and confidence-led results.",
};

export default function GalleryPage() {
  return (
    <SiteShell cta="Book smile consultation">
      <main>
        <PageHero
          eyebrow="Smile gallery"
          title="A more polished visual story for smile design, whitening, and confidence-led care."
          copy="This gallery combines clinic imagery and campaign-quality creative direction to give patients a clearer sense of atmosphere, finish, and treatment possibility."
          image="/generated/whitening-campaign.png"
          imageAlt="Whitening campaign visual"
          primaryCta={{href: "/contact", label: "Book consultation"}}
        />

        <section className="gallery">
          <div className="section-heading reveal">
            <p className="eyebrow">Gallery highlights</p>
            <h2>Visuals that support trust, not just decoration.</h2>
          </div>
          <div className="gallery-grid gallery-grid-six">
            {galleryItems.map((item, index) => (
              <figure className={`gallery-card reveal${index === 0 ? " tall" : ""}`} key={item.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.src} alt={item.alt} />
              </figure>
            ))}
          </div>
        </section>

        <section className="proof">
          <div className="section-heading reveal">
            <p className="eyebrow">Patient voices</p>
            <h2>A confident finish matters, but so does how the journey feels.</h2>
          </div>
          <div className="proof-grid">
            {testimonials.map((item) => (
              <article className="reveal" key={item.quote}>
                <h3>{item.author}</h3>
                <p>{item.quote}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
