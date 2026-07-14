export const siteConfig = {
  name: "Clarivo AI",
  tagline: "Turn documents into answers, insights, and action.",
  description:
    "Clarivo AI transforms your documents into instant answers, actionable insights, and automated workflows — so your team moves faster with confidence.",
  url: "https://clarivo.ai",
};

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const heroContent = {
  eyebrow: "Document intelligence, reimagined",
  headline: "Turn documents into answers, insights, and action.",
  subcopy:
    "Upload any document. Ask questions in plain language. Get cited answers, deep insights, and next steps — in seconds, not hours.",
  primaryCta: { label: "Start free", href: "#pricing" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
};

export const features = [
  {
    id: "answers",
    title: "Answers",
    description:
      "Ask questions in natural language and get precise, cited responses pulled directly from your documents — no hallucinations, no guesswork.",
    icon: "MessageSquare" as const,
  },
  {
    id: "insights",
    title: "Insights",
    description:
      "Surface patterns, risks, and opportunities across thousands of pages. Clarivo summarizes, compares, and highlights what matters most.",
    icon: "Lightbulb" as const,
  },
  {
    id: "action",
    title: "Action",
    description:
      "Turn findings into workflows. Generate reports, extract data, trigger automations, and share results with your team instantly.",
    icon: "Zap" as const,
  },
] as const;

export const howItWorksSteps = [
  {
    step: 1,
    title: "Upload",
    description:
      "Drop in PDFs, Word docs, spreadsheets, or connect your cloud storage. Clarivo handles the rest.",
    icon: "Upload" as const,
  },
  {
    step: 2,
    title: "Analyze",
    description:
      "Our AI reads, indexes, and understands your content — building a searchable knowledge base in minutes.",
    icon: "Brain" as const,
  },
  {
    step: 3,
    title: "Act",
    description:
      "Query, summarize, compare, and export. Turn document intelligence into decisions and deliverables.",
    icon: "Rocket" as const,
  },
] as const;

export const pricingTiers = [
  {
    id: "starter",
    name: "Starter",
    price: "Free",
    period: "",
    description: "Perfect for individuals exploring document AI.",
    features: [
      "Up to 50 documents",
      "100 queries per month",
      "Basic summaries",
      "Email support",
    ],
    cta: { label: "Get started", href: "#" },
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "€49",
    period: "/mo",
    description: "For teams that need power and scale.",
    features: [
      "Unlimited documents",
      "Unlimited queries",
      "Advanced insights & comparisons",
      "Team collaboration",
      "API access",
      "Priority support",
    ],
    cta: { label: "Start free trial", href: "#" },
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced security needs.",
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Dedicated infrastructure",
      "Custom integrations",
      "SLA & compliance",
      "Dedicated account manager",
    ],
    cta: { label: "Contact sales", href: "#" },
    highlighted: false,
  },
] as const;

export const faqItems = [
  {
    question: "What file types does Clarivo support?",
    answer:
      "Clarivo supports PDF, DOCX, XLSX, CSV, TXT, and Markdown files. You can also connect Google Drive, Dropbox, and SharePoint on Pro and Enterprise plans.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. All documents are encrypted at rest and in transit. We never train on your data. Enterprise plans include SOC 2 compliance, SSO, and dedicated infrastructure options.",
  },
  {
    question: "How accurate are the answers?",
    answer:
      "Every answer includes citations pointing to the exact source in your documents. Clarivo is designed to say \"I don't know\" rather than invent information when evidence is insufficient.",
  },
  {
    question: "Can I use Clarivo with my team?",
    answer:
      "Pro and Enterprise plans include team workspaces, shared document libraries, role-based access, and collaborative query history so everyone stays aligned.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "The Starter plan is free forever with generous limits. Pro includes a 14-day free trial with full access — no credit card required to start.",
  },
] as const;

export const finalCtaContent = {
  headline: "Ready to unlock your documents?",
  subcopy:
    "Join thousands of teams using Clarivo AI to work smarter with their most important information.",
  primaryCta: { label: "Start free", href: "#pricing" },
  secondaryCta: { label: "Talk to sales", href: "#" },
};

export const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Security", href: "#" },
  ],
} as const;
