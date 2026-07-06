export type AssistantFaq = {
  question: string;
  answer: string;
  keywords: string[];
  cta?: {label: string; href: string};
};

export const assistantFaqs: AssistantFaq[] = [
  {
    question: "How do I book a consultation?",
    answer:
      "You can request a cosmetic, restorative, emergency, or new-patient appointment through the booking page. The clinic can also arrange a call-back if you are unsure which consultation you need.",
    keywords: ["book", "booking", "consultation", "appointment", "schedule"],
    cta: {label: "Open booking page", href: "/booking"},
  },
  {
    question: "Do you offer emergency appointments?",
    answer:
      "Yes. The clinic should triage broken teeth, swelling, pain, and urgent concerns quickly. Use the booking page and choose the emergency route so the enquiry is prioritised properly.",
    keywords: ["emergency", "urgent", "pain", "swelling", "broken tooth"],
    cta: {label: "Book urgent care", href: "/booking"},
  },
  {
    question: "What cosmetic treatments do you offer?",
    answer:
      "Core cosmetic routes include Invisalign, whitening, composite bonding, veneers, and broader smile makeovers. If you are unsure which route fits, the AI Smile Concierge can narrow the best starting consultation.",
    keywords: ["cosmetic", "invisalign", "whitening", "bonding", "veneers", "smile makeover"],
    cta: {label: "Explore treatments", href: "/treatments"},
  },
  {
    question: "Do you offer finance?",
    answer:
      "The clinic positions finance and staged treatment planning as part of the consultation process, especially for larger cosmetic, implant, or restorative cases.",
    keywords: ["finance", "cost", "price", "fees", "monthly", "0%"],
    cta: {label: "View fees and finance", href: "/fees-and-finance"},
  },
  {
    question: "I am a nervous patient. Can the clinic help?",
    answer:
      "Yes. A calmer pace, clearer explanations, and more guided front-desk communication are a core part of the clinic experience for new and nervous patients.",
    keywords: ["nervous", "anxious", "scared", "worried"],
    cta: {label: "Send an enquiry", href: "/contact"},
  },
  {
    question: "Can I speak to someone instead of typing?",
    answer:
      "Yes. The booking flow includes a call-back option, and the AI phone concierge concept is designed to handle common questions, availability checks, and booking requests before handing off to staff.",
    keywords: ["call", "phone", "callback", "speak", "talk"],
    cta: {label: "Request a call-back", href: "/booking"},
  },
];

export type AssistantReply = {
  answer: string;
  suggestedReplies: string[];
  cta?: {label: string; href: string};
};

export function buildAssistantReply(message: string): AssistantReply {
  const normalized = message.toLowerCase();
  const match = assistantFaqs.find((faq) =>
    faq.keywords.some((keyword) => normalized.includes(keyword))
  );

  if (match) {
    return {
      answer: match.answer,
      suggestedReplies: [
        "Show me the booking options",
        "Tell me about fees and finance",
        "I need help choosing the right consultation",
      ],
      cta: match.cta,
    };
  }

  return {
    answer:
      "The quickest route is to tell the clinic whether your concern is cosmetic, restorative, emergency, or new-patient. I can guide you to the right booking route, explain fees and finance, or arrange a call-back request.",
    suggestedReplies: [
      "I need an emergency appointment",
      "I want Invisalign or whitening",
      "Can someone call me back?",
    ],
    cta: {label: "Start booking", href: "/booking"},
  };
}
