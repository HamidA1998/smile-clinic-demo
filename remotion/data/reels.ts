export type ReelConfig = {
  id: string;
  title: string;
  hook: string;
  cta: string;
  phone: string;
  address: string;
  accent: string;
  scenes: {title: string; copy: string}[];
  heroImage: string;
};

export const reelConfigs: ReelConfig[] = [
  {
    id: "yoursmile-invisalign",
    title: "Invisalign Consult Reel",
    hook: "Want straighter teeth without the obvious braces look?",
    cta: "Book a complimentary Invisalign consultation",
    phone: "0161 327 2878",
    address: "75 Dale Street, Manchester",
    accent: "#156474",
    heroImage: "/generated/invisalign-campaign.png",
    scenes: [
      {title: "Manchester cosmetic care", copy: "A premium city-centre clinic with a calmer first impression."},
      {title: "Discreet straightening", copy: "Show aligners as a confidence-led upgrade, not just an orthodontic product."},
      {title: "Faster qualification", copy: "AI intake captures treatment intent, budget comfort, and consultation urgency."},
      {title: "Close with certainty", copy: "Phone, WhatsApp, and consultation booking end the reel with one action."},
    ],
  },
  {
    id: "yoursmile-whitening",
    title: "Whitening Fast-Win Reel",
    hook: "A brighter smile can be a very fast confidence upgrade.",
    cta: "Ask about whitening and maintenance plans",
    phone: "0161 327 2878",
    address: "75 Dale Street, Manchester",
    accent: "#0a4653",
    heroImage: "/generated/whitening-campaign.png",
    scenes: [
      {title: "Fast aesthetic win", copy: "Speak to event-driven and image-conscious patients without sounding generic."},
      {title: "Shade, sensitivity, maintenance", copy: "Answer the buying questions early so visitors do not bounce to compare elsewhere."},
      {title: "Lead capture", copy: "Use entry-level consultation framing and same-day follow-up prompts."},
    ],
  },
  {
    id: "yoursmile-makeover",
    title: "Smile Makeover Reel",
    hook: "Not sure if you need bonding, veneers, whitening, or all three?",
    cta: "Start with the AI Smile Concierge",
    phone: "0161 327 2878",
    address: "75 Dale Street, Manchester",
    accent: "#234a52",
    heroImage: "/generated/makeover-campaign.png",
    scenes: [
      {title: "Complex cosmetic choices", copy: "Position the clinic as the guide, not just the provider."},
      {title: "AI treatment matching", copy: "Help uncertain patients understand likely pathways before they commit."},
      {title: "Proof and premium care", copy: "Pair the story with results, clinic imagery, and a white-glove consultation finish."},
      {title: "Make the CTA easy", copy: "Call, WhatsApp, or book a premium consult."},
    ],
  },
];
