"use client";

import {FormEvent, useState} from "react";

const flows = {
  whiter: {
    speed: {
      title: "Whitening first consultation",
      copy: "Lead with a whitening consultation, then offer enamel-safe polishing and a simple maintenance plan. This is a strong route for quick cosmetic wins.",
      tags: ["Fast conversion", "Low-friction treatment", "Starter offer"],
    },
    budget: {
      title: "Whitening plus finance reassurance",
      copy: "Show whitening options with realistic maintenance expectations and an entry-level spend range so price-sensitive visitors do not disappear.",
      tags: ["Budget-safe", "Entry route", "Email follow-up"],
    },
    natural: {
      title: "Natural-brightness consultation",
      copy: "Frame the consultation around subtle shade improvement and long-term tooth health rather than dramatic cosmetic language.",
      tags: ["Natural result", "Trust-building", "Health-led"],
    },
    longterm: {
      title: "Whitening with maintenance plan",
      copy: "Pair whitening with a hygiene and retention plan to improve lifetime value and make the treatment feel more complete.",
      tags: ["Retention opportunity", "Recall-friendly", "Upsell ready"],
    },
  },
  straighter: {
    speed: {
      title: "Short-term alignment review",
      copy: "Start with clear-aligner eligibility and explain realistic timing. This works well when visitors want visible improvement without traditional braces.",
      tags: ["Invisalign intent", "High-ticket lead", "Photo capture"],
    },
    budget: {
      title: "Aligner finance conversation",
      copy: "Lead with monthly-payment framing and treatment timeline. Price anxiety is often the main blocker for straightening leads.",
      tags: ["Finance-led", "Reduced drop-off", "High value"],
    },
    natural: {
      title: "Subtle straightening route",
      copy: "Present alignment as a discreet confidence upgrade with before-and-after proof from similar cases.",
      tags: ["Natural look", "Proof heavy", "Premium feel"],
    },
    longterm: {
      title: "Comprehensive alignment plan",
      copy: "Focus on longevity, retention, and bite considerations so the prospect sees this as a lasting investment rather than a cosmetic impulse.",
      tags: ["Long-term value", "Clinician-led", "Higher trust"],
    },
  },
  chipped: {
    speed: {
      title: "Composite bonding consultation",
      copy: "Fast cosmetic improvement with whitening discussion and optional edge refinement. Strong fit for image-conscious patients with minor aesthetic issues.",
      tags: ["Quick win", "Popular treatment", "Consult-ready"],
    },
    budget: {
      title: "Bonding with phased options",
      copy: "Show how patients can improve the most visible teeth first, then phase the rest later if needed.",
      tags: ["Flexible plan", "Budget adaptable", "Warm lead"],
    },
    natural: {
      title: "Bonding versus porcelain review",
      copy: "Use AI to explain the difference between composite and porcelain in plain English, then guide to the best-fit consultation.",
      tags: ["Education-led", "Builds confidence", "Reduces confusion"],
    },
    longterm: {
      title: "Porcelain veneer suitability check",
      copy: "For patients prioritizing durability and polish, move them toward a veneer consultation with strong case examples and clinician authority.",
      tags: ["Premium lead", "Case-study driven", "Higher value"],
    },
  },
  missing: {
    speed: {
      title: "Urgent replacement review",
      copy: "Route to implants or provisional replacement discussion quickly, with reassurance on process and healing timelines.",
      tags: ["Urgent need", "Callback flow", "High-value case"],
    },
    budget: {
      title: "Replacement options estimator",
      copy: "Compare bridges, dentures, and implants in a simple cost-versus-longevity layout so patients stay engaged instead of bouncing.",
      tags: ["Decision support", "Finance critical", "Reassurance"],
    },
    natural: {
      title: "Natural smile restoration consult",
      copy: "Lead with confidence, chewing comfort, and realistic outcomes. This audience responds well to calm explanation and proof.",
      tags: ["Emotion-led", "Trust-led", "Concierge follow-up"],
    },
    longterm: {
      title: "Implant planning consultation",
      copy: "Present implants as the most stable long-term solution, then collect enough info for a staff follow-up before formal booking.",
      tags: ["Premium case", "Long-cycle nurture", "Needs proof"],
    },
  },
  makeover: {
    speed: {
      title: "Smile makeover fast-track call",
      copy: "Use an AI concierge to narrow likely combinations before the consultation so the patient arrives feeling understood.",
      tags: ["Complex lead", "High intent", "Pre-qualified"],
    },
    budget: {
      title: "Phased makeover planning",
      copy: "Break down a makeover into phases with budget anchors. This keeps ambitious leads alive rather than losing them at first price shock.",
      tags: ["Lead rescue", "Budget-aware luxury", "Phased plan"],
    },
    natural: {
      title: "Bespoke smile design route",
      copy: "Lead with facial harmony, natural finish, and clinician artistry. This is where premium positioning matters most.",
      tags: ["Premium positioning", "Visual proof", "High value"],
    },
    longterm: {
      title: "Comprehensive smile design consultation",
      copy: "A multi-treatment consultation that combines fit, maintenance, and expected longevity into one premium narrative.",
      tags: ["Luxury care", "High LTV", "White-glove nurture"],
    },
  },
} as const;

const budgetTone = {
  entry: "entry-friendly",
  mid: "mid-tier",
  premium: "premium-ready",
} as const;

type Concern = keyof typeof flows;
type Priority = keyof (typeof flows)[Concern];
type Budget = keyof typeof budgetTone;

const initialConcern: Concern = "chipped";
const initialPriority: Priority = "speed";
const initialBudget: Budget = "mid";

export function TreatmentFinder() {
  const [concern, setConcern] = useState<Concern>(initialConcern);
  const [priority, setPriority] = useState<Priority>(initialPriority);
  const [budget, setBudget] = useState<Budget>(initialBudget);
  const [result, setResult] = useState(flows[initialConcern][initialPriority]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult(flows[concern][priority]);
  };

  return (
    <div className="demo-grid">
      <form className="demo-form reveal" onSubmit={onSubmit}>
        <label>
          Main concern
          <select value={concern} onChange={(event) => setConcern(event.target.value as Concern)}>
            <option value="whiter">Whiter smile</option>
            <option value="straighter">Straighter teeth</option>
            <option value="chipped">Chips or uneven edges</option>
            <option value="missing">Missing teeth</option>
            <option value="makeover">Full smile makeover</option>
          </select>
        </label>
        <label>
          Priority
          <select value={priority} onChange={(event) => setPriority(event.target.value as Priority)}>
            <option value="speed">Fast result</option>
            <option value="budget">Budget clarity</option>
            <option value="natural">Most natural look</option>
            <option value="longterm">Longest-lasting fix</option>
          </select>
        </label>
        <label>
          Budget comfort
          <select value={budget} onChange={(event) => setBudget(event.target.value as Budget)}>
            <option value="entry">Entry-level</option>
            <option value="mid">Mid-range</option>
            <option value="premium">Premium</option>
          </select>
        </label>
        <button className="button" type="submit">
          Generate recommendation
        </button>
      </form>

      <div className="demo-result reveal">
        <p className="result-label">Recommended route</p>
        <h3>{result.title}</h3>
        <p>{result.copy}</p>
        <div className="result-tags">
          {result.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
          <span>{budgetTone[budget]}</span>
        </div>
      </div>
    </div>
  );
}
