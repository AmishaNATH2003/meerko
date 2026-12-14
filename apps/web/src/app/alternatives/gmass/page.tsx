import type { Metadata } from "next";
import { ComparePage, type Comparison } from "@/components/compare/compare-page";
import { FREE_CREDITS, proPrices } from "@/lib/pricing";
import { site } from "@/lib/site";
import { gmassSources } from "@/lib/sources";

export const metadata: Metadata = {
  // Targets "gmass alternative" (polynode-co/meerko#178).
  title: "GMass Alternative: Send From Gmail, Run From Your AI Agent | Meerko",
  description:
    "Looking for a GMass alternative? Meerko still sends from your own Gmail, but your AI agent finds the leads, writes each email, follows up and watches replies. Open source.",
  alternates: { canonical: "/alternatives/gmass" },
};

// GMass cells cite its pricing page (plan feature lists), its FAQ and its MCP server post, checked 14 Dec 2026. GMass
// shows prices in the visitor's local currency, so this page names its plans but quotes no GMass prices.
const gmass: Comparison = {
  slug: "gmass",
  name: "GMass",
  checkedOn: "14 Dec 2026",
  pitch: `A good GMass alternative for founders who run outbound from an AI agent is Meerko. GMass runs mail merge and cold email inside Gmail: you write the campaign in the compose window and send it to a list from a Google Sheet. Meerko still sends from your own Gmail (or Outlook), but your AI agent in Claude, ChatGPT or your coding agent finds and verifies the leads, writes each email, follows up and watches the replies, drafting answers you approve. It's open source: self-host it for free, or start on Meerko Cloud with ${FREE_CREDITS} free credits and Pro from $${proPrices.month}/mo.`,
  links: [
    ["Meerko in Claude", "/claude"],
    ["Meerko in ChatGPT", "/chatgpt"],
    ["Mailboxes docs", "/docs/mailboxes"],
    ["Sign up", site.signupUrl],
  ],
  rows: [
    {
      label: "Where you work",
      meerko: "Claude, ChatGPT, your coding agent, the CLI or the dashboard",
      them: "Inside Gmail: a Chrome extension adds a GMass button to the compose window",
      source: gmassSources.faq,
    },
    { label: "Free to start", meerko: `Free plan: ${FREE_CREDITS} credits once, 1 mailbox`, them: "7-day free trial, up to 50 emails a day", source: gmassSources.faq },
    {
      label: "Mailboxes",
      meerko: "Your own Gmail, Outlook or IMAP; unlimited on Pro",
      them: "Your Gmail or Google Workspace account; third-party SMTP to send past Gmail's limits; inbox rotation on Premium and up",
      source: gmassSources.pricing,
    },
    {
      label: "Lead data",
      meerko: "Your agent finds and verifies emails, pay per result",
      them: "You bring the list: a Google Sheet, or one built by searching your Gmail; free email verification",
      source: gmassSources.pricing,
    },
    { label: "Follow-ups", meerko: "Sequences that stop for a lead when they reply", them: "Automatic follow-up sequences on Premium and up", source: gmassSources.pricing },
    {
      label: "AI assistant & API",
      meerko: "Every plan, Free included: MCP server, CLI and REST API",
      them: "MCP server for Claude, ChatGPT and other clients on Premium, Professional and Team; API and Zapier on Premium and up",
      source: gmassSources.mcp,
    },
  ],
  faq: [
    [
      "What is a good alternative to GMass?",
      "It depends on how you work. If you want to write and send mail merges from the Gmail compose window, GMass is built for that. If you run outbound from an AI agent, Meerko is an open-source alternative: Claude, ChatGPT or your coding agent finds and verifies the leads, writes each email, sends it from your own Gmail or Outlook, follows up and drafts the replies, which you approve.",
    ],
    [
      "Is GMass free?",
      "GMass's FAQ says it offers a free trial for 7 days, during which you can send 50 emails a day; after that you need a paid plan. Meerko Cloud has a free plan with " +
        `${FREE_CREDITS} credits and 1 mailbox, and self-hosting Meerko is free.`,
    ],
    [
      "Does GMass work with Claude or ChatGPT?",
      "Yes. GMass has an MCP server, with a Claude connector and a ChatGPT plugin, included in its Premium, Professional and Team plans. It runs your GMass campaigns, lists and reports; the leads still come from your own sheet. Meerko's MCP server comes with every plan, including Free, and its tools also find and verify the leads.",
    ],
    [
      "Can I keep sending from Gmail with Meerko?",
      "Yes. Connect your Gmail with an app password and Meerko sends each email from it, so it lands in your Sent folder like any other. You can connect Outlook or any IMAP mailbox too.",
    ],
    [
      "Is there an open-source alternative to GMass?",
      `Meerko is open source under AGPL-3.0. Self-host it for free with your own provider keys, or use Meerko Cloud, which starts free with ${FREE_CREDITS} credits.`,
    ],
  ],
  theyWin: [
    { text: "It lives in the Gmail compose window: write a campaign like any email, attachments and inline images included, and hit the GMass button.", source: gmassSources.faq },
    { text: "Break Gmail's daily limits by spreading a campaign over several days or sending through your own SMTP server.", source: gmassSources.faq },
    { text: "Google Sheets built in: read merge fields from a sheet and auto-send to new rows.", source: gmassSources.pricing },
    { text: "Every plan includes unlimited emails, contacts and campaigns, with A/B testing and triggered emails on Premium and up.", source: gmassSources.pricing },
  ],
};

export default function GmassAlternativePage() {
  return <ComparePage c={gmass} />;
}
