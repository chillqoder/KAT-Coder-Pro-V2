export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const HERO = {
  headline: "We Build Your Product\nWhile You Describe It.",
  subheadline: "Our team combines AI-powered development with human expertise to ship your app, website, or MVP at unprecedented speed.",
  ctaPrimary: "Get a Free Estimate",
  ctaSecondary: "See Our Work",
  socialProof: "Trusted by 50+ founders",
};

export const SERVICES = [
  {
    title: "MVP Development",
    description: "Go from idea to working product in 1–2 weeks. Landing pages, web apps, mobile apps.",
    icon: "Rocket",
  },
  {
    title: "SaaS Products",
    description: "Full-stack SaaS applications with auth, payments, dashboards, and admin panels.",
    icon: "Layers",
  },
  {
    title: "Landing Pages & Marketing Sites",
    description: "High-converting, beautifully designed pages that ship in days.",
    icon: "LayoutTemplate",
  },
  {
    title: "AI Integrations",
    description: "Add AI features to your existing product: chatbots, content generation, data analysis, automation.",
    icon: "Bot",
  },
  {
    title: "Redesign & Modernization",
    description: "Rebuild your outdated app with modern tech stack and better UX.",
    icon: "RefreshCw",
  },
  {
    title: "Ongoing Support & Iteration",
    description: "Monthly retainer for continuous development, bug fixes, and feature additions.",
    icon: "Headphones",
  },
];

export const PROCESS = [
  {
    step: 1,
    title: "Discovery Call",
    description: "Tell us your idea. We'll scope it, define features, and give you a timeline.",
    icon: "MessageCircle",
  },
  {
    step: 2,
    title: "Rapid Prototyping",
    description: "We vibe-code your first working prototype in 48–72 hours.",
    icon: "Zap",
  },
  {
    step: 3,
    title: "Refine & Polish",
    description: "You review, we iterate. Pixel-perfect design and bulletproof code.",
    icon: "Sparkles",
  },
  {
    step: 4,
    title: "Launch & Scale",
    description: "We deploy to production and support you as you grow.",
    icon: "Rocket",
  },
];

export const PORTFOLIO = [
  {
    name: "FlowMetrics",
    category: "SaaS",
    result: "Launched in 5 days · 2,000 users in first month",
    gradient: "from-emerald-500/20 to-cyan-500/20",
  },
  {
    name: "PayLink",
    category: "Fintech",
    result: "Launched in 8 days · $50K processed in week one",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    name: "ContentAI",
    category: "AI Tool",
    result: "Launched in 4 days · 500 waitlist signups",
    gradient: "from-orange-500/20 to-red-500/20",
  },
];

export const STATS = [
  { value: 50, suffix: "+", label: "Projects Shipped" },
  { value: 5, suffix: " days", label: "Average Launch Time" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 10, suffix: "x", label: "Faster Than Traditional Dev" },
];

export const TECH_STACK = {
  frontend: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
  backend: ["Node.js", "Python", "Supabase", "PostgreSQL"],
  ai: ["Claude", "Cursor", "v0", "GPT API"],
  infra: ["Vercel", "AWS", "Cloudflare"],
  payments: ["Stripe", "Clerk", "NextAuth"],
};

export const TESTIMONIALS = [
  {
    quote: "We went from napkin sketch to live product in under a week. The speed is genuinely unbelievable. They shipped what our previous agency quoted at 3 months.",
    author: "Sarah Chen",
    title: "Founder, FlowMetrics",
    initials: "SC",
  },
  {
    quote: "I described my idea in a 30-minute call and they came back with a working prototype two days later. It felt like magic.",
    author: "Marcus Johnson",
    title: "CEO, PayLink",
    initials: "MJ",
  },
  {
    quote: "The AI-assisted workflow means we iterate in hours, not weeks. Every founder who isn't doing this is already behind.",
    author: "Elena Rodriguez",
    title: "Product Lead, ContentAI",
    initials: "ER",
  },
];

export const PRICING = [
  {
    name: "Starter",
    price: 2999,
    description: "Best for: Landing pages, simple sites",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Basic SEO",
      "1 round of revisions",
      "Delivery in 5 days",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: 7999,
    description: "Best for: MVPs, web apps, SaaS",
    features: [
      "Full-stack app",
      "Auth + payments",
      "Admin dashboard",
      "3 rounds of revisions",
      "Delivery in 2 weeks",
      "30 days of support",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Scale",
    price: 0,
    priceLabel: "Custom Pricing",
    description: "Best for: Complex products, ongoing development",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "AI features",
      "Priority support",
      "Dedicated team",
      "Monthly retainer available",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

export const FAQ = [
  {
    question: "What exactly is vibe coding?",
    answer: "Vibe coding is AI-assisted development where you describe your intent in natural language and AI generates the code, guided by our expert developers who refine, review, and ship the final product. You focus on the 'what' — we handle the 'how'.",
  },
  {
    question: "How is this different from hiring a freelancer or traditional agency?",
    answer: "Traditional development moves slow — scoping, wireframes, designs, then coding. With vibe coding, we skip the bureaucracy. You describe it, we prototype it in days. The AI handles boilerplate, our experts handle architecture and polish. Same quality, 10x speed, lower cost.",
  },
  {
    question: "What tech stack do you use?",
    answer: "We specialize in modern, scalable stacks: Next.js, React, TypeScript, Tailwind CSS on the frontend; Node.js, Python, Supabase, PostgreSQL on the backend. We pick the right tool for your project, not the one we're most comfortable with.",
  },
  {
    question: "How fast can you deliver?",
    answer: "Landing pages ship in 3–5 days. MVPs and web apps in 1–2 weeks. Complex products vary, but we always start with a working prototype in 48–72 hours so you can see progress immediately.",
  },
  {
    question: "Do I need to be technical to work with you?",
    answer: "Not at all. Most of our clients are non-technical founders. If you can describe what you want in plain English, we can build it. We handle all the technical decisions and explain tradeoffs in human terms.",
  },
  {
    question: "What if I'm not happy with the result?",
    answer: "We iterate until you are. Each plan includes revision rounds, and we don't consider a project done until you're thrilled. Your success is our success — we want case studies, not disputes.",
  },
  {
    question: "Do you provide source code?",
    answer: "Yes, 100%. You own everything we build — all code, designs, and assets. We'll deploy it for you, but the repository is yours. No lock-in, no BS.",
  },
  {
    question: "Can you add AI features to my existing product?",
    answer: "Absolutely. Chatbots, content generation, data analysis, automation — we integrate AI into existing products all the time. Book a call and we'll scope it out.",
  },
  {
    question: "What does 'ongoing support' include?",
    answer: "Bug fixes, minor feature additions, performance monitoring, and general 'keep the lights on' work. Think of it as having a dev team on retainer without the full-time cost.",
  },
  {
    question: "How do I get started?",
    answer: "Click 'Get a Free Estimate' or 'Book Your Free Call' above. We'll hop on a 30-minute discovery call, understand your idea, and give you a clear timeline and quote. No commitment, no pressure.",
  },
];

export const FOOTER = {
  brand: "VIBE.DEV",
  tagline: "We don't just write code — we vibe it into existence.",
  email: "hello@vibe.dev",
  socials: [
    { name: "Twitter", href: "#", icon: "Twitter" },
    { name: "GitHub", href: "#", icon: "Github" },
    { name: "LinkedIn", href: "#", icon: "Linkedin" },
    { name: "Discord", href: "#", icon: "Discord" },
  ],
  services: [
    { label: "MVP Development", href: "#" },
    { label: "SaaS Products", href: "#" },
    { label: "Landing Pages", href: "#" },
    { label: "AI Integrations", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export const LOGOS = [
  "Next.js", "React", "Tailwind CSS", "TypeScript", "Vercel",
  "Supabase", "Stripe", "OpenAI", "Claude", "Cursor",
  "PostgreSQL", "Node.js", "AWS", "Cloudflare", "Clerk",
];
