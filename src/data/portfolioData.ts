import type {
  ProjectCaseStudy,
  ExperienceEntry,
  EducationEntry,
  CapabilityGroup,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Mohamed Adel',
  monogram: 'M.A',
  role: 'Full-Stack .NET Engineer & UI/UX Designer',
  shortRole: '.NET Systems & Interface Architecture',
  location: 'Cairo, Egypt',
  coordinates: '30.0444° N, 31.2357° E',
  timezone: 'Africa/Cairo',
  availability: 'Available for Q1/Q2 Engineering & Product Roles',
  email: '121mohamedadel121@gmail.com',
  github: 'https://github.com/MohammedAdel110',
  githubHandle: 'github.com/MohammedAdel110',
  linkedin: 'https://www.linkedin.com/in/mohamed-adel-17b969253/',
  linkedinHandle: 'linkedin.com/in/mohamed-adel-17b969253',
  positioningHeadline: {
    line1: 'Domain-driven .NET systems,',
    serifAccent: 'engineered',
    line2: 'with interface precision.',
  },
  positioningStatement:
    'Full-Stack Engineer & UI/UX Designer in Cairo. I design strict backend boundaries in .NET 10—Clean Architecture, CQRS pipelines, and real-time SignalR hubs—paired with deliberate, zero-bloat React and Angular interfaces.',
};

export const SELECTED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'rohetta',
    index: '01',
    slug: 'rohetta-pharma-bridge',
    title: 'Rohetta',
    subtitle: 'Pharma-Bridge Prescription Bidding System',
    category: 'Healthcare Marketplace · Real-Time Bidding',
    year: '2026',
    role: 'System Architect, .NET 10 Backend & React UI',
    repoUrl: 'https://github.com/MohammedAdel110/MediLink',
    deploymentNote: 'Clean Architecture · CQRS / MediatR',
    summary:
      'Real-time reverse-auction prescription fulfillment network connecting patients with verified neighborhood pharmacies for multi-item availability and price bidding.',
    problemStatement:
      'Patients searching for fragmented or hard-to-source prescriptions in Cairo routinely call or visit five to eight pharmacies manually. Conventional static catalog e-commerce fails because local pharmacy stock fluctuates by the hour and requires pharmacist-verified substitutions.',
    architecturePattern: 'Clean Architecture + CQRS (MediatR) + Real-Time Event Dispatch',
    architectureOverview:
      'Built on .NET 10 with strict inward dependency rules. Domain entities enforce bid expiration, partial-fulfillment rules, and pharmacist license verification without leaking EF Core persistence concerns. Commands mutate aggregate roots through MediatR validation pipelines while read-optimized Dapper/EF projections serve instant bid comparison matrices to the React/Vite client.',
    architectureNodes: [
      {
        id: 'client',
        layer: 'PRESENTATION · REACT 19 + VITE',
        title: 'Patient & Pharmacy Bid Console',
        detail: 'Optimistic quote comparison matrix, prescription OCR/upload staging, and live countdown bid states.',
      },
      {
        id: 'pipeline',
        layer: 'APPLICATION · MEDIATR + FLUENTVALIDATION',
        title: 'CQRS Command & Query Bus',
        detail: 'Segregated SubmitBidCommand, AcceptOfferCommand, and read-only GetPrescriptionQuotesQuery handlers.',
      },
      {
        id: 'domain',
        layer: 'DOMAIN CORE · .NET 10 ENTITIES',
        title: 'Prescription & Bid Aggregates',
        detail: 'Encapsulated state transitions preventing late bids, double-acceptance, or unverified dosage substitutions.',
      },
      {
        id: 'infra',
        layer: 'INFRASTRUCTURE · EF CORE + SIGNALR',
        title: 'SQL Persistence & Live Bid Broadcast',
        detail: 'Transactional outbox/hub notifications pushing incoming pharmacy offers to patient sessions under 80ms.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Strict CQRS Read/Write Split via MediatR',
        rationale:
          'Write commands enforce domain invariants and FluentValidation behaviors, while read queries project directly into flat DTOs with AsNoTracking—eliminating N+1 serialization bottlenecks during peak bidding windows.',
      },
      {
        title: 'Idempotent Offer Acceptance',
        rationale:
          'Prevented race conditions when patients accept a quote simultaneously as a pharmacy revises pricing by locking the prescription aggregate state inside an explicit transaction boundary.',
      },
      {
        title: 'Clarity-First Triage Interface',
        rationale:
          'Designed high-contrast comparative quote tables prioritizing stock completeness, distance, and verified substitution flags over visual clutter.',
      },
    ],
    uxCraftNote:
      'Replaced multi-screen checkout flows with a single-screen side-by-side quote ledger so stressed patients can evaluate price, distance, and item availability in one glance.',
    metrics: [
      { label: 'Runtime Target', value: '.NET 10' },
      { label: 'Core Pattern', value: 'Clean + CQRS' },
      { label: 'Bid Propagation', value: '< 80ms WS' },
    ],
    stack: {
      backend: ['.NET 10', 'ASP.NET Core Web API', 'Clean Architecture', 'MediatR (CQRS)', 'FluentValidation', 'EF Core'],
      frontend: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
      infrastructure: ['SQL Server', 'SignalR', 'JWT Refresh Rotation'],
    },
    schematicType: 'bidding-cqrs',
  },
  {
    id: 'nawly',
    index: '02',
    slug: 'nawly-delivery-marketplace',
    title: 'Nawly',
    subtitle: 'Multi-Role Geospatial Delivery & Marketplace',
    category: 'Logistics & Hyperlocal Commerce · RBAC',
    year: '2026',
    role: 'Full-Stack .NET Engineer & Angular UI Architect',
    repoUrl: 'https://github.com/MohammedAdel110/Nawly',
    deploymentNote: 'Multi-Tenant RBAC · Mapbox Geospatial',
    summary:
      'Four-actor local commerce and courier dispatch platform orchestrating Customers, Merchants, Couriers, and Operations Admins across live Mapbox routing zones.',
    problemStatement:
      'Local merchants rely on disconnected WhatsApp couriers with zero visibility into zone boundaries, courier handoff states, or role-scoped settlement ledgers—causing misrouted deliveries and unauthorized order mutations.',
    architecturePattern: 'Modular Layered ASP.NET Core + Policy-Based RBAC + Geospatial State Machine',
    architectureOverview:
      'Engineered an ASP.NET Core backend enforcing granular claims- and policy-based Role-Based Access Control (RBAC) across four distinct operational surfaces. Integrated Mapbox GL geospatial indexing in an Angular workspace with route-guarded lazy modules per actor.',
    architectureNodes: [
      {
        id: 'angular',
        layer: 'CLIENT · ANGULAR + RXJS + MAPBOX GL',
        title: 'Role-Scoped Operational Consoles',
        detail: 'Dedicated lazy-loaded workspaces for Storefront, Merchant Prep Queue, Courier Map HUD, and Admin Dispatch.',
      },
      {
        id: 'rbac',
        layer: 'SECURITY · ASP.NET IDENTITY + POLICIES',
        title: 'Policy & Resource-Based RBAC Guard',
        detail: 'Custom AuthorizationHandlers verifying actor ownership per zone, merchant branch, and active courier manifest.',
      },
      {
        id: 'dispatch',
        layer: 'DOMAIN · ORDER LIFECYCLE ENGINE',
        title: 'Deterministic Handoff State Machine',
        detail: 'Strict transitions: Placed → MerchantAccepted → CourierAssigned → PickedUp → GeofenceDelivered.',
      },
      {
        id: 'geo',
        layer: 'GEOSPATIAL · MAPBOX + SQL INDEXING',
        title: 'Zone Polygon & Distance Pricing',
        detail: 'Dynamic delivery fee calculation, pin-drop coordinate validation, and live courier telemetry polylines.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Resource-Scoped Authorization Policies',
        rationale:
          'Moved beyond naive role strings ([Authorize(Roles=...)]) to custom ASP.NET policy handlers validating resource ownership so merchants and couriers only mutate authorized state transitions.',
      },
      {
        title: 'Mapbox Coordinate & Zone Tarif Engine',
        rationale:
          'Computed deterministic route polylines and polygon containment before checkout creation to eliminate post-order courier fee disputes.',
      },
      {
        title: 'RxJS Stream Composition in Angular',
        rationale:
          'Modeled courier telemetry and order status streams via typed RxJS observables with automatic teardown, preventing memory leaks on long-running merchant tablets.',
      },
    ],
    uxCraftNote:
      'Designed distinct density modes per role: thumb-friendly high-contrast status triggers for couriers in transit, and dense tabular queue controls for warehouse dispatchers.',
    metrics: [
      { label: 'Actor Surfaces', value: '4 RBAC Roles' },
      { label: 'Spatial Engine', value: 'Mapbox GL' },
      { label: 'Frontend', value: 'Angular + RxJS' },
    ],
    stack: {
      backend: ['ASP.NET Core', 'C#', 'ASP.NET Identity', 'Policy-Based RBAC', 'EF Core'],
      frontend: ['Angular', 'TypeScript', 'RxJS', 'Mapbox GL JS', 'SCSS Tokens'],
      infrastructure: ['SQL Server', 'RESTful OpenAPI', 'JWT Claims'],
    },
    schematicType: 'dispatch-rbac',
  },
  {
    id: 'meetverse',
    index: '03',
    slug: 'meetverse-ai-meetings',
    title: 'MeetVerse',
    subtitle: 'Real-Time Web Conferencing & Live AI Transcription',
    category: 'Real-Time Collaboration · Speech Intelligence',
    year: '2026',
    role: 'Full-Stack Engineer (Realtime & UI)',
    repoUrl: 'https://github.com/MohammedAdel110/The-MeetVerse',
    deploymentNote: 'SignalR Signaling · Deepgram Streaming',
    summary:
      'Low-latency browser meeting rooms combining WebRTC media signaling, synchronized room state via SignalR hubs, and live speaker-diarized AI transcription powered by Deepgram.',
    problemStatement:
      'Engineering and product standups lose critical decisions inside unindexed video recordings. Post-call transcription tools introduce multi-minute delays instead of surfacing live, searchable dialogue while the conversation is still happening.',
    architecturePattern: 'Event-Driven SignalR Signaling Hub + Streaming Audio Transcription Pipeline',
    architectureOverview:
      'ASP.NET Core hosts strongly-typed SignalR hubs managing WebRTC peer negotiation (SDP/ICE exchange), participant presence, and synchronized collaborative artifacts, while audio frames stream into Deepgram’s real-time speech-to-text socket for live caption broadcast and structured meeting logs.',
    architectureNodes: [
      {
        id: 'media',
        layer: 'BROWSER · WEBRTC + MEDIASTREAM API',
        title: 'Peer Media & Audio Frame Capture',
        detail: 'Adaptive grid viewport, device switching, mute/screen-share state, and chunked PCM/Opus audio capture.',
      },
      {
        id: 'signalr',
        layer: 'REALTIME · STRONGLY-TYPED SIGNALR HUB',
        title: 'Signaling, Presence & Room Sync',
        detail: 'Sub-second ICE/SDP relay, ephemeral hand-raise/chat events, and graceful reconnect state recovery.',
      },
      {
        id: 'deepgram',
        layer: 'AI STREAM · DEEPGRAM NOVA SOCKET',
        title: 'Live Diarized Speech-to-Text',
        detail: 'Interim and finalized Utterance events tagged with speaker identity and millisecond timestamps.',
      },
      {
        id: 'archive',
        layer: 'PERSISTENCE · ASP.NET CORE + SQL',
        title: 'Searchable Session Transcript Store',
        detail: 'Persists finalized transcript blocks, action markers, and room audit timelines immediately upon hangup.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Strongly-Typed SignalR Hub Contracts',
        rationale:
          'Replaced magic-string SignalR event names with compile-time C# Hub<IMeetClient> interfaces, eliminating client-server payload drift across signaling events.',
      },
      {
        title: 'Interim vs. Finalized Transcript Reconciliation',
        rationale:
          'Engineered non-jittering caption rendering that updates interim Deepgram tokens in place before locking finalized speaker-attributed paragraphs to SQL.',
      },
      {
        title: ' distraction-Free Studio Chrome',
        rationale:
          'Crafted a dark monochrome meeting stage where live transcript rails dock cleanly beside shared screens without obscuring code or slides.',
      },
    ],
    uxCraftNote:
      'Live transcript lines are interactive—participants can flag key architectural decisions in real time without leaving the call canvas.',
    metrics: [
      { label: 'Signaling Bus', value: 'SignalR Hubs' },
      { label: 'Speech Engine', value: 'Deepgram Live' },
      { label: 'Caption Latency', value: '~300ms Stream' },
    ],
    stack: {
      backend: ['ASP.NET Core', 'SignalR', 'Deepgram Streaming SDK', 'WebSockets', 'EF Core'],
      frontend: ['TypeScript', 'WebRTC API', 'React', 'Tailwind CSS'],
      infrastructure: ['SQL Server', 'TURN/STUN Signaling', 'Async Streams'],
    },
    schematicType: 'realtime-ai',
  },
  {
    id: 'khalifa-wear-house',
    index: '04',
    slug: 'khalifa-wear-house',
    title: 'Khalifa Wear House',
    subtitle: 'Streetwear E-Commerce & Net-Profit Analytics Engine',
    category: 'Production Commerce · Financial Telemetry',
    year: '2026',
    role: 'Solo Full-Stack .NET Developer & UI/UX Designer',
    repoUrl: 'https://github.com/MohammedAdel110/KhalifaWearStore',
    deploymentNote: 'Production Deployed · MonsterASP.NET',
    summary:
      'End-to-end streetwear storefront paired with a custom executive operations console tracking SKU-level COGS, return erosion, shipping margins, and true net profit.',
    problemStatement:
      'Independent apparel brands running off-the-shelf storefront templates only see gross revenue—blinding founders to size-variant stockouts, COD return losses, ad spend attribution, and real net margin per drop.',
    architecturePattern: 'Onion-Inspired ASP.NET Core Commerce + SQL Analytical Aggregations',
    architectureOverview:
      'Combined an editorial, fast-loading storefront (size/color variant matrix, drop lookbooks, frictionless COD/online checkout) with a back-office financial ledger backed by indexed SQL Server views computing real-time Gross-to-Net profit margins.',
    architectureNodes: [
      {
        id: 'storefront',
        layer: 'STOREFRONT · EDITORIAL COMMERCE UI',
        title: 'Variant Drop Catalog & Fast Cart',
        detail: 'Lookbook-driven product pages, instant size/color SKU availability matrix, and mobile-first Egyptian COD checkout.',
      },
      {
        id: 'inventory',
        layer: 'APPLICATION · SKU & ORDER LEDGER',
        title: 'Variant Stock & Return Reconciliation',
        detail: 'Tracks reserved, shipped, delivered, and returned garment units at the exact Size × Color SKU level.',
      },
      {
        id: 'analytics',
        layer: 'ANALYTICS · SQL SERVER AGGREGATIONS',
        title: 'Net-Profit & Margin Telemetry',
        detail: 'Deducts unit COGS, packaging, courier fees, and discount rules to expose true net margin per collection.',
      },
      {
        id: 'hosting',
        layer: 'PRODUCTION · MONSTERASP.NET + IIS',
        title: 'Tuned Production Deployment',
        detail: 'Configured connection pooling, image asset caching, and automated database migration scripts in production.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'True Net-Profit Computation in SQL',
        rationale:
          'Pushed time-series revenue, COGS, and return-rate aggregations into indexed SQL Server queries rather than in-memory C# loops, keeping dashboard loads crisp as order history scales.',
      },
      {
        title: 'Historical Cost Snapshot per Order Line',
        rationale:
          'Snapshotted unit manufacturing cost and shipping tariff on each OrderItem at purchase time so future supplier price changes never corrupt historical profit reports.',
      },
      {
        title: 'Editorial Retail Typography',
        rationale:
          'Designed the storefront around garment photography, crisp size guides, and zero pop-up dark patterns.',
      },
    ],
    uxCraftNote:
      'Unified inventory velocity and net-profit analytics into one operator dashboard so restock decisions are driven by margin, not vanity revenue.',
    metrics: [
      { label: 'Hosting', value: 'MonsterASP.NET' },
      { label: 'Ledger Granularity', value: 'SKU + COGS' },
      { label: 'Database', value: 'SQL Server' },
    ],
    stack: {
      backend: ['ASP.NET Core', 'C#', 'EF Core', 'LINQ Performance Tuning', 'Identity'],
      frontend: ['Responsive UI/UX', 'TypeScript / JS', 'Charting & Ledger UI', 'CSS Grid'],
      infrastructure: ['SQL Server', 'MonsterASP.NET Production', 'IIS'],
    },
    schematicType: 'commerce-ledger',
  },
  {
    id: 'awlad-rizk-market',
    index: '05',
    slug: 'awlad-rizk-market',
    title: 'Awlad Rizk Market',
    subtitle: 'High-Concurrency Grocery Commerce & Live Order Tracking',
    category: 'High-Frequency Retail · Concurrency Control',
    year: '2026',
    role: 'Full-Stack .NET Engineer',
    repoUrl: 'https://github.com/MohammedAdel110/AwladRizk-Market-FullStack',
    deploymentNote: 'RowVersion Concurrency · Live SignalR',
    summary:
      'Supermarket ordering platform engineered for flash-sale inventory integrity via SQL Server RowVersion optimistic concurrency and live SignalR fulfillment tracking.',
    problemStatement:
      'High-turnover grocery SKUs suffer severe overselling during promotional spikes when dozens of shoppers check out the final units simultaneously—resulting in post-payment cancellations and broken trust.',
    architecturePattern: 'Optimistic Concurrency ([Timestamp] / RowVersion) + SignalR Fulfillment Stream',
    architectureOverview:
      'Implemented binary SQL Server rowversion tokens across inventory aggregates in EF Core to detect conflicting writes without pessimistic table locks, paired with real-time SignalR order-stage channels pushing picker, packer, and courier milestones to customers.',
    architectureNodes: [
      {
        id: 'basket',
        layer: 'CLIENT · HIGH-DENSITY GROCERY UI',
        title: 'Instant Category Browse & Live Tracker',
        detail: 'Rapid multi-item cart mutations, conflict recovery prompts, and live SignalR order status timeline.',
      },
      {
        id: 'concurrency',
        layer: 'CONCURRENCY · EF CORE ROWVERSION',
        title: 'Optimistic Lock Guard (DbUpdateConcurrencyException)',
        detail: 'Compares 8-byte binary RowVersion tokens on UPDATE; catches conflicts cleanly and reconciles remaining stock.',
      },
      {
        id: 'fulfillment',
        layer: 'REALTIME · SIGNALR ORDER GROUPS',
        title: 'Picker-to-Doorstep Live Broadcast',
        detail: 'Order-scoped SignalR groups streaming Basket Picked → Packed → Out for Delivery → Arrived states.',
      },
      {
        id: 'sql',
        layer: 'PERSISTENCE · SQL SERVER TRANSACTIONS',
        title: 'Atomic Checkout & Stock Ledger',
        detail: 'Ensures stock decrement, voucher redemption, and invoice generation commit or roll back atomically.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'RowVersion Optimistic Concurrency Over Pessimistic Locks',
        rationale:
          'Preserved high read/browse throughput across thousands of grocery SKUs while guaranteeing zero silent lost-updates during concurrent checkouts via SQL rowversion verification.',
      },
      {
        title: 'Graceful Conflict Resolution UX',
        rationale:
          'Translated backend DbUpdateConcurrencyException events into deterministic structured API responses that adjust cart quantities cleanly instead of throwing generic 500 errors.',
      },
      {
        title: 'Scoped SignalR Connection Groups',
        rationale:
          'Isolated real-time order updates by authenticated OrderId group subscriptions so clients receive instant state transitions with minimal payload overhead.',
      },
    ],
    uxCraftNote:
      'Designed fast-scan aisle filtering and a live fulfillment tracker modeled after physical dispatch boards—giving customers exact visibility into basket preparation.',
    metrics: [
      { label: 'Concurrency', value: 'SQL RowVersion' },
      { label: 'Live Tracking', value: 'SignalR Groups' },
      { label: 'Zero Oversell', value: 'Atomic ACID' },
    ],
    stack: {
      backend: ['ASP.NET Core', 'EF Core RowVersion', 'SignalR', 'C#', 'REST API'],
      frontend: ['TypeScript', 'Modern Web UI', 'SignalR Client SDK', 'Responsive Grid'],
      infrastructure: ['SQL Server', 'ACID Transactions', 'Optimistic Locking'],
    },
    schematicType: 'concurrency-lock',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: '2024 — PRESENT',
    role: 'Full-Stack .NET Developer & UI/UX Designer',
    organization: 'Independent Practice / Freelance',
    location: 'Cairo, Egypt',
    type: 'Systems & Product Delivery',
    highlights: [
      'Architected and shipped full-lifecycle web platforms across healthcare bidding (Rohetta), hyperlocal logistics (Nawly), and production retail commerce (Khalifa Wear House).',
      'Owned product delivery end-to-end: Figma design systems and interactive prototypes through Clean Architecture .NET backends, SQL Server schema tuning, and production hosting.',
    ],
  },
  {
    period: 'INTERNSHIP',
    role: 'Software Engineering Intern',
    organization: 'Contact Financial Holding',
    location: 'Cairo, Egypt',
    type: 'Enterprise FinTech Systems',
    highlights: [
      'Contributed within one of Egypt’s leading non-banking financial services groups, working alongside senior engineers on enterprise .NET application layers and relational data workflows.',
      'Practiced structured code review, maintainable service boundaries, API contract discipline, and production debugging in regulated financial domain contexts.',
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: 'B.SC. DEGREE',
    credential: 'B.Sc. in Computer Science',
    institution: 'Benha University — Faculty of Computers & Artificial Intelligence',
    distinction: 'GPA: 3.65 / 4.00 (Excellent with Honors track)',
    focus: 'Algorithms, Data Structures, Relational Database Internals, Object-Oriented Design & Software Engineering.',
  },
  {
    period: 'FELLOWSHIP',
    credential: 'Full-Stack .NET Web Development Track',
    institution: 'Digital Egypt Pioneers Initiative (DEPI)',
    distinction: 'MCIT Intensive Engineering Program',
    focus: 'Enterprise ASP.NET Core APIs, Clean Architecture, Entity Framework Core, SQL Server, and modern SPA integration.',
  },
  {
    period: 'INTENSIVE TRAINING',
    credential: '.NET Web Development Training',
    institution: 'Information Technology Institute (ITI)',
    distinction: 'Industry-Aligned Engineering Track',
    focus: 'C#, LINQ, MVC & RESTful Web APIs, relational database modeling, and responsive frontend engineering.',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    code: 'SYS // 01',
    domain: 'Backend & Architecture',
    statement:
      'Designing domain-centric .NET services where business invariants remain isolated from frameworks, transport layers, and ORM leaks.',
    items: [
      { name: '.NET 10 & C#', context: 'Async pipelines, strongly-typed contracts, modern language primitives' },
      { name: 'Clean & Onion Architecture', context: 'Strict inward dependency flow, decoupled Domain & Application cores' },
      { name: 'CQRS & MediatR', context: 'Segregated read/write models, FluentValidation pipeline behaviors' },
      { name: 'SignalR & Real-Time', context: 'Strongly-typed WebSockets hubs, presence groups, live streaming state' },
      { name: 'Security & Concurrency', context: 'Policy-based RBAC, JWT rotation, EF Core RowVersion optimistic locking' },
    ],
  },
  {
    code: 'UIX // 02',
    domain: 'Frontend & Design Craft',
    statement:
      'Translating complex multi-role workflows into calm, typographically disciplined interfaces with intentional motion and state clarity.',
    items: [
      { name: 'React & Vite', context: 'Component architecture, optimistic UI mutations, custom hooks' },
      { name: 'Angular & RxJS', context: 'Enterprise modular workspaces, reactive streams, route guards' },
      { name: 'TypeScript', context: 'End-to-end strict type safety mirrored against C# API DTOs' },
      { name: 'UI/UX & Design Systems', context: 'Figma prototyping, Swiss grid hierarchy, design tokens, accessibility' },
      { name: 'Interactive Spatial & Motion', context: 'GSAP, Framer Motion, Lenis inertia, Mapbox GL interfaces' },
    ],
  },
  {
    code: 'DAT // 03',
    domain: 'Data, Integrations & Ops',
    statement:
      'Structuring relational schemas for transactional integrity, analytical query speed, and reliable production deployment.',
    items: [
      { name: 'SQL Server & T-SQL', context: 'Indexing strategy, execution plan tuning, financial ledger aggregations' },
      { name: 'Entity Framework Core', context: 'Code-First migrations, Fluent API configurations, AsNoTracking projections' },
      { name: 'External Intelligence & Geo', context: 'Deepgram streaming STT, WebRTC signaling, Mapbox geospatial APIs' },
      { name: 'Deployment & Tooling', context: 'Git workflows, REST/OpenAPI specs, MonsterASP.NET / IIS production hosting' },
    ],
  },
];
