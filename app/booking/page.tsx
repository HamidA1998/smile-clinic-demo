import type {Metadata} from "next";

import {BookingForm} from "@/components/booking-form";
import {PageHero} from "@/components/page-hero";
import {SiteShell} from "@/components/site-shell";
import {clinic} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Book | Your Smile Clinic",
  description:
    "Book a consultation, emergency appointment, or call-back with Your Smile Clinic in Manchester.",
};

const bookingSteps = [
  {
    title: "Choose the right route",
    body: "Cosmetic, restorative, emergency, or new-patient bookings should not all fall into the same inbox.",
  },
  {
    title: "Let AI capture the context",
    body: "Urgency, treatment intent, finance-fit, and preferred timing can be gathered before staff even reply.",
  },
  {
    title: "Move cleanly into the diary",
    body: "High-intent leads should flow into human confirmation, call-back handling, or same-day triage with no lost context.",
  },
];

const phoneFeatures = [
  "24/7 voice receptionist for missed calls and out-of-hours leads",
  "Booking intent capture for cosmetic, restorative, and emergency routes",
  "Common questions handled before handoff to staff",
  "Call-back request logging for front-desk follow-up",
];

export default function BookingPage() {
  return (
    <SiteShell cta="Call 0161 327 2878">
      <main>
        <PageHero
          eyebrow="Booking"
          title="A cleaner booking route for consultations, emergencies, and call-backs."
          copy="This page is designed to stop missed leads, answer common questions faster, and route patients into the right next step without front-desk friction."
          image="/generated/invisalign-campaign.png"
          imageAlt="Consultation booking visual"
          primaryCta={{href: "tel:01613272878", label: "Call 0161 327 2878"}}
          secondaryCta={{href: "/contact", label: "Send enquiry instead"}}
        />

        <section className="booking-layout">
          <div className="section-heading compact reveal">
            <p className="eyebrow">Request a booking</p>
            <h2>Tell the clinic what you need and how quickly you need it.</h2>
            <p className="section-copy">
              Cosmetic consultations, urgent appointments, and patients who are still
              unsure what they need should all be handled differently.
            </p>
          </div>
          <BookingForm />
        </section>

        <section className="booking-steps">
          <div className="process-grid">
            {bookingSteps.map((item, index) => (
              <article className="process-step reveal" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="voice-system">
          <div className="voice-system-copy reveal">
            <p className="eyebrow">AI phone concierge</p>
            <h2>A voice booking layer for missed calls, urgent triage, and common questions.</h2>
            <p>
              For a clinic like {clinic.name}, phone leads should not disappear after
              hours or pile up in the morning. A voice concierge can answer routine
              questions, capture booking intent, and route emergencies for faster staff action.
            </p>
          </div>
          <div className="voice-system-panel reveal">
            {phoneFeatures.map((feature) => (
              <div className="voice-line" key={feature}>
                <strong>{feature}</strong>
              </div>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
