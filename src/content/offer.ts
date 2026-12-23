export interface OfferTab {
  label: string;
  tagline: string;
  heading: string;
  description: string;
  accent: string;
  items: { title: string; detail: string }[];
}

export const offerTabs: OfferTab[] = [
  {
    label: "Build",
    tagline: "The product",
    heading: "We build it",
    description: "One partner leads the product with a team that has shipped software before.",
    accent: "#2340B8",
    items: [
      { title: "Product strategy", detail: "what to build first" },
      { title: "UX and design", detail: "flows, screens, prototypes" },
      { title: "Engineering", detail: "web, mobile, back end" },
      { title: "AI and automation", detail: "where it saves real work" },
      { title: "Launch and support", detail: "hosting, fixes, updates" },
    ],
  },
  {
    label: "Sell",
    tagline: "The market",
    heading: "We sell it",
    description: "The other partner leads the market: who buys, why, for how much, and how to reach them.",
    accent: "#E4572E",
    items: [
      { title: "Positioning", detail: "who it's for, why now" },
      { title: "Brand", detail: "name, identity, voice" },
      { title: "Pricing", detail: "what buyers will pay" },
      { title: "Growth", detail: "content, ads, partnerships" },
      { title: "Sales systems", detail: "pipeline, follow-up, first deals" },
    ],
  },
  {
    label: "Stay",
    tagline: "The long run",
    heading: "We stay",
    description: "Ten paying customers is where most partners leave. It's where we keep going, as owners.",
    accent: "#ECEAE4",
    items: [
      { title: "Board seat", detail: "strategy and big decisions" },
      { title: "Next versions", detail: "the roadmap after launch" },
      { title: "Hiring", detail: "your first key people" },
      { title: "New markets", detail: "the next segment or country" },
      { title: "Fundraising", detail: "pitch, numbers, investor intros" },
      { title: "Partnerships", detail: "channels and distribution" },
    ],
  },
];
