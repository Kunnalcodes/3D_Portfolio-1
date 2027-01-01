import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  f1,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  SchoolManagement,
  threejs,
  TATA,
  TrackLane,
  TracklaneWeb,
  Motordiem,
  EAFC,
  IPL,
  UNO,
  Rupa,
  Gurmukh,
  Nidhi,
} from "../assets";

// Core Identity
export const personalInfo = {
  name: "Kunal Sharma",
  title: "Full-Stack & Systems Engineer",
  subtitle: "Full-Stack · AI · Cloud · Security",
  eyebrow: "FULL-STACK & SYSTEMS ENGINEER",
  headline: "Building intelligent systems for the real world.",
  supportingCopy: "Full-stack engineering is my foundation. AI, cloud and security are where I continue to push it.",
  secondaryCopy: "I design and build software where intelligent interfaces, reliable APIs, cloud services and security come together.",
  email: "kunaldigitalconnect@gmail.com",
  location: "Punjab, India",
  company: "Thread Security",
  roleAtCompany: "Full-Stack Developer",
  status: "Open to High-Impact Software & AI Engineering Roles",
  github: "https://github.com/Kunalconnects",
  linkedin: "https://www.linkedin.com/in/kunal-sharma-tech/",
};

// Global Navigation
export const navLinks = [
  { id: "home", path: "/", title: "Home" },
  { id: "work", path: "/work", title: "Work" },
  { id: "engineering", path: "/engineering", title: "Engineering" },
  { id: "experience", path: "/experience", title: "Experience" },
  { id: "about", path: "/about", title: "About" },
  { id: "contact", path: "/contact", title: "Contact" },
];

// Capabilities - 4 Disciplines
export const capabilities = [
  {
    number: "01",
    id: "fullstack",
    title: "FULL-STACK ENGINEERING",
    tagline: "Foundation of all software systems",
    description: "Building complete products from responsive interfaces to APIs, authentication, databases and production workflows.",
    skills: ["React", "Next.js", "Node.js", "Express", "Python", "REST APIs", "PostgreSQL", "MongoDB", "Prisma"],
    details: "Focusing on clean component architecture, strict type contracts, deterministic state management, and resilient backend service design.",
    color: "emerald",
  },
  {
    number: "02",
    id: "ai",
    title: "AI ENGINEERING",
    tagline: "Intelligent systems & automation",
    description: "Integrating intelligence into software through AI services, tool calling, contextual systems and automation.",
    skills: ["Generative AI", "AI APIs", "Agents", "RAG", "MCP (Model Context Protocol)", "Embeddings", "Hugging Face", "Ollama"],
    details: "Decoupling long-running AI workloads via async workers, implementing structured output parsing, and managing context pipelines.",
    color: "violet",
  },
  {
    number: "03",
    id: "cloud",
    title: "CLOUD ENGINEERING",
    tagline: "Infrastructure & connected services",
    description: "Connecting applications to cloud services, APIs and production infrastructure.",
    skills: ["GCP (Google Cloud)", "Google APIs", "OAuth 2.0", "Cloud Deployment", "Serverless Services", "Docker"],
    details: "Architecting cloud-native service communication, OAuth token management, secret management, and robust webhook pipelines.",
    color: "blue",
  },
  {
    number: "04",
    id: "security",
    title: "SECURITY ENGINEERING",
    tagline: "Resilience & evidence-backed validation",
    description: "Designing software with security, validation and resilience as part of the engineering process.",
    skills: ["Application Security", "VAPT Concepts", "Secure APIs", "Authentication / RBAC", "Security Headers / CSP", "Evidence Validation"],
    details: "Treating security as a primary architectural requirement: strict input boundaries, CORS policy enforcement, and audit logs.",
    color: "emerald",
  },
];

// Engineering Evolution Phases
export const evolutionPhases = [
  {
    phase: "Phase 01",
    title: "Building Interfaces",
    technologies: ["React", "JavaScript (ES6+)", "Responsive UI", "Tailwind CSS"],
    focus: "Mastering DOM manipulation, component hierarchies, state lifecycles, and user experience.",
  },
  {
    phase: "Phase 02",
    title: "Building Applications",
    technologies: ["Node.js", "Express", "MongoDB", "REST APIs", "Authentication & JWT"],
    focus: "Connecting frontend interfaces to persistent datastores, handling session management, and routing.",
  },
  {
    phase: "Phase 03",
    title: "Building Systems",
    technologies: ["Architecture", "Workers", "Queues (BullMQ)", "Data Pipelines", "Cloud APIs"],
    focus: "Decoupling synchronous requests from heavy background jobs and handling asynchronous tasks.",
  },
  {
    phase: "Phase 04",
    title: "Building Intelligent Systems",
    technologies: ["AI APIs", "RAG Pipelines", "Agents", "MCP", "Embeddings & Vectors"],
    focus: "Embedding generative AI, tool-calling abstractions, and structured LLM workflows into business logic.",
  },
  {
    phase: "Phase 05",
    title: "Building Secure Systems",
    technologies: ["VAPT", "Application Security", "Security Automation", "Secure API Contracts"],
    focus: "Evidence validation, false-positive elimination, RBAC enforcement, and vulnerability surface reduction.",
  },
  {
    phase: "Phase 06",
    title: "Building for Production",
    technologies: ["Performance", "Reliability", "Observability", "Scalability", "DevOps"],
    focus: "Ensuring zero-downtime deployments, graceful degradation, comprehensive logging, and resource efficiency.",
  },
];

// Major Selected Projects
export const featuredProjects = [
  {
    id: "thread-security",
    title: "Thread Security",
    label: "Professional Experience · Full-Stack Platform",
    category: "Full-Stack",
    status: "Production Live",
    problem: "Building and evolving the company's primary digital security platform, client interfaces, and automated workflows.",
    role: "Full-Stack Developer (Employee / Developer at Thread Security)",
    overview: "Worked on core product development across the frontend client applications and backend APIs, integrating Google Cloud services, OAuth authentication, AI chatbot interfaces, and automated scheduling workflows.",
    technologies: ["React", "Node.js", "Express", "GCP", "Google APIs", "OAuth 2.0", "Gemini", "MCP", "Tailwind CSS"],
    architectureNodes: [
      { name: "Frontend (React / UI)", type: "client" },
      { name: "API Gateway (Express)", type: "api" },
      { name: "Application Services", type: "service" },
      { name: "Google Cloud / APIs", type: "cloud" },
      { name: "AI / Gemini Service", type: "ai" },
    ],
    architectureText: "Frontend (React) ↓ API Layer (Express) ↓ Application Services ↓ Google Cloud / OAuth / Gemini AI ↓ External Providers",
    engineeringDecisions: [
      "Engineered full-stack responsive web experiences with seamless user flows and strict performance budgets.",
      "Integrated Google Cloud APIs and OAuth 2.0 mechanisms for secure identity verification and calendar/call synchronization.",
      "Implemented intelligent AI chatbot interfaces powered by Gemini and tool-calling models for automated client support.",
      "Built resilient server-side endpoints with structured validation, rate limits, and audit-friendly logging.",
    ],
    securityConsiderations: [
      "OAuth token lifecycle management with server-side validation.",
      "Strict Content Security Policy (CSP) and CORS origin gating.",
      "Sanitization of all incoming user and client query payloads.",
    ],
    outcome: "Deployed live at threadsecurity.org and threadsecurity.in, streamlining client engagement pipelines, automated booking touchpoints, and elevated application security.",
    githubUrl: null,
    liveUrl: "https://threadsecurity.org/",
    alternateUrl: "https://threadsecurity.in/",
  },
  {
    id: "thread-security-auth",
    title: "Thread Security Authenticity (TS-Auth)",
    label: "Production Live · Security & Credential Verification",
    category: "Security",
    status: "Production Live",
    problem: "Verifying cryptographic authenticity and tamper-proofing of cybersecurity credentials, student identity badges (TS-ID), and certificates in real time.",
    role: "Full-Stack & Security Engineer",
    overview: "A dedicated, live verification portal that allows students, organizations, and employers to instantly verify TS-ID digital certificates and educational credentials against tamper-proof datastore records.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Cryptographic Verification", "REST APIs", "Tailwind CSS"],
    architectureText: "Student / Employer Query → TS-Auth Ingress → Verification Engine → MongoDB Audit Store → Authenticity Dossier",
    engineeringDecisions: [
      "Built high-speed identifier lookup algorithms returning instant validation verdicts without exposing internal database schemas.",
      "Implemented responsive certificate preview layouts optimized for both mobile verifiers and printable documents.",
      "Engineered rate-limiting and bot-protection to prevent brute-force credential enumeration.",
    ],
    securityConsiderations: [
      "Cryptographic signature verification ensuring certificates cannot be forged or altered.",
      "Strict CORS policy and automated brute-force request throttling.",
    ],
    outcome: "Live in production at authentic.threadsecurity.org, serving as the trusted source of truth for verified cybersecurity credentials.",
    githubUrl: null,
    liveUrl: "https://authentic.threadsecurity.org/",
  },
  {
    id: "whitecabz",
    title: "WhiteCabz: Fleet & Cab Booking Platform",
    label: "Production Live · Full-Stack Web Platform",
    category: "Full-Stack",
    status: "Production Live",
    problem: "Providing transparent, instant intercity cab bookings, vehicle category selection, and responsive fare estimations without checkout friction.",
    role: "Full-Stack Engineer",
    overview: "A live commercial vehicle booking platform delivering frictionless ride reservations, dynamic route fare calculators, transparent vehicle spec sheets, and responsive mobile-first booking flows.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Node.js", "Express"],
    architectureText: "Client App (React) → Booking & Pricing Engine (Express) → Fleet Datastore → Notification & Dispatch Webhooks",
    engineeringDecisions: [
      "Engineered an interactive route calculator estimating travel distances, toll charges, and vehicle tier pricing instantly on the client.",
      "Built mobile-optimized touch booking flows ensuring maximum conversion across iOS and Android browsers.",
      "Implemented clean component architecture with zero layout shift during dynamic image and fleet specification loading.",
    ],
    securityConsiderations: [
      "Input validation and sanitization on all booking inquiry forms.",
      "Secure API communication with encrypted webhook integrations.",
    ],
    outcome: "Live in production at whitecabz.com, handling real-time customer ride inquiries and fleet reservations daily.",
    githubUrl: null,
    liveUrl: "https://whitecabz.com/",
  },
  {
    id: "WEBVITALS",
    title: "WEBVITALS",
    label: "Deep Case Study · Security Engineering",
    category: "Security",
    status: "Implemented Prototype / Active Development",
    problem: "Traditional automated website vulnerability scanners produce bloated reports with high false-positive rates that developers cannot easily trust or verify.",
    role: "Lead Security & Software Engineer",
    overview: "An evidence-backed website security analysis platform. Rather than making speculative claims, WEBVITALS orchestrates 10 distinct security modules, extracts concrete evidentiary telemetry, and applies a transparent validation pipeline before calculating risk.",
    principle: "Findings should be backed by evidence before they become security conclusions.",
    technologies: ["Node.js", "Python", "Security Automation", "TLS/DNS Probers", "React", "REST APIs"],
    architectureNodes: [
      { name: "Target URL", type: "input" },
      { name: "Scan Orchestrator", type: "orchestrator" },
      { name: "10 Security Modules (HTTP, TLS, Headers, DNS, CORS, Cookies, Network, Files, SEO, Tech)", type: "modules" },
      { name: "Evidence Validation", type: "validation" },
      { name: "Risk Calculation Engine", type: "risk" },
      { name: "Verified Report Dashboard", type: "output" },
    ],
    architectureText: "URL → Scan Orchestrator → 10 Security Modules → Evidence Validation → Risk Calculation Engine → Dashboard / Report",
    modules: [
      "HTTP Protocol & Redirect Security",
      "TLS/SSL Certificate Chain & Ciphers",
      "Security Headers (HSTS, CSP, X-Frame)",
      "DNS Records & Mail Security (SPF, DMARC)",
      "CORS Misconfiguration & Origin Checks",
      "Cookie Flags (HttpOnly, Secure, SameSite)",
      "Network Port & Host Footprinting",
      "Exposed Sensitive Files (.git, .env, backups)",
      "Technology & Framework Fingerprinting",
      "Basic SEO & Metadata Hygiene",
    ],
    engineeringDecisions: [
      "Separated scan execution into isolated probes to prevent single-module timeouts from halting the entire scan.",
      "Implemented multi-factor validation: an issue is only flagged if raw response headers and proof payload match explicit CVE/best-practice criteria.",
      "Engineered an explainability engine that pairs every vulnerability with its exact evidentiary HTTP transaction and remediation snippet.",
    ],
    securityConsiderations: [
      "Passive & non-invasive probing algorithms to ensure zero target degradation.",
      "Deterministic score weighting preventing score skew from trivial informational alerts.",
    ],
    outcome: "Eliminated speculative false-positives and generated actionable, reproducible vulnerability dossiers for web developers and security auditors.",
    futureArchitecture: "Planned worker-oriented architecture utilizing Redis/BullMQ task queues for high-concurrency batch domain scanning (in progress).",
    githubUrl: "https://github.com/Kunalconnects",
    liveUrl: null,
  },
  {
    id: "apix",
    title: "APIX",
    label: "Deep Case Study · AI & Distributed Systems",
    category: "AI",
    status: "Implemented Core / Active Architecture",
    problem: "Benchmarking multiple LLMs and API providers simultaneously within a synchronous HTTP request causes gateway timeouts, UI freezes, and unpredictable latency.",
    role: "System & AI Engineer",
    overview: "An AI-powered API intelligence and benchmarking platform that evaluates token throughput, response latency, accuracy, and semantic quality across multiple LLM providers.",
    principle: "Instead of forcing long-running AI benchmarking into the request-response cycle, asynchronous workers handle benchmark execution independently.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "FastAPI", "Python", "Sentence Transformers", "Ollama"],
    architectureLayers: [
      {
        name: "Application Layer",
        tech: "Next.js, React, TypeScript, PostgreSQL, Prisma",
        responsibility: "User interface, job dispatching, live status subscriptions, and benchmark reporting.",
      },
      {
        name: "Asynchronous Queue Layer",
        tech: "Redis, BullMQ",
        responsibility: "Decouples client HTTP cycles from long-running inference jobs; manages worker pooling and retries.",
      },
      {
        name: "AI & Inference Worker Layer",
        tech: "FastAPI, Python, Sentence Transformers, Hugging Face, Ollama, Provider Adapters",
        responsibility: "Executes model calls, computes semantic similarity embeddings, extracts token metrics, and pushes results.",
      },
    ],
    engineeringDecisions: [
      "Utilized Redis-backed BullMQ job queues to isolate multi-provider HTTP calls from user sessions.",
      "Implemented a standardized Provider Adapter pattern to plug in OpenAI, Anthropic, Gemini, or local Ollama endpoints with identical test harnesses.",
      "Employed Sentence Transformers to compute semantic drift scores between expected outputs and generated model responses.",
    ],
    securityConsiderations: [
      "Server-side encryption of provider API keys.",
      "Per-user rate limiting and concurrency throttling on benchmark jobs.",
    ],
    outcome: "Achieved deterministic LLM benchmark execution with zero client-side timeouts and comparative cost/latency analytics.",
    githubUrl: "https://github.com/Kunalconnects",
    liveUrl: null,
  },
  {
    id: "tracklane",
    title: "TRACKLANE",
    label: "Data Engineering · Analytics & Visualization",
    category: "Data",
    status: "Implemented & Active",
    problem: "Real-time sports data feeds are fragmented across diverse APIs with erratic schemas, heavy payload overhead, and rate constraints.",
    role: "Full-Stack & Data Engineer",
    overview: "A unified sports data engineering and analytics dashboard aggregating multi-domain sports telemetry, running Python parsing routines, and exposing cached REST APIs to an interactive React frontend.",
    technologies: ["Python", "Pandas", "Node.js", "Express", "MongoDB", "React", "Tailwind CSS"],
    architectureText: "Data Sources → Scraping & Python Pipelines → Pandas Processing → Node.js Caching APIs → React Dashboard → Visualizations",
    engineeringDecisions: [
      "Built Python preprocessing scripts using Pandas to clean, normalize, and extract core metrics from raw sports data feeds.",
      "Implemented Node.js proxy caching with memory TTLs to prevent hitting upstream API quotas.",
      "Designed a responsive React interface featuring player performance charts and match timeline comparisons.",
    ],
    outcome: "Delivered sub-100ms dashboard response times for live sporting statistics with automatic data reconciliation.",
    githubUrl: "https://github.com/Kunalconnects/TrackLane",
    liveUrl: "https://tracklane.vercel.app",
  },
  {
    id: "tse-lms",
    title: "Thread Security Education (TSE LMS)",
    label: "Full-Stack System · Multi-Role Platform",
    category: "Full-Stack",
    status: "Implemented System",
    problem: "Managing security training cohorts with disparate student progress tracking, mentorship reviews, certificate verifications, and access boundaries.",
    role: "Full-Stack Developer",
    overview: "A comprehensive multi-role learning management system tailored for technical security education, offering distinct workflows for Visitors, Students, Mentors, Administrators, and Security Analysts.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "RBAC", "JWT", "Tailwind CSS"],
    roles: ["Visitor", "Student", "Mentor", "Administrator", "Security Analyst"],
    modules: [
      "Curriculum & Course Management",
      "Student Portfolio & TS-ID Badges",
      "Cryptographically Verifiable Certificates (Integrated with authentic.threadsecurity.org)",
      "Mentor Review & Feedback Dashboard",
      "Attendance & Live Session Tracking",
      "Broadcasts & Announcement Engine",
      "Security Analyst Monitoring Dashboard",
    ],
    engineeringDecisions: [
      "Implemented granular Role-Based Access Control (RBAC) middleware verifying token claims on every resource mutation.",
      "Created an audit-log subsystem enabling Security Analysts to inspect authentication anomalies and administrative modifications.",
      "Designed a modular course progression schema tracking milestone completions with atomic updates.",
    ],
    outcome: "Unified educational delivery across hundreds of technical learners while enforcing strict institutional governance and role separation.",
    githubUrl: "https://github.com/Kunalconnects",
    liveUrl: "https://authentic.threadsecurity.org/",
  },
  {
    id: "finrise",
    title: "FINRISE",
    label: "Full-Stack SaaS · Role-Based Financial Management",
    category: "Full-Stack",
    status: "Implemented Application",
    problem: "Small businesses struggle with disjointed invoicing, inventory tracking, role-based staff permissions, and cash-flow visibility.",
    role: "Full-Stack Engineer",
    overview: "A multi-tier financial SaaS application featuring secure authentication, RBAC tiers (Admin, Manager, Staff), automated invoice generation, and revenue analytics.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Prisma", "REST APIs", "Tailwind CSS"],
    engineeringDecisions: [
      "Architected clean relational and document models for accounts, transactions, and audit histories.",
      "Enforced multi-tenant isolation and strict permission checks on all financial mutation endpoints.",
      "Built analytical chart summaries calculating net margins and overdue payment flags.",
    ],
    outcome: "Reliable SaaS foundation enabling multi-staff transaction entry with immediate administrative oversight.",
    githubUrl: "https://github.com/Kunalconnects",
    liveUrl: null,
  },
];

// More Engineering Projects Grid
export const moreProjects = [
  {
    name: "Thread Security Official Site",
    category: "Full-Stack",
    architecture: "Production Commercial Web App",
    description: "Official online presence and services portal for Thread Security with OAuth flows, Google Cloud integrations, and booking automation.",
    tech: ["React", "GCP", "Google APIs", "OAuth 2.0", "Express"],
    live: "https://threadsecurity.in/",
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "ThreatSuite",
    category: "Security",
    architecture: "Modular CLI & API Scanner",
    description: "Automated vulnerability scanner evaluating web assets for common misconfigurations, exposed credentials, and SSL weaknesses.",
    tech: ["Python", "Requests", "Security Automation", "JSON Reporting"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "AI Chatbot Service",
    category: "AI",
    architecture: "Microservice / Tool-Calling API",
    description: "Conversational AI service integrating Gemini with Model Context Protocol (MCP) for context-aware customer queries.",
    tech: ["Node.js", "Gemini API", "MCP", "Express", "SSE Streams"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "LEARNSCAPE",
    category: "Full-Stack",
    architecture: "Modular Web Application",
    description: "Interactive learning platform with real-time code sandboxing, interactive quizzes, and progress analytics.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "3D React Engineering Portfolio",
    category: "Frontend",
    architecture: "Client-Side WebGL / R3F",
    description: "Interactive 3D developer portfolio utilizing React Three Fiber, custom shaders, and physics-driven orbital controls.",
    tech: ["React", "Three.js", "React Three Fiber", "Framer Motion", "Tailwind CSS"],
    github: "https://github.com/Kunalconnects/3D_Portfolio",
  },
  {
    name: "F1 Race Hub & Clone",
    category: "Frontend",
    architecture: "API-Driven Client Application",
    description: "Formula 1 telemetry dashboard displaying live race schedules, circuit specs, and driver championship standings.",
    tech: ["React", "REST APIs", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "TATA Sales & Inventory System",
    category: "Systems",
    architecture: "Java Desktop CRUD + JDBC",
    description: "Enterprise desktop inventory and sales management application built with Java Swing and MySQL database persistence.",
    tech: ["Java", "Swing", "JDBC", "MySQL", "OOP"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "IPL 2024 Analytics Suite",
    category: "Data",
    architecture: "Jupyter / Pandas Data Pipeline",
    description: "Exploratory data analysis of ball-by-ball tournament records uncovering strike rate matrices and venue win factors.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "Smartphone Market Analysis",
    category: "Data",
    architecture: "Statistical EDA Pipeline",
    description: "Data-driven pricing, consumer feature valuation, and market trend analysis across 2024 smartphone releases.",
    tech: ["Python", "Pandas", "Seaborn", "Data Science"],
    github: "https://github.com/Kunalconnects",
  },
  {
    name: "Motordiem",
    category: "Full-Stack",
    architecture: "Web-Based Booking Platform",
    description: "Vehicle rental platform with interactive vehicle spec sheets, dynamic pricing calculator, and booking workflows.",
    tech: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    github: "https://github.com/Kunalconnects/Motordiem-",
  },
];

// Architecture Lab Models
export const architecturePatterns = [
  {
    id: "monolith",
    number: "01",
    name: "MONOLITH",
    flow: ["Frontend UI", "Backend Application", "Relational / Document DB"],
    diagram: `[ Frontend UI ]
      |
      v
[ Backend Logic ]
      |
      v
[ Single Database ]`,
    whenToUse: "Early stage MVP, low team size, single domain problem with rapid iteration requirement.",
    problemSolved: "Eliminates distributed system operational overhead, network latency between services, and multi-repo deployment complexity.",
    tradeoffs: "Tight coupling over time; scaling requires duplicating the entire application rather than bottlenecks.",
    exampleProject: "Motordiem & Early LMS prototype",
  },
  {
    id: "modular-monolith",
    number: "02",
    name: "MODULAR MONOLITH",
    flow: ["Domain Modules (Auth, Courses, Billing)", "Shared Internal Services", "Single Unified Database"],
    diagram: `+---------------------------------------+
| [Auth Module] [Courses] [Certificates]|
|                   |                   |
|       [Shared Core Services]          |
+---------------------------------------+
                    |
                    v
            [ Unified Database ]`,
    whenToUse: "Growing application with multiple clear business domains requiring clean boundaries without multi-service operational cost.",
    problemSolved: "Enforces strict internal module boundaries and clean API contracts while maintaining single-deploy simplicity.",
    tradeoffs: "Requires architectural discipline to prevent developers from bypassing module boundaries directly in code.",
    exampleProject: "Thread Security Education (TSE LMS)",
  },
  {
    id: "api-driven",
    number: "03",
    name: "API-DRIVEN ARCHITECTURE",
    flow: ["Decoupled Frontend (SPA/SSR)", "REST / GraphQL Gateway", "Application Services", "Database"],
    diagram: `[ Client / SPA (React) ]
           |
           v (REST / JSON)
   [ API Gateway / Express ]
           |
           v
 [ Application Services ] ---> [ Database ]`,
    whenToUse: "Independent frontend and backend lifecycles; supporting web, mobile, and third-party integrations.",
    problemSolved: "Complete separation of presentation from business logic; allows frontend optimizations and caching without backend redeployment.",
    tradeoffs: "API contract versioning overhead and CORS/network serialization latency.",
    exampleProject: "Thread Security Platform, WhiteCabz & FINRISE",
  },
  {
    id: "worker-based",
    number: "04",
    name: "WORKER-BASED ASYNC PROCESSING",
    flow: ["API Layer", "Message Queue (Redis / BullMQ)", "Background Workers", "Results Datastore"],
    diagram: `[ API Layer ] ---> (Enqueue Job) ---> [ Redis / BullMQ ]
      |                                        |
 (202 Accepted)                                v
      |                               [ Dedicated Workers ]
      v                                        |
[ Client Polls / SSE ] <------------------ [ Database ]`,
    whenToUse: "Heavy, unpredictable or long-running tasks: security vulnerability scans, data scraping, PDF generation, AI benchmarking.",
    problemSolved: "Prevents client HTTP request timeouts and server thread blocking; enables scalable parallel task execution.",
    tradeoffs: "Requires message queue infrastructure (Redis) and stateful job tracking/reconciliation logic.",
    exampleProject: "APIX Benchmarking Engine & WEBVITALS Scanner",
  },
  {
    id: "ai-services",
    number: "05",
    name: "AI SERVICES & TOOL-CALLING LAYER",
    flow: ["Application Core", "AI Orchestration Layer", "MCP / Tool Calling", "LLM Model Providers"],
    diagram: `[ Web Application ]
           |
           v
[ AI Orchestrator (FastAPI / Node) ]
     |                     |
     v                     v
[ Model Context Protocol ] [ Vector Store / RAG ]
     |                     |
     +----------+----------+
                |
                v
  [ Model Providers (Gemini / Anthropic) ]`,
    whenToUse: "Applications incorporating generative AI, contextual RAG, tool calling, and structured semantic parsing.",
    problemSolved: "Isolates fast-changing AI SDKs and prompt schemas from core database transactions; manages rate limits and token budgets.",
    tradeoffs: "Non-deterministic output handling, vendor cost management, and prompt regression testing.",
    exampleProject: "Thread Security AI Assistant & APIX AI Layer",
  },
  {
    id: "microservices",
    number: "06",
    name: "MICROSERVICE-ORIENTED (TARGETED)",
    flow: ["Gateway / Ingress", "Auth Service", "Scan Service", "AI Service", "Shared Event Bus"],
    diagram: `         [ API Gateway / Ingress ]
                     |
    +----------------+----------------+
    |                |                |
    v                v                v
[Auth Service] [Scan Workers]  [AI Service]
    |                |                |
    +----------------+----------------+
                     |
            [ Event Bus / Cache ]`,
    whenToUse: "High-scale engineering with distinct scaling characteristics per service (e.g. AI workers needing GPUs, web server needing RAM).",
    problemSolved: "Independent horizontal scaling and fault isolation, so a crash in the scan engine does not bring down user authentication.",
    tradeoffs: "Complex distributed tracing, network failure modes, service discovery, and deployment orchestration.",
    exampleProject: "APIX Distributed Architecture",
  },
];

// Engineering Principles ("Things I Optimize For")
export const engineeringPrinciples = [
  {
    title: "Reliability",
    tagline: "Predictable failure modes",
    description: "Software should behave predictably when things go wrong. Graceful degradation, clear error boundaries, and defensive input validation take precedence over silent failures.",
  },
  {
    title: "Security",
    tagline: "Security as an architectural primitive",
    description: "Security should exist inside the engineering process, not tacked on after deployment. Input sanitization, principle of least privilege, and strict authentication contracts are non-negotiable.",
  },
  {
    title: "Performance",
    tagline: "Fast interfaces & efficient runtimes",
    description: "Fast interfaces and efficient systems create better products. Shaving milliseconds from API endpoints and eliminating unnecessary re-renders directly respects user attention.",
  },
  {
    title: "Evidence",
    tagline: "Observability before conclusions",
    description: "Technical conclusions should be supported by observable evidence. Whether diagnosing high latency or reporting security vulnerabilities, telemetry and logs must back every claim.",
  },
  {
    title: "Simplicity",
    tagline: "Solving problems without accidental complexity",
    description: "Architecture should solve the problem without unnecessary layers. Choose boring, proven technologies where possible and introduce distributed complexity only when justified.",
  },
  {
    title: "Iteration",
    tagline: "Continuous refinement in production",
    description: "Production software improves through real-world feedback and systematic refinement. Build, instrument, measure, and refactor based on observed behavior.",
  },
];

// "How I Think" Interactive Scenarios
export const reasoningScenarios = [
  {
    id: "vulnerability-reported",
    question: "A security scanner reports a high-severity vulnerability on a production web app. What happens next?",
    steps: [
      { step: "01", title: "Collect Raw Evidence", detail: "Capture the exact HTTP request, response status, headers, and payload snippet that triggered the alert." },
      { step: "02", title: "Validate Against Context", detail: "Verify if the vulnerable endpoint is actually exposed to public traffic or protected behind authentication/WAF." },
      { step: "03", title: "Eliminate False Positives", detail: "Reproduce the behavior deterministically using curl or automated test scripts to ensure it's not a generic header mismatch." },
      { step: "04", title: "Calculate True Exploitability & Risk", detail: "Assess the actual attack vector: Can arbitrary code execute? Is sensitive data exposed? Or is it an informational hygiene gap?" },
      { step: "05", title: "Apply Targeted Remediation & Verification", detail: "Implement code/config fixes (e.g. strict CSP, sanitized input, updated dependency), re-run scanner, and verify resolution." },
    ],
  },
  {
    id: "api-slow",
    question: "An API endpoint takes 2.4s to respond. How do I systematically isolate the root cause?",
    steps: [
      { step: "01", title: "Network & Gateway Inspection", detail: "Check TLS handshake latency, proxy hop count, and payload size over the wire." },
      { step: "02", title: "Database Query Analysis", detail: "Inspect query execution plans for unindexed table scans, N+1 query loops, or locked transactions." },
      { step: "03", title: "Upstream & Third-Party Latency", detail: "Measure whether synchronous third-party API or AI inference calls are blocking the main request thread." },
      { step: "04", title: "CPU & Serialization Overhead", detail: "Profile heavy JSON stringification, unneeded data transformations, or CPU-bound cryptographic operations." },
      { step: "05", title: "Architecture Optimization (Cache / Workers)", detail: "Introduce Redis caching for read-heavy static payloads or offload heavy processing to asynchronous worker queues." },
    ],
  },
];

// AI-Native Engineering Workflow
export const aiNativeWorkflow = [
  { step: "01", name: "Ideation & Scoping", description: "Define clear system boundaries, technical constraints, user requirements, and success metrics." },
  { step: "02", name: "Research & Context Ingestion", description: "Use AI to synthesize documentation, analyze library trade-offs, and inspect API specifications rapidly." },
  { step: "03", name: "Human Architecture Design", description: "Design module boundaries, data schemas, security perimeters, and asynchronous boundaries manually." },
  { step: "04", name: "AI-Assisted Implementation", description: "Leverage code generation, boilerplate scaffolding, and refactoring tools under strict human review." },
  { step: "05", name: "Testing & Edge-Case Synthesis", description: "Generate comprehensive unit test suites, mock datasets, and edge-case fuzzing inputs." },
  { step: "06", name: "Security & Code Validation", description: "Validate inputs against OWASP Top 10 guidelines, inspect dependencies, and verify error boundaries." },
  { step: "07", name: "Production Deployment & Observability", description: "Deploy to cloud environments, monitor telemetry logs, and iterate based on real performance." },
];

// Professional Experience Timeline
export const professionalExperience = [
  {
    role: "Full-Stack Developer",
    company: "Thread Security",
    type: "Professional Experience",
    period: "Present",
    description: "Developing digital security products, web applications, and automated customer-facing platforms.",
    responsibilities: [
      "Building and maintaining full-stack product interfaces with React, Node.js, and Express (threadsecurity.org & threadsecurity.in).",
      "Architected the Thread Security Authenticity portal (authentic.threadsecurity.org) for cryptographic certificate verification.",
      "Implementing Google Cloud Platform integrations, OAuth 2.0 authentication, and Google APIs.",
      "Integrating AI chatbot features with Gemini and Model Context Protocol (MCP) for intelligent workflow automation.",
      "Ensuring application security, fast load performance, and responsive cross-device reliability.",
    ],
  },
  {
    role: "Undergraduate Computer Science & Engineering",
    company: "GNA University",
    type: "Education & Research",
    period: "2022 to Present",
    description: "Pursuing Bachelor of Technology (B.Tech) in CSE with a focus on Full-Stack, AI, Systems, and Data Structures.",
    responsibilities: [
      "Maintaining an 8.75+ CGPA across core computer science, database management, and software engineering coursework.",
      "Built multiple real-world systems including Tracklane, WhiteCabz, WEBVITALS, and C-based low-level persistence engines.",
    ],
  },
];

// Achievements & Honors
export const achievements = [
  {
    title: "ISTE Best Student Award (2026)",
    issuer: "Indian Society for Technical Education (ISTE)",
    details: "Recognized at the ISTE Student Convention 2026 hosted by Model Institute of Engineering and Technology (MIET), Jammu.",
    type: "Award",
  },
  {
    title: "Hackathon Organizer & Student Coordinator",
    issuer: "GNA University Technical Society",
    details: "Organized competitive hackathons, mentored junior developers in full-stack engineering, and coordinated event infrastructure.",
    type: "Leadership",
  },
  {
    title: "AI Fluency and Framework Certification",
    issuer: "AI Specialization",
    details: "Comprehensive training in AI system integration, generative paradigms, and structured prompt engineering.",
    type: "Certification",
  },
  {
    title: "Claude 101 & Introduction to Agent Skills",
    issuer: "Anthropic / AI Agent Systems",
    details: "Mastery in AI agentic tool use, autonomous workflows, and model context engineering.",
    type: "Certification",
  },
  {
    title: "Claude Code in Action",
    issuer: "AI Software Engineering",
    details: "Practical implementation of agentic AI coding workflows, codebase refactoring, and automated test synthesis.",
    type: "Certification",
  },
];

// Technical Capability Matrix (No fake % bars)
export const technicalCapabilityMap = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "Three.js", "HTML5 & CSS3"],
  Backend: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "WebSockets", "JWT & Auth"],
  Data: ["MongoDB", "PostgreSQL", "Prisma ORM", "MySQL", "Redis", "Pandas", "NumPy"],
  AI: ["Gemini API", "AI APIs", "RAG Systems", "AI Agents", "MCP (Model Context Protocol)", "Embeddings", "Hugging Face", "Ollama", "scikit-learn"],
  Cloud: ["GCP (Google Cloud)", "Google APIs", "OAuth 2.0", "Cloud Deployment", "Vercel", "Serverless"],
  Security: ["JWT", "RBAC", "OAuth 2.0", "CSP", "CORS Policy", "TLS/SSL", "VAPT Concepts", "Security Headers", "Security Automation"],
  Engineering: ["Git & GitHub", "Docker", "CI/CD Concepts", "API Architecture", "Workers & Queues", "System Observability", "Performance Tuning"],
};

// Technical Blogs (Engineering Deep Dives)
export const blogs = [
  {
    slug: "building-high-performance-sports-web-apps-tracklane",
    title: "Architecting Tracklane: Building High-Performance Sports Web Apps with React & Node",
    category: "Web Development",
    readTime: "6 min read",
    date: "Feb 15, 2025",
    author: "Kunal Sharma",
    summary:
      "A deep dive into building Tracklane: how to ingest third-party sports APIs, manage rate limits with Redis/in-memory caching, and maintain 60 FPS frontend performance in React.",
    tags: ["React", "Node.js", "System Design", "MongoDB", "APIs"],
    content: [
      {
        type: "paragraph",
        text: "Building a sports platform that handles live match streams, dynamic scoreboards, and instant player metrics presents unique engineering hurdles. Third-party sports APIs often enforce strict rate limits and return deeply nested payloads that can easily bog down a client application.",
      },
      {
        type: "heading",
        text: "1. The Ingestion Layer & Intelligent Caching",
      },
      {
        type: "paragraph",
        text: "Instead of having client browsers query the sports providers directly, Tracklane utilizes an Express.js proxy layer. This server maintains a smart caching strategy: live match endpoints are cached with a tight TTL (Time to Live) of 15 seconds, while static fixtures and player profiles are cached for 24 hours.",
      },
      {
        type: "code",
        language: "javascript",
        code: `// Sample Express Caching Middleware for Sports API
const cache = new Map();

const sportsApiCache = (durationSeconds) => (req, res, next) => {
  const key = req.originalUrl || req.url;
  const cachedResponse = cache.get(key);

  if (cachedResponse && Date.now() - cachedResponse.timestamp < durationSeconds * 1000) {
    return res.json(cachedResponse.data);
  }

  res.sendResponse = res.json;
  res.json = (body) => {
    cache.set(key, { timestamp: Date.now(), data: body });
    res.sendResponse(body);
  };
  next();
};`,
      },
      {
        type: "heading",
        text: "2. Optimizing React Re-renders for Fast UI Updates",
      },
      {
        type: "paragraph",
        text: "When scores tick over every few seconds across multiple concurrent matches, naive React state updates trigger widespread DOM diffing. By leveraging memoized components with React.memo and atomic state selectors, only the specific match card and timer update without re-rendering the entire dashboard grid.",
      },
      {
        type: "heading",
        text: "3. Key Takeaways",
      },
      {
        type: "list",
        items: [
          "Always decouple client applications from rate-limited upstream third-party APIs.",
          "Keep frontend state modular to prevent heavy rendering bottlenecks during rapid data ticks.",
          "Design failover mock fallbacks so the user interface never breaks if an upstream provider goes down.",
        ],
      },
    ],
  },
  {
    slug: "exploratory-data-analysis-cricket-fifa-python",
    title: "From Raw Telemetry to Insights: EDA on IPL 2024 & EA FC24 in Python",
    category: "Data Science",
    readTime: "8 min read",
    date: "Jan 28, 2025",
    author: "Kunal Sharma",
    summary:
      "How I used Python, Pandas, and Matplotlib to analyze 100k+ sports data points, uncovering hidden performance patterns, market valuation anomalies, and winning factors.",
    tags: ["Python", "Data Analytics", "Pandas", "Matplotlib", "Sports Analytics"],
    content: [
      {
        type: "paragraph",
        text: "Data science is most exciting when applied to domains people are passionate about. In my recent analytical projects, I examined two massive datasets: the complete ball-by-ball records from IPL 2024 and player attribute distributions in EA Sports FC24.",
      },
      {
        type: "heading",
        text: "1. Data Cleaning: Handling Missing Metrics & Outliers",
      },
      {
        type: "paragraph",
        text: "Sports datasets are notorious for noise, including missing match overs, rain-affected DLS adjustments, and retired hurts. Using Pandas, the initial step was crafting robust imputation pipelines and normalizing player rating scales across varied tactical roles.",
      },
      {
        type: "code",
        language: "python",
        code: `# Feature Engineering: Calculating True Strike Rate & Boundary Frequency
import pandas as pd
import numpy as np

def compute_batter_impact(df):
    stats = df.groupby('batter').agg(
        total_runs=('runs_off_bat', 'sum'),
        balls_faced=('ball', 'count'),
        fours=('runs_off_bat', lambda x: (x == 4).sum()),
        sixes=('runs_off_bat', lambda x: (x == 6).sum())
    ).reset_index()

    stats['strike_rate'] = (stats['total_runs'] / stats['balls_faced']) * 100
    stats['boundary_percentage'] = ((stats['fours'] * 4 + stats['sixes'] * 6) / stats['total_runs']) * 100
    return stats[stats['balls_faced'] >= 120].sort_values(by='strike_rate', ascending=False)
`,
      },
      {
        type: "heading",
        text: "2. The Value Equation: EA FC24 Rating vs Market Valuation",
      },
      {
        type: "paragraph",
        text: "In EA FC24, we discovered that Pace and Dribbling have an exponential 2.4x correlation multiplier on player valuation compared to Defensive Work Rate, leading to undervalued gems in central defensive midfield positions.",
      },
      {
        type: "heading",
        text: "3. Visual Storytelling Matters",
      },
      {
        type: "paragraph",
        text: "Raw numbers don't persuade people; clean, well-annotated plots do. Creating heatmaps for strike rate by match phase (Powerplay, Middle Overs, Death) revealed that teams prioritizing boundary % in overs 1-6 had a 68% higher win rate.",
      },
    ],
  },
  {
    slug: "mastering-memory-management-and-data-structures-in-c",
    title: "Zero Abstractions: Building Database Systems & Memory Safety in C",
    category: "Systems Programming",
    readTime: "7 min read",
    date: "Dec 10, 2024",
    author: "Kunal Sharma",
    summary:
      "Why every modern developer should build a file-persisted management system in pure C to master pointers, memory buffers, struct alignment, and defensive coding.",
    tags: ["C Programming", "Data Structures", "Memory Management", "Systems"],
    content: [
      {
        type: "paragraph",
        text: "High-level languages like JavaScript and Python give us automatic garbage collection and dynamic typing. But building low-level systems in C forces you to understand exactly what happens inside CPU registers, heap allocations, and binary file offsets.",
      },
      {
        type: "heading",
        text: "1. Struct Alignment and Binary Serialization",
      },
      {
        type: "paragraph",
        text: "When writing records to disk using fwrite(), understanding struct padding is essential. If you serialize a struct with loose padding bytes across different compilers, data corruption will occur. Enforcing packed structs ensures rock-solid file compatibility.",
      },
      {
        type: "code",
        language: "c",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int id;
    char name[50];
    float gpa;
    char department[30];
} StudentRecord;

int save_record(const char *filename, StudentRecord *student) {
    FILE *fp = fopen(filename, "ab");
    if (!fp) {
        perror("Failed to open binary storage file");
        return -1;
    }
    size_t written = fwrite(student, sizeof(StudentRecord), 1, fp);
    fclose(fp);
    return written == 1 ? 0 : -1;
}`,
      },
      {
        type: "heading",
        text: "2. The Golden Rule of Pointers: Ownership & Cleanup",
      },
      {
        type: "paragraph",
        text: "For every malloc() or calloc(), write the corresponding free() right away. Using tools like Valgrind during development taught me how even small memory leaks inside recursive functions degrade system longevity.",
      },
      {
        type: "heading",
        text: "3. Conclusion",
      },
      {
        type: "paragraph",
        text: "Mastering C gave me an intuitive grasp of how the V8 engine manages JavaScript objects and how MongoDB organizes B-Tree pages on disk. It made me a significantly sharper full-stack engineer.",
      },
    ],
  },
  {
    slug: "crafting-immersive-3d-web-experiences-threejs-react",
    title: "Bringing the Web to Life: Interactive 3D Graphics with Three.js & React Three Fiber",
    category: "3D & WebGL",
    readTime: "5 min read",
    date: "Nov 20, 2024",
    author: "Kunal Sharma",
    summary:
      "A complete guide to integrating 3D canvas models, dynamic lighting shaders, and orbital controls in modern React web portfolios without sacrificing performance.",
    tags: ["Three.js", "React Three Fiber", "WebGL", "3D Graphics", "Frontend"],
    content: [
      {
        type: "paragraph",
        text: "The modern web is moving past flat 2D layouts. With WebGL, Three.js, and @react-three/fiber, we can now construct responsive, interactive 3D worlds directly inside the browser at a silky smooth 60 FPS.",
      },
      {
        type: "heading",
        text: "1. The React Three Fiber Paradigm",
      },
      {
        type: "paragraph",
        text: "R3F allows developers to declare Three.js scenes declaratively as native React JSX elements. State changes seamlessly map to mesh transformations, lights, and camera orbits.",
      },
      {
        type: "code",
        language: "jsx",
        code: `import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, Float } from "@react-three/drei";

export const InteractiveHeroScene = () => {
  return (
    <Canvas
      frameloop="demand"
      shadows
      camera={{ position: [20, 3, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh>
          <icosahedronGeometry args={[2, 1]} />
          <meshStandardMaterial color="#10B981" roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>
      <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />
      <Preload all />
    </Canvas>
  );
};`,
      },
    ],
  },
];
