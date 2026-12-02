// All site copy for Groundcurrent lives here so pages stay layout-only.

export const brand = {
  name: "Groundcurrent",
  descriptor: "Environmental innovation for coastal and marine systems",
  tagline: ["Change Begins", "Upstream."],
  subhead: "Innovating where land, water, and ocean meet.",
};

type NavItem = { to: string; label: string; children?: { to: string; label: string }[] };

/** Main navigation. Items with children show a dropdown on desktop. */
export const navItems: NavItem[] = [
  { to: "/", label: "Home" },
  {
    to: "/reefledger", label: "ReefLedger",
    children: [
      { to: "/reefledger", label: "Overview" },
      { to: "/reefledger#operations", label: "ReefLedger Operations" },
      { to: "/reefledger#destination", label: "ReefLedger Destination" },
      { to: "/reefledger#pilot", label: "Pilot geography" },
    ],
  },
  {
    to: "/what-we-do", label: "What We Do",
    children: [
      { to: "/what-we-do#environmental-intelligence", label: "Environmental Intelligence" },
      { to: "/what-we-do#water-coastal-systems", label: "Water & Coastal Systems" },
      { to: "/what-we-do#technology-for-accountability", label: "Technology for Accountability" },
      { to: "/what-we-do#partnerships-community-value", label: "Partnerships & Community Value" },
    ],
  },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/careers", label: "Careers" },
  {
    to: "/about", label: "About",
    children: [
      { to: "/about", label: "About Groundcurrent" },
      { to: "/about#vision", label: "Vision" },
      { to: "/insights", label: "Insights" },
    ],
  },
];

export const footer = {
  blurb: "Change Begins Upstream. Groundcurrent is an early-stage Canadian company. ReefLedger is in development.",
  status: "Early-stage company · ReefLedger in development",
  columns: [
    { title: "Company", links: [{ to: "/about", label: "About" }, { to: "/careers", label: "Careers" }, { to: "/insights", label: "Insights" }, { to: "/contact", label: "Contact" }] },
    { title: "Work", links: [{ to: "/reefledger", label: "ReefLedger" }, { to: "/what-we-do", label: "What We Do" }, { to: "/partnerships", label: "Partnerships" }] },
  ],
};

/** Slug used for anchors, e.g. "Water & Coastal Systems" -> "water-coastal-systems". */
export const slug = (s: string) => s.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const hero = {
  eyebrow: "Land • Water • Ocean",
  subhead: "Innovating where land, water, and ocean meet.",
  description:
    "Groundcurrent develops science-based, technology-enabled environmental solutions that help protect coastal waters, support marine ecosystems, and strengthen the communities and economies that depend on them.",
  primaryCta: "Explore ReefLedger",
  secondaryCta: "Partner With Us",
};

export const aboutSection = {
  eyebrow: "About Groundcurrent",
  headline: "Rethinking How We Protect Coastal and Marine Systems",
  body: [
    "Healthy seas depend on what happens upstream. Wastewater, land use, tourism infrastructure, and weak accountability systems can quietly undermine coastal ecosystems.",
    "Groundcurrent exists to help connect environmental science, practical operations, and collaborative action into scalable, real-world solutions.",
  ],
  callout: "What reaches the reef is decided long before it reaches the sea.",
};

export const narrative = {
  eyebrow: "Who we are",
  headline: "A Canadian environmental innovation company working upstream.",
  body: [
    "Groundcurrent is an environmental innovation company focused on solving upstream drivers of downstream marine and coastal degradation.",
    "We combine environmental policy, water systems thinking, digital accountability tools, and place-based partnerships to build solutions that are commercially viable, operationally useful, and environmentally meaningful.",
  ],
  beliefHeadline: "Healthy seas depend on what happens upstream.",
  beliefBody:
    "Coastal water quality is shaped on land: by how wastewater is treated, how discharges are tracked, and whether anyone is accountable for following through.",
  pillars: [
    { title: "Land", text: "Where wastewater, land use and infrastructure decisions begin." },
    { title: "Water", text: "Where treatment, sanitation and discharge determine what flows on." },
    { title: "Ocean", text: "Where reefs, beaches and coastal economies live with the outcome." },
  ],
};

export const whatWeDo = {
  headline: "Four disciplines, one upstream focus.",
  intro:
    "Groundcurrent works where environmental science, water systems and digital tools meet the people who have to act on them.",
  disciplines: ["Environmental intelligence", "Water & coastal systems", "Accountability technology", "Partnerships"],
  services: [
    { title: "Environmental Intelligence", text: "Turning environmental data into practical decision-making tools." },
    { title: "Water & Coastal Systems", text: "Focusing on wastewater, sanitation, and coastal ecosystem linkages." },
    { title: "Technology for Accountability", text: "Building digital systems that support environmental visibility and operational follow-through." },
    { title: "Partnerships & Community Value", text: "Advancing solutions that can create local economic, environmental, and governance benefits." },
  ],
  disclaimer:
    "Groundcurrent is an early-stage company. ReefLedger is in development and has not yet been deployed; pilot scope and partners are still being defined.",
};

export const reefledger = {
  eyebrow: "Our first initiative",
  name: "ReefLedger",
  subhead: "An operational and destination-level approach to coastal wastewater accountability.",
  intro:
    "ReefLedger is our first initiative. It is being developed as a practical operating and destination-level accountability system for coastal tourism destinations.",
  status: "In development",
  components: [
    {
      title: "ReefLedger Operations",
      short: "For the people running the systems.",
      text: "A system designed to help tourism businesses, wastewater operators, and local stakeholders organize and track treatment performance, environmental observations, discharge-related issues, and response actions.",
      points: ["Treatment performance", "Environmental observations", "Discharge-related issues", "Response actions"],
    },
    {
      title: "ReefLedger Destination",
      short: "For the place as a whole.",
      text: "A destination-level monitoring and accountability layer that connects water-quality information, wastewater and sanitation realities, coastal ecosystem concerns, and local stakeholder decision-making.",
      points: ["Water-quality information", "Wastewater and sanitation realities", "Coastal ecosystem concerns", "Local stakeholder decision-making"],
    },
  ],
  cta: "Learn More About ReefLedger",
  geography: {
    eyebrow: "Pilot geography",
    headline: "Exploring Sanur, Bali as a likely first pilot.",
    body:
      "We are currently exploring Sanur, Bali, Indonesia as the likely initial pilot geography, while still refining the pilot scope and local operating fit.",
    note: "No pilot is under way yet. Scope, partners and timing will be shared here as they are confirmed.",
  },
  why: {
    headline: "Why a ledger?",
    body: [
      "Coastal destinations rarely lack concern for their reefs. What they often lack is a shared, trusted record of what is happening between the toilet and the tide line: which systems are performing, where problems are reported, and whether anyone followed up.",
      "ReefLedger is being designed to make that record practical for operators and useful for the destination as a whole.",
    ],
  },
  steps: [
    { title: "Listen", text: "Understand local operators, communities and authorities before proposing tools." },
    { title: "Map", text: "Trace how wastewater moves from properties and plants to the coast." },
    { title: "Design", text: "Shape Operations and Destination around real workflows, not assumptions." },
    { title: "Pilot", text: "Test with willing partners under clear baselines and safeguards." },
    { title: "Learn", text: "Let evidence decide what is adapted, expanded or set aside." },
  ],
};

export const vision = {
  eyebrow: "Vision",
  headline: "Building practical solutions for healthier coasts and stronger coastal economies.",
  body:
    "Our long-term vision is to help coastal destinations better align environmental stewardship, tourism growth, and local resilience by improving how pollution risks are identified, monitored, and managed.",
};

export const careers = {
  eyebrow: "Careers",
  headline: "Build With Us",
  body:
    "Groundcurrent is building a multidisciplinary team across environmental science, engineering, research, technology, and partnerships. We’re especially interested in mission-driven people who want to work on practical coastal and marine solutions.",
  areas: [
    { t: "Environmental science", d: "Coastal water quality, marine ecology, monitoring." },
    { t: "Engineering", d: "Wastewater, sanitation and water systems." },
    { t: "Research", d: "Policy, governance and field research." },
    { t: "Technology", d: "Software, data and product design." },
    { t: "Partnerships", d: "Tourism, community and institutional relationships." },
  ],
  noRoles: "There are no open roles posted right now. We still want to hear from people who would like to help build Groundcurrent.",
  cta: "Express Interest",
};

/*
 * Open roles. Add an entry to publish a role; the careers page and home section list them
 * automatically and stay in "express interest" mode while this is empty.
 */
export type Job = {
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  responsibilities?: string[];
  requirements?: string[];
  applyNote?: string;
};
export const jobs: Job[] = [];

export const partnerships = {
  eyebrow: "Collaborate with us",
  headline: "Partnerships for Real-World Coastal Impact",
  body: [
    "We’re interested in connecting with researchers, local organizations, wastewater specialists, conservation groups, tourism stakeholders, community leaders, and mission-aligned partners who can help shape and strengthen ReefLedger.",
  ],
  types: ["Partnerships", "Mentorship", "Research collaboration", "Pilot collaboration", "Local stakeholder engagement"],
  who: [
    "Researchers and academic institutions",
    "Local organizations and community leaders",
    "Wastewater and sanitation specialists",
    "Conservation groups",
    "Tourism businesses and associations",
    "Mission-aligned partners and mentors",
  ],
  cta: "Start a Partnership Conversation",
};

export const finalCta = {
  headline: "Change begins upstream. So does every conversation.",
  body: "Whether you work in wastewater, research, tourism, conservation or technology, or simply want to know more about ReefLedger, we would like to hear from you.",
  primary: "Get in Touch",
  secondary: "Partner With Us",
};

export const about = {
  title: "About Groundcurrent",
  lead: "Groundcurrent is a Canadian environmental innovation startup building practical, science-based, technology-enabled solutions for coastal and marine environmental challenges.",
  pmv: [
    { title: "Focus", text: "Upstream drivers of downstream marine and coastal degradation." },
    { title: "Method", text: "Environmental policy, water systems thinking, digital accountability tools and place-based partnerships." },
    { title: "Standard", text: "Solutions that are commercially viable, operationally useful, and environmentally meaningful." },
  ],
  name: {
    headline: "Why “Groundcurrent”.",
    ground: "What happens on the ground, in properties, plants and pipes, decides what the sea receives.",
    current: "Currents carry those decisions to the coast. They also carry change, when it begins in the right place.",
  },
  stage: {
    headline: "Where we are today",
    items: [
      "Developing ReefLedger, our first initiative",
      "Exploring Sanur, Bali as a likely initial pilot geography",
      "Building a multidisciplinary team",
      "Seeking research, local and pilot partners",
    ],
  },
};

export const contactPage = {
  title: "Get in Touch",
  intro: [
    "Questions, partnerships, roles, ReefLedger or research collaboration: tell us what you have in mind and it will reach the right person.",
  ],
  whoLead: "We’d like to hear about",
  who: [
    "General questions about Groundcurrent",
    "Partnerships, mentorship and pilot collaboration",
    "Jobs and joining the team",
    "ReefLedger",
    "Research collaboration",
    "Local stakeholder engagement",
  ],
  formHeading: "Send us a message",
  submit: "Send Message",
  disclaimer:
    "Submitting information does not create a professional, advisory or contractual relationship. Please do not submit confidential or personally sensitive information through this form.",
};

export const topics = ["General question", "Partnership", "Jobs", "ReefLedger", "Research collaboration"] as const;

export const boilerplate = {
  oneSentence:
    "Groundcurrent is a Canadian environmental innovation startup building practical, science-based, technology-enabled solutions for coastal and marine environmental challenges.",
  fiftyWord:
    "Groundcurrent is a Canadian environmental innovation startup working on the upstream drivers of coastal and marine degradation. Its first initiative, ReefLedger, is in development: an operational and destination-level approach to coastal wastewater accountability.",
};

export const insightsPage = {
  title: "Insights",
  lead: "Notes on coastal water quality, wastewater accountability, tourism destinations and the tools that connect them.",
  topics: ["Coastal water quality", "Wastewater and sanitation", "Reef ecosystems", "Tourism destinations", "Environmental accountability"],
  empty: "Research notes and articles will be published here as Groundcurrent develops.",
};

export const seo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Groundcurrent | Change Begins Upstream.",
    description: "Groundcurrent is a Canadian environmental innovation startup building science-based, technology-enabled solutions for coastal and marine environmental challenges.",
  },
  "/about": {
    title: "About Groundcurrent",
    description: "A Canadian environmental innovation startup focused on the upstream drivers of downstream marine and coastal degradation.",
  },
  "/reefledger": {
    title: "ReefLedger | Groundcurrent",
    description: "ReefLedger, in development: an operational and destination-level approach to coastal wastewater accountability.",
  },
  "/what-we-do": {
    title: "What We Do | Groundcurrent",
    description: "Environmental intelligence, water and coastal systems, technology for accountability, and partnerships with community value.",
  },
  "/partnerships": {
    title: "Partnerships | Groundcurrent",
    description: "Partner with Groundcurrent on research, pilots, mentorship and local stakeholder engagement for ReefLedger.",
  },
  "/careers": {
    title: "Build With Us | Careers at Groundcurrent",
    description: "Join a multidisciplinary team working on practical coastal and marine solutions.",
  },
  "/contact": {
    title: "Contact | Groundcurrent",
    description: "Get in touch with Groundcurrent about partnerships, jobs, ReefLedger or research collaboration.",
  },
  "/insights": {
    title: "Insights | Groundcurrent",
    description: "Notes from Groundcurrent on coastal water quality and wastewater accountability.",
  },
};

/*
 * Verified evidence. Leave these empty until there is something real to show:
 * sections that use them stay hidden while they are empty, so adding an entry
 * is all it takes to publish it. Never add placeholder or unverified entries.
 */
export type Project = { title: string; location: string; summary: string; status: string; href?: string };
export type Partner = { name: string; logo?: string; href?: string };
export type Metric = { value: string; label: string; source: string };
export type Insight = { title: string; date: string; summary: string; href: string };

export const projects: Project[] = [];
export const partners: Partner[] = [];
export const metrics: Metric[] = [];
export const insights: Insight[] = [];

/** People shown on the About page. Hidden while empty. */
export type TeamMember = { name: string; role: string; bio: string; photo?: string; linkedin?: string };
export const team: TeamMember[] = [];
