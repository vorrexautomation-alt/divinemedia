import divyaPhoto from "../assets/divya-doultani.jpg";

export const contact = {
  phone: "052 992 4887",
  phoneHref: "tel:+971529924887",
  email: "info@divinemedia.ae",
  emailHref: "mailto:info@divinemedia.ae",
  location: "Dubai, UAE",
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/divinemedia.ae",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61586231520689",
    },
    {
      name: "X",
      href: "https://x.com/divinemediahq",
    },
  ],
};

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    id: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    short:
      "Comprehensive digital strategies to reach your target audience and maximize ROI across all channels.",
    description:
      "We build full-funnel digital programs that connect awareness to conversion. Every channel is planned against clear commercial goals, not vanity metrics.",
    includes: [
      "Full-funnel channel strategy",
      "Paid media planning & management",
      "Performance tracking & reporting",
      "Audience research & segmentation",
      "Conversion rate optimization",
      "Cross-channel attribution",
    ],
    process: [
      "Audit current channels and commercial goals",
      "Map audience journeys and priority opportunities",
      "Launch integrated campaigns with clear KPIs",
      "Optimize weekly against performance data",
    ],
  },
  {
    id: "website-design",
    number: "02",
    title: "Website Design",
    short:
      "Beautiful, responsive websites that convert visitors into customers with modern design and seamless UX.",
    description:
      "Your website should work as hard as your sales team. We design and build fast, elegant sites that communicate trust and guide visitors to action.",
    includes: [
      "UX research & information architecture",
      "Custom visual design systems",
      "Responsive development",
      "CMS setup & training",
      "Speed & accessibility optimization",
      "Ongoing iteration support",
    ],
    process: [
      "Define goals, users, and site structure",
      "Design key pages and interaction patterns",
      "Build, test, and refine across devices",
      "Launch with analytics and handover",
    ],
  },
  {
    id: "social-media-marketing",
    number: "03",
    title: "Social Media Marketing",
    short:
      "Engaging social media campaigns that build community, increase brand awareness, and drive engagement.",
    description:
      "We turn social platforms into growth engines—content systems, community management, and paid amplification working together.",
    includes: [
      "Platform strategy & content calendars",
      "Creative production & copywriting",
      "Community management",
      "Influencer & partnership support",
      "Paid social campaigns",
      "Monthly performance reviews",
    ],
    process: [
      "Audit presence and competitor landscape",
      "Define brand voice and content pillars",
      "Produce and publish consistently",
      "Amplify winners and refine the system",
    ],
  },
  {
    id: "brand-strategy",
    number: "04",
    title: "Brand Strategy",
    short:
      "Strategic brand positioning and identity development to differentiate your business in the market.",
    description:
      "Clarity first. We help brands define who they are, who they serve, and why they win—then express that across every touchpoint.",
    includes: [
      "Positioning & messaging frameworks",
      "Brand narrative & tone of voice",
      "Visual identity direction",
      "Competitive landscape analysis",
      "Go-to-market alignment",
      "Brand guidelines",
    ],
    process: [
      "Discovery workshops with leadership",
      "Market and audience synthesis",
      "Positioning and messaging definition",
      "Identity system and rollout plan",
    ],
  },
  {
    id: "content-marketing",
    number: "05",
    title: "Content Marketing",
    short:
      "Compelling content creation that tells your story, educates your audience, and drives conversions.",
    description:
      "Content that earns attention and moves people closer to a decision. Strategy, production, and distribution under one roof.",
    includes: [
      "Editorial strategy & calendars",
      "Long-form & short-form content",
      "Video concepts & scripts",
      "SEO-informed topic planning",
      "Distribution playbooks",
      "Performance measurement",
    ],
    process: [
      "Map topics to funnel stages",
      "Build production workflows",
      "Create and publish on cadence",
      "Measure engagement and conversion lift",
    ],
  },
  {
    id: "seo-optimization",
    number: "06",
    title: "SEO Optimization",
    short:
      "Advanced SEO techniques to improve your search rankings and increase organic traffic.",
    description:
      "Sustainable organic growth through technical excellence, content relevance, and authority building—measured against real business outcomes.",
    includes: [
      "Technical SEO audits",
      "Keyword & intent research",
      "On-page optimization",
      "Content gap analysis",
      "Local SEO (UAE focus)",
      "Monthly ranking & traffic reporting",
    ],
    process: [
      "Full technical and content audit",
      "Prioritize high-impact opportunities",
      "Implement fixes and content upgrades",
      "Track rankings, traffic, and leads",
    ],
  },
];

export const stats = [
  { value: 25, suffix: "+", label: "Brands" },
  { value: 5, suffix: "+", label: "Years Active" },
  { value: 120, suffix: "+", label: "Campaigns Launched" },
];

export const clients = [
  "Aether Homes",
  "Nova Clinic",
  "Lumen Retail",
  "Sahara Hospitality",
  "Vertex Fintech",
  "Bloom Beauty",
  "Harbor Logistics",
  "Crest Legal",
];

export type CaseStudy = {
  id: string;
  client: string;
  industry: string;
  category: "Social Media" | "Website" | "SEO" | "Brand" | "Content";
  metric: string;
  metricNote?: string;
  headline: string;
  summary: string;
  image: string;
  gallery: string[];
  goal: string;
  strategy: string;
  execution: string;
  result: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "bloom-beauty-social",
    client: "Bloom Beauty",
    industry: "Beauty & Wellness",
    category: "Social Media",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified campaign metric",
    headline: "Social growth system for a UAE beauty brand",
    summary:
      "A structured content and community program designed to build recognition and consistent engagement across Instagram.",
    image:
      "https://images.pexels.com/photos/3736397/pexels-photo-3736397.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "https://images.pexels.com/photos/3736397/pexels-photo-3736397.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/12223473/pexels-photo-12223473.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/5054354/pexels-photo-5054354.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    ],
    goal: "Establish a distinctive social presence and convert attention into inquiries for flagship services.",
    strategy:
      "Defined three content pillars, a weekly production cadence, and paid amplification only on proven organic winners.",
    execution:
      "Produced platform-native creatives, managed community replies daily, and iterated formats based on save and share rates.",
    result:
      "[INSERT REAL RESULT] — replace with verified follower, reach, or lead metrics once available.",
    featured: true,
  },
  {
    id: "aether-homes-web",
    client: "Aether Homes",
    industry: "Real Estate",
    category: "Website",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified conversion metric",
    headline: "Conversion-led website for a property brand",
    summary:
      "A calm, high-trust website experience built to showcase inventory and capture qualified viewing requests.",
    image:
      "https://images.pexels.com/photos/34188580/pexels-photo-34188580.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/34188580/pexels-photo-34188580.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/30530409/pexels-photo-30530409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/15505438/pexels-photo-15505438.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    goal: "Replace an outdated brochure site with a fast, mobile-first experience that generates qualified leads.",
    strategy:
      "Simplified navigation, elevated photography, and clear CTAs on every property journey.",
    execution:
      "Designed and built responsive templates, integrated inquiry forms, and optimized core web vitals before launch.",
    result:
      "[INSERT REAL RESULT] — replace with verified inquiry volume or conversion-rate lift.",
    featured: true,
  },
  {
    id: "nova-clinic-seo",
    client: "Nova Clinic",
    industry: "Healthcare",
    category: "SEO",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified organic traffic metric",
    headline: "Local SEO foundation for a Dubai clinic",
    summary:
      "Technical cleanup and location-focused content to improve discoverability for priority treatment pages.",
    image:
      "https://images.pexels.com/photos/33812025/pexels-photo-33812025.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/33812025/pexels-photo-33812025.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/15595051/pexels-photo-15595051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/14553704/pexels-photo-14553704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    goal: "Increase organic visibility for high-intent local search queries across key services.",
    strategy:
      "Fixed technical blockers, restructured service pages, and built a local content plan around patient intent.",
    execution:
      "Implemented on-page SEO, schema, internal linking, and a monthly content cadence tied to search demand.",
    result:
      "[INSERT REAL RESULT] — replace with verified ranking or organic session gains.",
    featured: true,
  },
  {
    id: "lumen-retail-brand",
    client: "Lumen Retail",
    industry: "Retail",
    category: "Brand",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified brand outcome",
    headline: "Brand positioning for a multi-store retail group",
    summary:
      "A sharper market position and messaging system to unify stores and marketing under one clear identity.",
    image:
      "https://images.pexels.com/photos/15306470/pexels-photo-15306470.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/15306470/pexels-photo-15306470.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/33687795/pexels-photo-33687795.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    goal: "Differentiate the brand in a crowded retail category and align all customer touchpoints.",
    strategy:
      "Workshopped positioning with leadership, distilled a messaging hierarchy, and defined visual direction.",
    execution:
      "Delivered brand guidelines, campaign starter templates, and rollout recommendations for digital and in-store.",
    result:
      "[INSERT REAL RESULT] — replace with verified brand or campaign outcomes.",
    featured: true,
  },
  {
    id: "sahara-hospitality-content",
    client: "Sahara Hospitality",
    industry: "Hospitality",
    category: "Content",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified engagement metric",
    headline: "Content engine for a hospitality group",
    summary:
      "Editorial and visual storytelling designed to elevate guest perception and support direct bookings.",
    image:
      "https://images.pexels.com/photos/24807133/pexels-photo-24807133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/24807133/pexels-photo-24807133.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/712380/pexels-photo-712380.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    goal: "Create a consistent content system that showcases property experience beyond standard listing photography.",
    strategy:
      "Built seasonal content themes mapped to guest decision stages and distribution channels.",
    execution:
      "Produced photo/video concepts, captions, and a publishing calendar for owned and paid channels.",
    result:
      "[INSERT REAL RESULT] — replace with verified engagement or booking-assisted metrics.",
  },
  {
    id: "vertex-fintech-digital",
    client: "Vertex Fintech",
    industry: "Fintech",
    category: "Social Media",
    metric: "[INSERT REAL RESULT]",
    metricNote: "Placeholder — replace with verified lead metric",
    headline: "Demand-generation campaigns for a fintech product",
    summary:
      "LinkedIn and search-led campaigns focused on qualified demo requests rather than broad awareness.",
    image:
      "https://images.pexels.com/photos/31650949/pexels-photo-31650949.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    gallery: [
      "https://images.pexels.com/photos/31650949/pexels-photo-31650949.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/14553704/pexels-photo-14553704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    goal: "Generate high-intent demo requests from decision-makers in the UAE and wider GCC.",
    strategy:
      "Tight audience definitions, offer testing, and landing page messaging aligned to product value.",
    execution:
      "Launched multi-variant creative tests, refined targeting weekly, and synced CRM feedback into optimization.",
    result:
      "[INSERT REAL RESULT] — replace with verified CPL or demo volume.",
  },
];

export const about = {
  mission:
    "Divine Media exists to help ambitious UAE brands grow with clarity—through strategy, creative, and performance working as one system.",
  story: [
    "Founded in Dubai, Divine Media is a digital marketing agency built for brands that want more than disconnected campaigns. We combine brand thinking with channel execution so every dollar spent has a job.",
    "From first-time founders to established operators, our clients come to us for honest counsel, sharp creative, and measurable progress across digital marketing, SEO, social, websites, content, and brand strategy.",
  ],
  ceo: {
    name: "Divya Doultani",
    role: "Founder & CEO",
    bio: "Divya leads Divine Media with a practical, outcomes-first approach. Her focus is simple: understand the business, build the right strategy, and execute with craft—so marketing becomes a growth engine, not a cost centre.",
    image: divyaPhoto,
  },
  officeImage:
    "https://images.pexels.com/photos/36733323/pexels-photo-36733323.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  team: [
    {
      name: "Divya Doultani",
      role: "Founder & CEO",
      image: divyaPhoto,
    },
    {
      name: "[INSERT TEAM MEMBER]",
      role: "Strategy",
      image:
        "https://images.pexels.com/photos/34762357/pexels-photo-34762357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    },
    {
      name: "[INSERT TEAM MEMBER]",
      role: "Creative",
      image:
        "https://images.pexels.com/photos/31497519/pexels-photo-31497519.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    },
  ],
};

export const heroVisual =
  "https://images.pexels.com/photos/19826625/pexels-photo-19826625.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";

export const heroBackdrop =
  "https://images.pexels.com/photos/35062740/pexels-photo-35062740.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1600&w=2400";
