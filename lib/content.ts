export const company = {
  name: "Flying Saucer Consulting Inc.",
  email: "info@fsconsulting.in",
  address: "479 Broad Green Street, Pickering, Ontario L1W 3H6, Canada",
  hours: "Monday–Friday, 9:00 AM–5:00 PM ET",
};

export const proofPoints = [
  { value: "US$200M", label: "greenfield project experience" },
  { value: "30", label: "countries in a market transformation" },
  { value: "90%+", label: "project delivery reliability achieved" },
  { value: "78%", label: "faster airport terminal entry" },
];

export const expertise = [
  {
    number: "01",
    title: "Profit multiplication with TOC",
    summary:
      "Identify the system constraint, concentrate leadership attention, and release growth without defaulting to unnecessary capital or risk.",
    capabilities: [
      "Constraint diagnosis and throughput strategy",
      "Sales, marketing, and supply-chain transformation",
      "Business model restructuring and value engineering",
    ],
  },
  {
    number: "02",
    title: "Critical Chain project delivery",
    summary:
      "Replace conflicting priorities and hidden delays with focused execution, buffer management, and dependable project flow.",
    capabilities: [
      "Critical Chain Project Management",
      "Portfolio visibility and buffer management",
      "PMO coaching and on-time-in-full performance",
    ],
  },
  {
    number: "03",
    title: "Leadership and business transformation",
    summary:
      "Align leadership, culture, measures, and operating systems so improvement becomes part of how the organization works.",
    capabilities: [
      "Leadership alignment and conflict resolution",
      "Lead and lag performance measures",
      "Operating model, SOP, and strategic roadmaps",
    ],
  },
  {
    number: "04",
    title: "Service delivery excellence",
    summary:
      "Turn complex customer and operational data into a focused service system that teams can understand and improve.",
    capabilities: [
      "Service parameter design and dashboards",
      "Front-line implementation and accountability",
      "Capacity, flow, and customer experience improvement",
    ],
  },
];

export const approach = [
  {
    title: "Executive conversation",
    text: "Clarify the organization’s vision, aspirations, and most consequential challenges with the CEO and leadership team.",
  },
  {
    title: "Confidentiality",
    text: "Put a non-disclosure agreement in place before any deeper operational or financial discussion.",
  },
  {
    title: "Focused diagnostic",
    text: "Review top-level economics, market context, operating constraints, and the gap between ambition and current performance.",
  },
  {
    title: "Operational reality",
    text: "Visit the operation when relevant and understand the supply chain, distribution, sales, project, and service systems first-hand.",
  },
  {
    title: "Stakeholder insight",
    text: "Listen to selected suppliers, customers, and internal stakeholders to test assumptions and expose systemic conflicts.",
  },
  {
    title: "Blueprint and implementation",
    text: "Present a concise direction, then co-create the measurable implementation blueprint with the leadership team.",
  },
];

export type CaseStudy = {
  slug: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  intervention: string;
  outcome: string;
  metrics: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "airport-service-transformation",
    sector: "Infrastructure · Service delivery",
    title: "A constrained airport became a service leader—without new capital investment.",
    summary:
      "A terminal operating at extreme overload needed faster passenger flow, clearer priorities, and better service using the resources already available.",
    challenge:
      "Terminal entry took 45 minutes, the journey to the boarding gate took 80 minutes, trolley availability sat at 30%, and passenger satisfaction was 2.5 out of 5.",
    intervention:
      "The operating flow was redesigned around the system constraint, with practical service measures and focused use of limited resources.",
    outcome:
      "Entry and gate times fell sharply, trolley availability reached 95%, and passenger satisfaction rose to 4.6 out of 5. The airport later earned major regional recognition for management and service delivery.",
    metrics: [
      { value: "45 → 10 min", label: "terminal entry" },
      { value: "80 → 30 min", label: "time to boarding gate" },
      { value: "30% → 95%", label: "trolley availability" },
      { value: "2.5 → 4.6/5", label: "passenger satisfaction" },
    ],
  },
  {
    slug: "real-estate-project-delivery",
    sector: "Real estate · CCPM",
    title: "Project delivery reliability rose from below 50% to above 90%.",
    summary:
      "A four-year hands-on transformation helped an NYSE-listed real-estate company reach new operating milestones quarter after quarter.",
    challenge:
      "Projects were frequently delayed, budgets overran, resources were fragmented by multitasking, and teams lacked reliable priorities.",
    intervention:
      "CCPM, buffer management, visual performance reporting, PMO training, active task management, and OTIF-linked incentives created a common execution system.",
    outcome:
      "Delivery reliability exceeded 90%, projects began finishing early more consistently, and teams embedded a durable Critical Chain culture.",
    metrics: [
      { value: "<50% → 90%+", label: "delivery reliability" },
      { value: "4 years", label: "hands-on transformation" },
    ],
  },
  {
    slug: "waste-management-growth",
    sector: "Environmental services · TOC",
    title: "Waste operations became a source of growth, profit, and lower carbon impact.",
    summary:
      "A municipal and industrial waste operator needed to reduce disposal cost, improve fleet availability, and diversify beyond collection fees.",
    challenge:
      "High dumping fees, fleet downtime, and reliance on one revenue stream constrained profitability and service reliability.",
    intervention:
      "TOC improved resource allocation, MRO practices reduced downtime, and a new process converted waste into high-calorie fuel for cement manufacturers.",
    outcome:
      "The engagement created a new circular-economy revenue stream while materially improving operating efficiency and profitability.",
    metrics: [
      { value: "US$2M", label: "revenue increase" },
      { value: "≈US$1M", label: "profit increase" },
      { value: "US$200K", label: "additional fuel profit" },
    ],
  },
  {
    slug: "healthcare-service-dashboard",
    sector: "Healthcare · Service excellence",
    title: "Five hospitals gained a shared, data-driven view of service quality.",
    summary:
      "A growing healthcare group needed credible performance measures that hundreds of staff could collect quickly and use for action.",
    challenge:
      "Measures and benchmarks were undefined, reporting was unreliable, and staff could spend no more than 15 minutes per week gathering data.",
    intervention:
      "More than 120 medical and non-medical parameters were defined, translated into clear measurement guidance, and organized in an interactive performance dashboard.",
    outcome:
      "Leaders gained real-time insight, teams built ownership and transparency, service perception improved, and facility utilization increased.",
    metrics: [
      { value: "120+", label: "service parameters" },
      { value: "400+", label: "stakeholders engaged" },
      { value: "15 min", label: "weekly data capture" },
      { value: "5", label: "hospitals in the pilot" },
    ],
  },
  {
    slug: "food-processing-capacity",
    sector: "Food processing · Value engineering",
    title: "Existing capacity met demand without a risky facility expansion.",
    summary:
      "A food processor was preparing a major capital investment when a constraint-led review revealed a safer route to growth.",
    challenge:
      "The proposed expansion carried material interest cost and financial risk before the existing operation’s true capacity had been unlocked.",
    intervention:
      "Value engineering aligned capacity with customer demand, while the TOC Five Focusing Steps identified and removed critical bottlenecks.",
    outcome:
      "The client avoided unnecessary capital exposure, improved productivity, and gained a safer platform for market expansion.",
    metrics: [
      { value: "0", label: "new facilities required" },
      { value: "Lower", label: "financial exposure" },
    ],
  },
  {
    slug: "business-transformation",
    sector: "Multi-national workforce · Transformation",
    title: "A diverse workforce aligned around a resilient operating system.",
    summary:
      "A 50-year-old company building a new business with 60 nationalities needed a high-performance culture and a dependable system for execution.",
    challenge:
      "Internal inefficiency, collaboration barriers, unclear measures, and cultural disconnect reduced productivity and stalled growth.",
    intervention:
      "The program sequenced leadership alignment, practical core values, lead and lag indicators, TOC, CCPM, SOPs, and a three-year strategic roadmap.",
    outcome:
      "The organization gained clearer direction, faster delivery, stronger teamwork, and a scalable foundation for long-term performance.",
    metrics: [
      { value: "60", label: "nationalities aligned" },
      { value: "3 phases", label: "culture, execution, sustainability" },
    ],
  },
  {
    slug: "restaurant-chain-launch",
    sector: "Hospitality · Project delivery",
    title: "A restaurant-chain launch moved from concept to operation at speed.",
    summary:
      "Critical Chain planning, clear priorities, and active execution helped a hospitality venture compress the path from construction to opening.",
    challenge:
      "A new restaurant concept faced a tightly coupled sequence of design, procurement, construction, staffing, and launch activities.",
    intervention:
      "The work was structured around the critical chain, protected by explicit buffers, and managed with fast escalation of constraints.",
    outcome:
      "The flagship location was constructed in 45 days, with savings reported at approximately 20 times the annual consulting fee.",
    metrics: [
      { value: "45 days", label: "construction period" },
      { value: "20×", label: "reported fee-to-savings ratio" },
    ],
  },
  {
    slug: "greenfield-paper-mill",
    sector: "Manufacturing · Greenfield project",
    title: "Critical Chain brought control and visibility to a major greenfield project.",
    summary:
      "A central paper-mill project valued at approximately US$200 million needed stronger planning, cash-flow discipline, and dependable completion control.",
    challenge:
      "A large, complex project was navigating constrained cash flow, interdependent work, and limited visibility into true progress.",
    intervention:
      "CCPM principles, resource focus, better planning visibility, and proactive risk management were applied across the program.",
    outcome:
      "The completion period came under control and the overall project duration was materially reduced.",
    metrics: [
      { value: "≈US$200M", label: "project value" },
      { value: "CCPM", label: "delivery operating system" },
    ],
  },
  {
    slug: "marketing-transformation",
    sector: "Chemicals · Global growth",
    title: "A TOC-led commercial transformation expanded an international market footprint.",
    summary:
      "Sales and marketing operations for a leading chemical company were aligned across a global footprint spanning about 30 countries.",
    challenge:
      "Domestic leadership had to be strengthened while sales and marketing teams adopted one coherent approach across diverse markets.",
    intervention:
      "Teams were trained and coached in TOC-based sales and marketing, with hands-on leadership across global and domestic operations.",
    outcome:
      "The company reinforced its domestic position and reported tripling its international market size.",
    metrics: [
      { value: "≈30", label: "countries involved" },
      { value: "3×", label: "international market size" },
    ],
  },
  {
    slug: "strategic-feasibility",
    sector: "Healthcare and infrastructure · Strategy",
    title: "Rigorous feasibility work helped leaders pursue the right opportunities—and reject the wrong ones.",
    summary:
      "Across healthcare, infrastructure, and pharmaceuticals, decision frameworks connected market realities with each client’s long-term vision.",
    challenge:
      "Senior teams needed to evaluate new markets, business models, supply chains, and investment choices without being pulled by momentum alone.",
    intervention:
      "Business-model analysis, external-environment review, SWOT, operating strategy, human-capital planning, and board-level recommendations clarified strategic fit.",
    outcome:
      "Clients gained defensible strategies, including the confidence not to enter an OSP maintenance market that did not fit the corporate vision.",
    metrics: [
      { value: "Board-ready", label: "decision frameworks" },
      { value: "Multi-sector", label: "strategic experience" },
    ],
  },
];

export const softwareSolutions = [
  {
    title: "Hospital & Clinic Management Excellence",
    description:
      "A configurable operating platform connecting patient flow, scheduling, clinical records, billing, diagnostics, pharmacy, reporting, and management visibility.",
    features: [
      "Patient registration, scheduling, and portal",
      "EHR, billing, pharmacy, laboratory, and imaging workflows",
      "Bed, admission, wait-time, quality, and financial dashboards",
      "Role-based access, audit trails, mobile access, and analytics",
    ],
  },
  {
    title: "Retail Scan",
    description:
      "A retail service-excellence platform designed to make transactions, stock, customer relationships, and multi-store performance visible in one system.",
    features: [
      "Point of sale, payments, receipts, and returns",
      "Real-time inventory, suppliers, and automated reorder signals",
      "CRM, loyalty, promotions, staff, and multi-store controls",
      "Sales, margin, accounting, e-commerce, and performance reporting",
    ],
  },
  {
    title: "Project Management Excellence",
    description:
      "A focused project-control environment that supports clear priorities, resource visibility, constraint management, and dependable delivery.",
    features: [
      "Critical-chain planning and buffer visibility",
      "Portfolio, task, resource, and milestone oversight",
      "Risk signals and executive performance dashboards",
      "Configurable workflows and decision-ready reporting",
    ],
  },
];

export const advisoryExperience = [
  "Critical Chain implementation for a major greenfield paper mill",
  "Spearheading CCPM implementation across complex project portfolios",
  "Global sales and marketing transformation in the chemical sector",
  "Business-model restructuring around the system constraint",
  "Private tertiary hospital feasibility and strategy in Metro Manila",
  "Leadership and operating-model architecture",
  "Citizen-first strategy for a major FMCG organization",
  "OSP maintenance feasibility for an infrastructure enterprise",
  "Service transformation across a five-hospital group",
  "Pharmaceutical market, supply-chain, and organization strategy",
];
