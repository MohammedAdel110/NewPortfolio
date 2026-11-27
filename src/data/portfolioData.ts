import type {
  ProjectCaseStudy,
  ExperienceEntry,
  EducationEntry,
  CapabilityGroup,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Mohamed Adel',
  fullName: 'Mohamed Adel Qassem Abd Elaziz',
  monogram: 'M.A',
  role: 'Backend & Full-Stack .NET Developer',
  shortRole: 'Backend & Full-Stack .NET Engineer',
  location: 'Cairo, Egypt',
  coordinates: '30.0444° N, 31.2357° E',
  timezone: 'Africa/Cairo',
  availability: 'Available for Backend & Full-Stack .NET Roles',
  phone: '+20 100 548 3665',
  phoneHref: 'tel:+201005483665',
  email: '121mohamedadel121@gmail.com',
  cvUrl: '/Mohamed_Adel_CV.pdf',
  github: 'https://github.com/MohammedAdel110',
  githubHandle: 'github.com/MohammedAdel110',
  linkedin: 'https://www.linkedin.com/in/mohamed-adel-17b969253/',
  linkedinHandle: 'linkedin.com/in/mohamed-adel-17b969253',
  languages: 'Arabic (Native) · English (B2 Working Proficiency)',
};

export const SELECTED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'rohetta',
    index: '01',
    slug: 'rohetta-pharma-bridge',
    title: 'Rohetta',
    subtitle: 'Healthcare Pharmacy Marketplace (Graduation Project)',
    category: 'Healthcare Marketplace · Graduation Project',
    year: '2026',
    role: 'Backend & Full-Stack .NET Developer (.NET 10 + React)',
    repoUrl: 'https://github.com/MohammedAdel110/MediLink',
    deploymentNote: 'Clean (Onion) Architecture · CQRS (MediatR)',
    summary:
      'Full-stack healthcare marketplace connecting patients with neighborhood pharmacies via real-time prescription bidding, Google OAuth, role-based access control, and end-to-end order tracking.',
    problemStatement:
      'Patients searching for multi-item or hard-to-source prescriptions routinely call or visit multiple pharmacies manually. Static e-commerce catalogs fail because local pharmacy stock shifts hourly and requires pharmacist-verified fulfillment.',
    architecturePattern: 'Clean (Onion) Architecture + CQRS (MediatR) + Real-Time Bidding',
    architectureOverview:
      'Engineered a scalable .NET 10 backend with Entity Framework Core and SQL Server structured on Clean (Onion) Architecture and CQRS (MediatR). Paired with a responsive React.js (Vite) frontend integrating real-time prescription bidding, Google OAuth 2.0, RBAC, and live order tracking.',
    architectureNodes: [
      {
        id: 'client',
        layer: 'PRESENTATION · REACT.JS (VITE) + GOOGLE OAUTH',
        title: 'Patient & Pharmacy Bidding Console',
        detail: 'Responsive React (Vite) SPA with Google OAuth sign-in, side-by-side pharmacy quote comparison, and end-to-end order tracking.',
      },
      {
        id: 'pipeline',
        layer: 'APPLICATION · CQRS + MEDIATR PIPELINES',
        title: 'Segregated Command & Query Handlers',
        detail: 'Decoupled write commands (bid submission, offer acceptance) from read-optimized prescription quote queries for high maintainability.',
      },
      {
        id: 'domain',
        layer: 'DOMAIN CORE · CLEAN (ONION) ARCHITECTURE',
        title: 'Prescription, Bid & Role Invariants',
        detail: 'Strict inward dependency rules enforcing role-based access control (Patient, Pharmacist, Admin) and bid lifecycle rules.',
      },
      {
        id: 'infra',
        layer: 'INFRASTRUCTURE · .NET 10 + EF CORE + SQL SERVER',
        title: 'Relational Persistence & Real-Time Updates',
        detail: 'SQL Server schema managed via EF Core migrations with instant SignalR bid and order status notifications.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Clean (Onion) Architecture + CQRS (MediatR)',
        rationale:
          'Isolated domain entities and business rules from EF Core and HTTP concerns, using MediatR handlers so read and write workflows scale independently.',
      },
      {
        title: 'Google OAuth & Role-Based Access Control',
        rationale:
          'Combined frictionless Google OAuth onboarding for patients with strict RBAC authorization guards for verified pharmacy accounts.',
      },
      {
        title: 'End-to-End Prescription Order Tracking',
        rationale:
          'Modeled the full fulfillment lifecycle from prescription upload and pharmacy bidding through dispatch and doorstep delivery.',
      },
    ],
    uxCraftNote:
      'Designed a clear, comparative pharmacy quote view so patients can evaluate price, stock completeness, and delivery ETA in a single screen.',
    metrics: [
      { label: 'Backend Runtime', value: '.NET 10' },
      { label: 'Architecture', value: 'Onion + CQRS' },
      { label: 'Auth & Security', value: 'OAuth + RBAC' },
    ],
    stack: {
      backend: ['.NET 10', 'C#', 'ASP.NET Core', 'Clean (Onion) Architecture', 'CQRS (MediatR)', 'EF Core'],
      frontend: ['React.js', 'Vite', 'TypeScript', 'Tailwind CSS'],
      infrastructure: ['SQL Server', 'Google OAuth', 'RBAC', 'SignalR'],
    },
    schematicType: 'bidding-cqrs',
  },
  {
    id: 'nawly',
    index: '02',
    slug: 'nawly-delivery-marketplace',
    title: 'Nawly',
    subtitle: 'Multi-Vendor Delivery & Geospatial Marketplace',
    category: 'Hyperlocal Logistics · Clean Architecture',
    year: '2026',
    role: 'Full-Stack .NET & Angular Developer',
    repoUrl: 'https://github.com/MohammedAdel110/Nawly',
    deploymentNote: '.NET 10 Clean Arch · Docker · PostgreSQL',
    summary:
      'Multi-role local food and grocery delivery platform connecting Customers, Store Owners, Couriers, and Admins with policy-based RBAC, Angular workspaces, Docker, and Mapbox routing.',
    problemStatement:
      'Local merchants and couriers operating over informal messaging channels lack structured zone pricing, role-isolated dashboards, or live delivery handoff visibility.',
    architecturePattern: '.NET 10 Clean Architecture + Policy RBAC + Geospatial Routing',
    architectureOverview:
      'Built on .NET 10 Clean Architecture with relational persistence, containerized via Docker, and paired with a modular Angular frontend featuring role-scoped guards and live Mapbox GL routing zones.',
    architectureNodes: [
      {
        id: 'angular',
        layer: 'FRONTEND · ANGULAR + TYPESCRIPT + MAPBOX',
        title: 'Four Role-Scoped Consoles',
        detail: 'Dedicated interfaces for Customer ordering, Store Owner prep queues, Courier live map HUD, and Admin zone oversight.',
      },
      {
        id: 'rbac',
        layer: 'SECURITY · ASP.NET CORE RBAC POLICIES',
        title: 'Multi-Actor Authorization Guards',
        detail: 'Enforces strict permission boundaries across Customers, Merchants, Couriers, and Operations Admins.',
      },
      {
        id: 'dispatch',
        layer: 'DOMAIN · .NET 10 CLEAN ARCHITECTURE',
        title: 'Deterministic Order Handoff Engine',
        detail: 'Tracks state transitions from Placed → StoreAccepted → CourierAssigned → PickedUp → Delivered.',
      },
      {
        id: 'infra',
        layer: 'DATA & OPS · POSTGRESQL / SQL + DOCKER',
        title: 'Containerized Persistence & Geospatial Zones',
        detail: 'Dockerized service environment with relational indexing and Mapbox zone distance tariff computation.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Multi-Role RBAC Isolation',
        rationale:
          'Scoped API endpoints and Angular route guards per actor role so merchants and couriers can only mutate authorized order states.',
      },
      {
        title: 'Containerized Deployment with Docker',
        rationale:
          'Standardized backend and database environments using Docker for reproducible local development and deployment.',
      },
      {
        title: 'Geospatial Zone Pricing',
        rationale:
          'Calculated delivery fees and route polylines up front via Mapbox coordinates to prevent checkout tariff disputes.',
      },
    ],
    uxCraftNote:
      'Tailored UI density per role: quick-tap status actions for couriers on the move and structured catalog/queue tables for store owners.',
    metrics: [
      { label: 'Actors', value: '4 RBAC Roles' },
      { label: 'Backend', value: '.NET 10 Clean' },
      { label: 'DevOps', value: 'Docker + Geo' },
    ],
    stack: {
      backend: ['.NET 10', 'C#', 'ASP.NET Core', 'Clean Architecture', 'RBAC', 'EF Core'],
      frontend: ['Angular', 'TypeScript', 'RxJS', 'Mapbox GL'],
      infrastructure: ['PostgreSQL / SQL', 'Docker', 'RESTful APIs', 'JWT'],
    },
    schematicType: 'dispatch-rbac',
  },
  {
    id: 'awlad-rizk-market',
    index: '03',
    slug: 'awlad-rizk-market',
    title: 'AwladRizk Market',
    subtitle: 'Full-Stack E-Commerce Platform (CQRS & Onion Architecture)',
    category: 'Full-Stack E-Commerce · Concurrency & SignalR',
    year: '2026',
    role: 'Backend & Full-Stack .NET Developer',
    repoUrl: 'https://github.com/MohammedAdel110/AwladRizk-Market-FullStack',
    deploymentNote: 'Onion Architecture · CQRS · RowVersion',
    summary:
      'Full-stack supermarket e-commerce platform architected with C# and .NET Core using Onion Architecture, CQRS, RowVersion optimistic concurrency, and live SignalR order tracking.',
    problemStatement:
      'High-frequency retail catalogs suffer from tight coupling and oversold stock during concurrent checkouts when multiple shoppers purchase the last available units simultaneously.',
    architecturePattern: 'Onion Architecture + CQRS + RowVersion Concurrency + SignalR',
    architectureOverview:
      'Engineered on .NET Core with Onion Architecture and CQRS for strict separation of concerns, scalability, and query performance—paired with SQL Server RowVersion optimistic locking and a responsive HTML5/CSS3/JS + SignalR storefront.',
    architectureNodes: [
      {
        id: 'store',
        layer: 'STOREFRONT · HTML5 / CSS3 / JS + SIGNALR',
        title: 'Dynamic Catalog & Live Order Tracker',
        detail: 'Fast category filtering, reactive cart management, and real-time SignalR fulfillment progress updates.',
      },
      {
        id: 'cqrs',
        layer: 'APPLICATION · CQRS & ONION LAYERS',
        title: 'Separated Read & Write Workflows',
        detail: 'Clean separation between catalog browse queries and transactional checkout/inventory commands.',
      },
      {
        id: 'concurrency',
        layer: 'CONCURRENCY · EF CORE ROWVERSION',
        title: 'Optimistic Stock Guard',
        detail: 'Uses binary RowVersion tokens to detect concurrent stock updates and prevent silent overselling without table locks.',
      },
      {
        id: 'sql',
        layer: 'PERSISTENCE · SQL SERVER + T-SQL',
        title: 'ACID Transactional Order Ledger',
        detail: 'Atomic order creation, stock decrement, and real-time SignalR status broadcast.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'CQRS + Onion Architecture in E-Commerce',
        rationale:
          'Decoupled high-volume product browsing reads from transactional order placement writes to keep catalog responses fast and maintainable.',
      },
      {
        title: 'RowVersion Optimistic Concurrency',
        rationale:
          'Protected flash-sale inventory integrity via EF Core RowVersion conflict detection rather than throughput-killing pessimistic locks.',
      },
    ],
    uxCraftNote:
      'Built a lightweight, zero-bloat responsive storefront with live order fulfillment stages so shoppers see instant post-checkout progress.',
    metrics: [
      { label: 'Architecture', value: 'Onion + CQRS' },
      { label: 'Concurrency', value: 'RowVersion' },
      { label: 'Realtime', value: 'SignalR Live' },
    ],
    stack: {
      backend: ['C#', '.NET Core', 'ASP.NET Core', 'Onion Architecture', 'CQRS', 'SignalR'],
      frontend: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'SignalR Client'],
      infrastructure: ['SQL Server', 'EF Core', 'RowVersion Locking'],
    },
    schematicType: 'concurrency-lock',
  },
  {
    id: 'meetverse',
    index: '04',
    slug: 'meetverse-ai-meetings',
    title: 'MeetVerse',
    subtitle: 'AI-Powered Smart Meeting Platform',
    category: 'Real-Time Communication · AI Audio Intelligence',
    year: '2026',
    role: 'Full-Stack .NET & TypeScript Developer',
    repoUrl: 'https://github.com/MohammedAdel110/The-MeetVerse',
    deploymentNote: 'SignalR Realtime · AI Noise Suppression',
    summary:
      'Real-time online meeting platform built with a C# ASP.NET Core backend and TypeScript frontend, integrating AI-driven audio processing for real-time background noise suppression and live transcription.',
    problemStatement:
      'Remote technical meetings suffer from distracting ambient noise and lost verbal decisions when audio streams lack real-time noise intelligence and live searchable captions.',
    architecturePattern: 'ASP.NET Core SignalR Signaling + Real-Time AI Audio Pipeline',
    architectureOverview:
      'Combines low-latency C# SignalR hubs for room presence and WebRTC peer signaling with a TypeScript media client integrating AI-driven background noise filtering and live speech-to-text transcription.',
    architectureNodes: [
      {
        id: 'client',
        layer: 'CLIENT · TYPESCRIPT + WEBRTC MEDIA',
        title: 'Smart Meeting Stage & Audio Graph',
        detail: 'Browser media capture routing audio frames through real-time AI noise suppression before peer transmission.',
      },
      {
        id: 'signalr',
        layer: 'REALTIME · C# ASP.NET CORE SIGNALR',
        title: 'Room Signaling & Presence Hub',
        detail: 'Manages room joins, WebRTC SDP/ICE exchange, mute states, and synchronized participant events.',
      },
      {
        id: 'ai-audio',
        layer: 'AI AUDIO · NOISE FILTERING & STT',
        title: 'Background Noise Cancellation & Captions',
        detail: 'Filters keyboard/ambient background noise in real time while streaming diarized live captions.',
      },
      {
        id: 'store',
        layer: 'PERSISTENCE · ASP.NET CORE + SQL SERVER',
        title: 'Session Metadata & Transcript Archive',
        detail: 'Stores meeting room logs, participant history, and searchable session notes.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Real-Time AI Background Noise Filtering',
        rationale:
          'Integrated AI-driven audio processing directly into the communication pipeline to suppress ambient noise without adding noticeable voice lag.',
      },
      {
        title: 'Strongly-Typed C# & TypeScript Signaling',
        rationale:
          'Aligned TypeScript client payloads with C# SignalR hub contracts for reliable room state synchronization.',
      },
    ],
    uxCraftNote:
      'Designed an uncluttered dark studio call interface with one-click AI noise suppression and docked live captions.',
    metrics: [
      { label: 'Backend', value: 'C# + SignalR' },
      { label: 'AI Audio', value: 'Noise Filter + STT' },
      { label: 'Frontend', value: 'TypeScript' },
    ],
    stack: {
      backend: ['C#', 'ASP.NET Core', 'SignalR', 'WebSockets', 'EF Core'],
      frontend: ['TypeScript', 'React', 'WebRTC Audio API', 'Tailwind CSS'],
      infrastructure: ['AI Noise Suppression', 'Deepgram STT', 'SQL Server'],
    },
    schematicType: 'realtime-ai',
  },
  {
    id: 'khalifa-wear-house',
    index: '05',
    slug: 'khalifa-wear-house',
    title: 'Khalifa Wear House',
    subtitle: 'Streetwear E-Commerce & Net-Profit Analytics Dashboard',
    category: 'Production Commerce · Financial Analytics',
    year: '2026',
    role: 'Full-Stack .NET Developer',
    repoUrl: 'https://github.com/MohammedAdel110/KhalifaWearStore',
    deploymentNote: 'Production Deployed · MonsterASP.NET',
    summary:
      'Full-stack streetwear e-commerce platform paired with an executive analytics dashboard computing SKU-level COGS, return impact, and true net profit in SQL Server.',
    problemStatement:
      'Apparel founders using standard storefront templates only see gross sales—hiding unit manufacturing costs (COGS), shipping erosion, and real net profit per garment drop.',
    architecturePattern: 'ASP.NET Core Commerce + T-SQL Analytical Aggregations',
    architectureOverview:
      'Built an end-to-end ASP.NET Core storefront and operator console backed by indexed SQL Server queries tracking variant-level inventory and true Gross-to-Net margin, deployed to production on MonsterASP.NET.',
    architectureNodes: [
      {
        id: 'storefront',
        layer: 'STOREFRONT · RESPONSIVE WEB UI',
        title: 'Drop Catalog & Size/Color Matrix',
        detail: 'Fast product browsing, variant stock validation, and streamlined Egyptian COD/online checkout.',
      },
      {
        id: 'orders',
        layer: 'BACKEND · ASP.NET CORE + EF CORE',
        title: 'Order Lifecycle & SKU Stock Engine',
        detail: 'Snapshots unit COGS at order creation and reconciles shipped vs. returned inventory.',
      },
      {
        id: 'sql',
        layer: 'ANALYTICS · SQL SERVER & T-SQL',
        title: 'Net-Profit & Margin Aggregations',
        detail: 'Computes net revenue after COGS, discounts, and courier tariffs directly in SQL Server.',
      },
      {
        id: 'deploy',
        layer: 'DEPLOYMENT · MONSTERASP.NET',
        title: 'Production Hosting & DB Migrations',
        detail: 'Live production hosting with tuned connection pooling and static asset caching.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Historical COGS Snapshotting',
        rationale:
          'Recorded unit cost on each order item at purchase time so supplier price updates never distort historical net-profit reports.',
      },
      {
        title: 'SQL-Side Margin Computation',
        rationale:
          'Executed financial aggregations in T-SQL rather than application memory for fast dashboard rendering.',
      },
    ],
    uxCraftNote:
      'Combined inventory velocity and net-profit telemetry into a clear visual chart so restock decisions follow real margin.',
    metrics: [
      { label: 'Deployment', value: 'MonsterASP.NET' },
      { label: 'Analytics', value: 'Net Profit + COGS' },
      { label: 'Database', value: 'SQL Server' },
    ],
    stack: {
      backend: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'RESTful APIs'],
      frontend: ['JavaScript / TypeScript', 'HTML5 & CSS3', 'Analytics Charts'],
      infrastructure: ['SQL Server', 'T-SQL', 'MonsterASP.NET'],
    },
    schematicType: 'commerce-ledger',
  },
  {
    id: 'bookstore-suite',
    index: '06',
    slug: 'bookstore-multi-tier-suite',
    title: 'BookStore Application Suite',
    subtitle: 'Multi-Tier Enterprise System (T-SQL → DAL → OOP → Web API)',
    category: 'Multi-Tier Backend Architecture · RESTful API',
    year: '2025',
    role: 'Backend .NET Engineer',
    repoUrl: 'https://github.com/MohammedAdel110/Task-4-BookStore-Web-API',
    deploymentNote: '4-Tier Architecture · EF Core · Swagger',
    summary:
      ' progressively architected multi-tier BookStore management system spanning relational T-SQL schema design, an EF Core & LINQ Data Access Layer, OOP C# domain services, and an ASP.NET Core RESTful Web API.',
    problemStatement:
      'Monolithic CRUD scripts tightly couple SQL queries to HTTP controllers, making unit testing, schema evolution, and client reuse brittle as business rules grow.',
    architecturePattern: 'Strict 4-Tier Layered Architecture (Database → DAL → Core OOP → Web API)',
    architectureOverview:
      'Engineered across four clean tiers: normalized SQL Server / T-SQL database design, a dedicated Entity Framework Core & LINQ Data Access Layer, Object-Oriented C# business logic services, and a documented ASP.NET Core RESTful Web API tested with Swagger and Postman.',
    architectureNodes: [
      {
        id: 'api',
        layer: 'TIER 04 · ASP.NET CORE WEB API + SWAGGER',
        title: 'RESTful Endpoints & OpenAPI Docs',
        detail: 'Clean HTTP controllers, DTO mapping, status-code semantics, and interactive Swagger/Postman verification.',
      },
      {
        id: 'bll',
        layer: 'TIER 03 · C# OOP BUSINESS LOGIC',
        title: 'Domain Services & Validation Rules',
        detail: 'Encapsulated Object-Oriented C# domain services managing catalog, authors, pricing, and stock rules.',
      },
      {
        id: 'dal',
        layer: 'TIER 02 · EF CORE & LINQ DATA ACCESS',
        title: 'Repository & LINQ Query Layer',
        detail: 'Strongly-typed Entity Framework Core configurations and optimized LINQ projections.',
      },
      {
        id: 'db',
        layer: 'TIER 01 · SQL SERVER & T-SQL',
        title: 'Normalized Relational Schema',
        detail: 'Relational tables, foreign-key constraints, indexes, and T-SQL stored queries.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Progressive Bottom-Up Tier Isolation',
        rationale:
          'Built and verified each architectural tier independently—starting from T-SQL constraints up through EF Core DAL and C# OOP logic before exposing REST endpoints.',
      },
      {
        title: 'Swagger & Postman Contract Testing',
        rationale:
          'Documented request/response schemas via OpenAPI/Swagger and validated edge cases through Postman collections.',
      },
    ],
    uxCraftNote:
      'Structured predictable, self-documenting REST resource routes and clean JSON error envelopes for frontend consumers.',
    metrics: [
      { label: 'Architecture', value: '4-Tier System' },
      { label: 'Data Layer', value: 'EF Core + LINQ' },
      { label: 'API Docs', value: 'Swagger / REST' },
    ],
    stack: {
      backend: ['C#', 'ASP.NET Core Web API', 'OOP', 'Entity Framework Core', 'LINQ'],
      frontend: ['Swagger UI', 'REST JSON Contracts'],
      infrastructure: ['SQL Server', 'T-SQL', 'Postman', 'Git / GitHub'],
    },
    schematicType: 'multitier-api',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    period: 'Nov 2025 – Jul 2026',
    role: 'Software Engineering Intern',
    organization: 'Contact Financial Holding',
    location: 'Cairo, Egypt',
    type: 'Backend .NET Engineering',
    highlights: [
      'Built RESTful APIs and scalable backend services using C#, ASP.NET Core, and Entity Framework Core.',
      'Designed and implemented backend services using Clean/Onion Architecture and CQRS to improve maintainability and separation of concerns.',
      'Worked across the full development lifecycle, including database modeling, API development, testing, and debugging.',
      'Collaborated with development teams in an agile environment to deliver reliable and maintainable software solutions.',
    ],
  },
  {
    period: '2024 – Present',
    role: 'Full-Stack .NET Developer',
    organization: 'Independent & Academic Production Projects',
    location: 'Cairo, Egypt',
    type: 'End-to-End Systems',
    highlights: [
      'Architected and delivered full-stack platforms including Rohetta (.NET 10, Clean Architecture, CQRS, React), Nawly (Angular, Docker, RBAC), and Khalifa Wear House (MonsterASP.NET).',
      'Integrated real-time SignalR hubs, Google OAuth, role-based access control, and SQL Server analytical queries across web applications.',
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    period: 'Class of 2026',
    credential: 'B.Sc. in Computer Science (CS)',
    institution: 'Benha University — Faculty of Computers & Artificial Intelligence',
    distinction: 'GPA: 3.65 / 4.00',
    focus: 'Data Structures, Algorithms, Object-Oriented Programming (OOP), Database Design & Software Engineering.',
  },
  {
    period: '2024 – 2025',
    credential: '.NET Full-Stack Development Track',
    institution: "Digital Egypt Pioneers' Innovation (DEPI)",
    distinction: 'Certified Scholarship',
    focus: 'Enterprise C#, ASP.NET Core APIs, Clean Architecture, Entity Framework Core, SQL Server & React.',
  },
  {
    period: 'Jul 2025 – Aug 2025',
    credential: 'Web Development Using .NET',
    institution: 'Information Technology Institute (ITI)',
    distinction: 'Intensive Training',
    focus: 'ASP.NET Core MVC & Web API, LINQ, EF Core, T-SQL relational modeling, and modern web standards.',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    code: '01',
    domain: 'Backend & Architecture',
    statement:
      'Building maintainable, high-throughput .NET services grounded in Clean/Onion boundaries, CQRS, and strong CS fundamentals.',
    items: [
      { name: 'C#, .NET 10 & ASP.NET Core', context: 'RESTful Web APIs, SignalR real-time hubs, middleware & auth' },
      { name: 'Clean / Onion Architecture & CQRS', context: 'MediatR pipelines, strict separation of concerns, SOLID & OOP' },
      { name: 'Entity Framework Core & LINQ', context: 'Code-First migrations, Fluent API, optimized query projections' },
      { name: 'Core Computer Science', context: 'Data Structures, Algorithms, OOP across C#, C++, Python & Java' },
    ],
  },
  {
    code: '02',
    domain: 'Databases, DevOps & Testing',
    statement:
      'Designing normalized relational schemas, containerized workflows, and thoroughly verified API contracts.',
    items: [
      { name: 'SQL Server, T-SQL & PostgreSQL', context: 'Database modeling, indexing, ACID transactions, RowVersion & Firebase' },
      { name: 'Docker & GitHub Actions', context: 'Containerized services, CI/CD pipelines & MonsterASP.NET hosting' },
      { name: 'Testing & API Tooling', context: 'Swagger / OpenAPI, Postman collections, Jest, Git & GitHub' },
    ],
  },
  {
    code: '03',
    domain: 'Frontend & Interface Craft',
    statement:
      'Pairing backend rigor with responsive, intuitive interfaces built in modern TypeScript frameworks.',
    items: [
      { name: 'React.js (Vite) & TypeScript', context: 'Component architecture, Google OAuth flows, live SignalR state' },
      { name: 'Angular & Modern Web', context: 'Role-guarded enterprise modules, JavaScript (ES6+), HTML5 & CSS3' },
      { name: 'UI/UX & Styling Systems', context: 'Tailwind CSS, responsive layouts, Light/Dark theme systems' },
    ],
  },
];
