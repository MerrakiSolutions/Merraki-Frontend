import { PET_BRAND } from "./CaseStudies";
import type { ServiceContent } from "./ServiceTemplate";

export const DAILY_PNL: ServiceContent = {
  kicker: "DAILY P&L · ECOMMERCE",
  title: "Know your profit every morning, not at month end.",
  intro:
    "Your store, marketplaces, ads and product costs in one P&L that updates daily. See what's actually left after every fee, discount and return.",
  priceLine: "Start with a $499 Profit Leak Audit · Setup from $1,299 · Included in every monthly plan",
  features: {
    kicker: "WHAT YOU SEE",
    title: "Every number that decides your profit",
    items: [
      ["Net profit by day", "Not just revenue. What's left after everything."],
      ["Profit per order", "What each order really earns you."],
      ["Break-even ROAS", "The ROAS your ads need to make money."],
      ["SKU and channel profit", "Which products and channels carry the business."],
      ["Fees, discounts and returns", "Where money quietly leaks out."],
      ["Ad spend vs contribution", "Whether scaling ads is adding profit or burning it."],
    ],
  },
  steps: {
    kicker: "HOW IT WORKS",
    title: "Live in about three weeks.",
    items: [
      { label: "Step 1", title: "Connect your data", text: "Store, marketplaces, ad accounts and your product costs." },
      { label: "Step 2", title: "Build and check", text: "We build the P&L and match it against your books so the numbers agree." },
      { label: "Step 3", title: "Run it", text: "Your team runs it, or we run it for you every month." },
    ],
  },
  offers: {
    kicker: "TWO WAYS TO GET IT",
    title: "Build it once, or have us run it.",
    items: [
      {
        name: "One-time setup",
        price: "$1,299",
        text: "We build it, train your team, and hand it over.",
        points: ["Daily P&L across your platforms", "Profit per order and break-even ROAS", "SKU and channel view", "Walkthrough for your team"],
      },
      {
        name: "Clarity plan",
        price: "$1,199",
        suffix: "/ month",
        text: "We build it and run it, with a monthly review.",
        points: ["Everything in the setup", "Updated and checked every month", "Cash balance and burn", "Monthly summary and call"],
        dark: true,
      },
    ],
  },
  cases: {
    title: "Numbers that match the books.",
    items: [PET_BRAND],
  },
  faqs: [
    {
      q: "Which platforms can you include?",
      a: "Shopify, Amazon and other marketplaces, Meta and Google ads, and your product costs. If a platform lets you export its data, we can usually include it.",
    },
    {
      q: "Is this new software?",
      a: "No. It's built in Excel with automated data feeds, so you own it and there's no new subscription to pay for.",
    },
    {
      q: "Will it match my accounting?",
      a: "Yes. We check it against your books so the daily numbers and your accountant's numbers agree.",
    },
    {
      q: "Can we start smaller?",
      a: "Yes, with a Profit Leak Audit, for brands doing about $30k a month or more. In 7 days we go through your store, marketplace, ad and cost data and show where margin is leaking: fees, discounts, returns, shipping and ad spend that doesn't pay back. It's $499, and the full fee counts toward your Daily P&L setup if you start within 30 days. If we don't find a leak worth more than $499 a month, you get your money back.",
    },
    {
      q: "Setup or monthly plan: which should I pick?",
      a: "If you have someone in-house to update it, the one-time setup is enough. If not, the Clarity plan means we keep it running and review it with you each month.",
    },
  ],
  cta: "See your real profit in three weeks.",
};


export const FUNDRAISING: ServiceContent = {
  kicker: "FUNDRAISING · MODEL, VALUATION, PITCH DECK",
  title: "Walk into your raise with numbers investors trust.",
  intro:
    "A financial model that holds up in due diligence, a valuation you can defend, and a deck that tells the story. Built together, so every number matches.",
  priceLine: "Model from $1,499 · Valuation from $999 · Pitch deck from $799",
  features: {
    kicker: "WHAT INVESTORS LOOK FOR",
    title: "We build exactly that",
    items: [
      ["Clear assumptions", "Every number traces back to a driver investors can question."],
      ["Scenarios", "Base, upside and downside, so you're ready for 'what if'."],
      ["Unit economics", "CAC, LTV, payback or profit per order, done properly."],
      ["Use of funds and runway", "How much you need, what it buys, and how long it lasts."],
      ["A valuation you can defend", "A range with the reasoning behind it."],
      ["One consistent story", "Deck, model and valuation that all match."],
    ],
  },
  steps: {
    kicker: "HOW IT WORKS",
    title: "From your numbers to investor-ready.",
    items: [
      { label: "Step 1", title: "Kickoff", text: "Your business, your raise, and the data you already have." },
      { label: "Step 2", title: "Build", text: "Model first, then valuation and deck built on top of it." },
      { label: "Step 3", title: "Review and refine", text: "We walk you through it so you can answer any investor question." },
    ],
  },
  offers: {
    kicker: "PICK WHAT YOU NEED",
    title: "Take one, or all three together.",
    items: [
      {
        name: "Financial model",
        price: "$1,499",
        text: "A 3-year model built for fundraising.",
        points: ["P&L, cash flow and balance sheet", "Base, upside and downside", "Unit economics and hiring plan", "Use of funds and runway"],
        dark: true,
      },
      {
        name: "Valuation",
        price: "$999",
        text: "What your business is worth, and why.",
        points: ["DCF and comparable companies", "A clear valuation range", "Report you can share with investors"],
      },
      {
        name: "Pitch deck",
        price: "$799",
        text: "Your investor story, backed by numbers.",
        points: ["Story and slide structure", "Financial slides tied to the model", "Clean design, ready to send"],
      },
    ],
  },
  faqs: [
    {
      q: "Do I need all three?",
      a: "No. Each one works on its own. Done together, every number in the deck matches the model and the valuation, which is what investors check first.",
    },
    {
      q: "I already have a model. Can you work with it?",
      a: "Yes. We can review and fix your existing model instead of building from scratch.",
    },
    {
      q: "Who is this for?",
      a: "Pre-seed and seed founders in ecommerce and SaaS getting ready to raise.",
    },
    {
      q: "Will you help me answer investor questions?",
      a: "Yes. We walk you through the model so you understand every number and can handle due diligence with confidence.",
    },
  ],
  cta: "Get ready to raise with confidence.",
};
