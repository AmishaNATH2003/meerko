import type { Metadata } from "next";
import { ComparePage, type Comparison } from "@/components/compare/compare-page";
import { FREE_CREDITS, proPrices } from "@/lib/pricing";
import { site } from "@/lib/site";
import { lushaSources } from "@/lib/sources";

export const metadata: Metadata = {
  // Targets "lusha alternative" (polynode-co/meerko#175).
  title: "Open-source Lusha alternative & Lusha pricing (2026) | Meerko",
  description: `Looking for a Lusha alternative you run from Claude or ChatGPT? Lusha's plans and credits next to Meerko, which finds and verifies work emails and sends from your own inbox. Cloud from $${proPrices.month}/mo.`,
  alternates: { canonical: "/alternatives/lusha" },
};

// Every Lusha cell cites Lusha's pricing page (plan table, feature table and FAQ) or its Engage page (FAQ), checked
// 14 Dec 2026, in USD. Lusha's phone-number credits are left out on purpose: this page compares email outbound.
const lusha: Comparison = {
  slug: "lusha",
  name: "Lusha",
  checkedOn: "14 Dec 2026",
  pitch: `A good Lusha alternative for founders who run outbound from an AI agent is Meerko: an open-source outbound engine you run from Claude, ChatGPT or your coding agent. It finds and verifies work emails, sends sequences from your own mailboxes, checks for replies and drafts answers you approve. Lusha is a B2B contact and company data platform, with a browser extension, buying signals, CRM sync and its own email sequences. Self-host Meerko for free, or start on Meerko Cloud with ${FREE_CREDITS} free credits and Pro from $${proPrices.month}/mo.`,
  links: [
    ["Meerko in Claude", "/claude"],
    ["Meerko in ChatGPT", "/chatgpt"],
    ["Find and verify emails", "/docs/emails"],
    ["Sign up", site.signupUrl],
  ],
  rows: [
    { label: "Paid plans from", meerko: `$${proPrices.month}/mo (Pro, 4,900 credits a month)`, them: "$49.90/mo (Starter, 400 credits a month)", source: lushaSources.pricing },
    { label: "Free plan", meerko: `${FREE_CREDITS} credits once, 1 mailbox`, them: "40 credits a month", source: lushaSources.pricing },
    { label: "Work email", meerko: "5 credits per email found, 1 per verification; misses are free", them: "1 credit per verified email revealed", source: lushaSources.pricing },
    { label: "Unused credits", meerko: "Pro's monthly credits roll over one month; bought credits never expire", them: "Roll over up to twice the monthly limit on Pro and Premium; not on Free or Starter", source: lushaSources.pricing },
    { label: "Sequences", meerko: "From your own Gmail, Outlook or IMAP; unlimited mailboxes on Pro", them: "Engage, at no extra charge: needs a Gmail or Outlook account, up to 1,000 emails a day", source: lushaSources.engage },
    {
      label: "AI assistant & API",
      meerko: "Every plan: MCP server, CLI and REST API; your agent also sends, reads replies and drafts answers",
      them: "MCP on every plan, for Claude, ChatGPT and other MCP clients; API with strict rate limits on Free and Starter",
      source: lushaSources.pricing,
    },
  ],
  pricing: {
    plans: [
      { name: "Free", price: "$0", detail: "40 credits a month, the browser extension and CRM integrations." },
      { name: "Starter", price: "$49.90/mo", detail: "400 credits a month, adds waterfall enrichment." },
      { name: "Pro", price: "$69.90/mo", detail: "600 credits a month, adds AI recommendations, website visitors, webhooks and team groups." },
      { name: "Premium", price: "$399.90/mo", detail: "3,400 credits a month, adds per-user credit allocation, advanced usage analysis and 3 CRM auto-sync workflows." },
    ],
    note: "Monthly billing as listed on Lusha's pricing page, in US dollars before tax. Billed annually, Starter is $37.45, Pro $52.45 and Premium $299.95 a month, with the year's credits upfront. Scale is custom, through sales. Each plan's price is its entry price; more credits cost more.",
    source: lushaSources.pricing,
  },
  faq: [
    [
      "What is a good alternative to Lusha?",
      "It depends on what you need. If you want a large B2B contact database with a browser extension, buying signals and CRM sync, Lusha covers that. If you run outbound from an AI agent, Meerko is an open-source alternative: Claude, ChatGPT or your coding agent finds and verifies work emails, sends sequences from your own mailboxes and drafts the replies, which you approve.",
    ],
    [
      "How much does Lusha cost?",
      "On monthly billing, Lusha's pricing page lists a Free plan with 40 credits a month, Starter at $49.90 (400 credits), Pro at $69.90 (600 credits) and Premium at $399.90 (3,400 credits), with custom Scale plans above that. Billed annually, the paid plans cost about 25% less.",
    ],
    [
      "How do Lusha credits work?",
      "Lusha charges 1 credit to reveal a verified email address. On monthly Pro and Premium plans, unused credits roll over up to twice the plan's monthly limit; on annual plans you get the year's credits upfront and unused ones reset at the end of the year.",
    ],
    [
      "Does Lusha work with Claude and ChatGPT?",
      `Yes. Lusha's pricing page lists an MCP server on every plan, including Free, for Claude, ChatGPT and other MCP clients. Meerko's MCP server, CLI and REST API also come with every plan. Beyond finding emails, Meerko's tools let your agent send sequences from your mailboxes and draft replies.`,
    ],
    [
      "Is there an open-source alternative to Lusha?",
      `Meerko is open source under AGPL-3.0. Self-host it for free with your own provider keys, or use Meerko Cloud, which starts free with ${FREE_CREDITS} credits.`,
    ],
  ],
  theyWin: [
    { text: "A free plan that refills: 40 credits every month, where Meerko's free credits come once.", source: lushaSources.pricing },
    { text: "Buying signals, lookalikes, AI recommendations and website visitor identification on its higher plans.", source: lushaSources.pricing },
    { text: "A browser extension that works on LinkedIn, CRMs, any website and Gmail, plus CRM export and auto-sync.", source: lushaSources.pricing },
    { text: "Compliance listed on every plan: GDPR, CCPA, SOC 2 and ISO 27701.", source: lushaSources.pricing },
  ],
};

export default function LushaAlternativePage() {
  return <ComparePage c={lusha} />;
}
