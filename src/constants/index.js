// Single source of truth for kunnalcodes.com
// No invented metrics, testimonials, or unverified links.

export const personalInfo = {
  name: "Kunal Sharma",
  roleLine: "Full-Stack Developer: React, Node.js, Python",
  summary:
    "I build web applications and security-focused tools with clean architecture, practical backend APIs, and clear user interfaces.",
  siteUrl: "https://kunnalcodes.com/",
  email: "kunaldigitalconnect@gmail.com",
  location: "Punjab, India",
  github: "https://github.com/Kunnalcodes",
  linkedin: "https://www.linkedin.com/in/kunalsharma33",
  resumePath: "/resume.pdf",
};

export const navLinks = [
  { id: "projects", path: "/#projects", label: "Projects" },
  { id: "verify-demo", path: "/#verify-demo", label: "Verify Demo" },
  { id: "experience", path: "/#experience", label: "Experience" },
  { id: "skills", path: "/#skills", label: "Skills" },
  { id: "contact", path: "/contact", label: "Contact" },
];

// 3 Featured Projects — shown once each, one name per project, no mismatched screenshots
export const featuredProjects = [
  {
    id: "edunexus",
    name: "EduNexus",
    category: "Full-Stack",
    status: "Live",
    thumbnail: "/projects/edunexus.jpg",
    thumbnailAlt: "EduNexus institutional command center dashboard screenshot",
    liveUrl: "https://edunexus.kunnalcodes.com/",
    codeUrl: null, // Ask Kunal for repo URL
    summary:
      "A web platform built to organize educational workflows, resources, and learner interactions in one place.",
    problem:
      "Course materials, learner progress, and platform workflows are often spread across disconnected tools.",
    role: "Full-Stack Developer (details to be confirmed by Kunal)",
    stack: ["React", "Node.js", "REST API"],
    diagram: [
      { label: "Client", detail: "React UI" },
      { label: "API", detail: "Node.js routes & auth" },
      { label: "Data", detail: "Database layer" },
    ],
    results: [
      "Deployed and accessible at edunexus.kunnalcodes.com.",
      "Add verified usage metrics, user count, or specific outcomes here once confirmed.",
    ],
    needsFromOwner: "Screenshot, GitHub repository link, exact stack, and verified outcomes.",
  },
  {
    id: "webvitals",
    name: "WebVitals",
    category: "Security",
    status: "Live",
    thumbnail: "/projects/webvitals.png",
    thumbnailAlt: "WebVitals security, tech stack, and SEO scanner screenshot",
    liveUrl: "https://webvitals.kunnalcodes.com/",
    codeUrl: null, // Ask Kunal for repo URL
    summary:
      "An automated web security scanner that checks target sites across multiple probing modules and reports verifiable findings.",
    problem:
      "Manual checks for TLS, HTTP headers, CORS, DNS, and configuration issues are repetitive, while many scanners produce noisy guesses without proof.",
    role: "Full-Stack & Security Tooling Developer",
    stack: ["Python", "Node.js", "React", "TLS / HTTP Probing"],
    diagram: [
      { label: "Target URL", detail: "Input validation" },
      { label: "Scan Modules", detail: "HTTP, TLS, Headers, DNS, CORS" },
      { label: "Evidence Check", detail: "Filter unverified signals" },
      { label: "Report", detail: "Structured risk output" },
    ],
    results: [
      "Deployed and accessible at webvitals.kunnalcodes.com.",
      "Runs structured checks before presenting findings in a report view.",
    ],
    needsFromOwner: "Screenshot, GitHub repository link, and verified benchmark numbers if any.",
  },
  {
    id: "whitecabz",
    name: "WhiteCabz",
    category: "Full-Stack",
    status: "Live",
    liveUrl: "https://whitecabz.com/",
    codeUrl: null, // Private / confirm repo URL
    summary:
      "An intercity cab and vehicle booking web application with vehicle options, fare estimation, and responsive booking flows.",
    problem:
      "Riders need clear route pricing, vehicle details, and a simple mobile-friendly flow to request intercity cab bookings.",
    role: "Full-Stack Developer",
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express"],
    diagram: [
      { label: "Rider UI", detail: "Route & vehicle picker" },
      { label: "Pricing API", detail: "Fare calculation logic" },
      { label: "Booking Flow", detail: "Request dispatch" },
    ],
    results: [
      "Live production site at whitecabz.com.",
      "Mobile-responsive booking flow and route fare estimator.",
    ],
    needsFromOwner: "Screenshot, whether code link should be listed, and any verified booking stats.",
  },
  {
    id: "thread-security",
    name: "Thread Security / TSE",
    category: "Full-Stack & Security",
    status: "Live",
    thumbnail: "/TSE%20Design.svg",
    thumbnailAlt: "Thread Security / TSE platform design preview",
    liveUrl: "https://threadsecurity.org/",
    codeUrl: null,
    summary:
      "Web platform and product interface for Thread Security, covering service discovery, cloud integrations, and user-facing workflows.",
    problem:
      "Security services and learning workflows need a clear, responsive web presence connected to backend APIs and cloud tooling.",
    role: "Full-Stack Developer",
    stack: ["React", "Node.js", "Express", "Google Cloud (GCP)", "OAuth 2.0"],
    diagram: [
      { label: "Frontend", detail: "React UI" },
      { label: "API Layer", detail: "Node.js / Express" },
      { label: "Cloud & Auth", detail: "GCP & OAuth 2.0" },
    ],
    results: [
      "Built and maintained full-stack interfaces and integrations for Thread Security.",
      "Design preview shown from public/TSE Design.svg.",
    ],
    needsFromOwner: "Confirm whether authentic.threadsecurity.org is back online before re-adding any link.",
  },
];

// Experience (Thread Security, O7 Services) — strictly factual, flagged where details are needed
export const experience = [
  {
    company: "Thread Security",
    role: "Full-Stack Developer",
    period: "Present", // Confirm exact start date
    summary:
      "Developing web applications, backend APIs, cloud integrations, and security-focused product workflows.",
    highlights: [
      "Building and maintaining full-stack product interfaces with React, Node.js, and Express.",
      "Implementing Google Cloud integrations, OAuth 2.0 authentication flows, and external API connectors.",
      "Working on AI-assisted workflow features and responsive cross-device UI reliability.",
    ],
  },
  {
    company: "O7 Services",
    role: "Role to be confirmed",
    period: "Dates to be confirmed",
    summary:
      "Please share your exact title, dates, and 2 to 3 verified responsibilities at O7 Services so this entry is accurate.",
    highlights: [],
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "GNA University",
  period: "2022 to Present",
  details: "Maintaining an 8.75+ CGPA across core computer science, DBMS, and software engineering coursework.",
};

// Skills — clean, grouped, no fake percentage bars
export const skillGroups = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "C / C++", "SQL"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    group: "Cloud & Security",
    items: ["Google Cloud (GCP)", "OAuth 2.0", "JWT & RBAC", "CSP & Security Headers", "TLS / SSL"],
  },
  {
    group: "Tools",
    items: ["Git & GitHub", "Docker", "Vercel", "Render", "Postman"],
  },
];

// Achievements already present in repo
export const achievements = [
  {
    title: "ISTE Best Student Award (2026)",
    issuer: "Indian Society for Technical Education (ISTE)",
    date: "18–19 September 2026",
    detail: "Recognized at the ISTE Student Convention 2026 hosted by Model Institute of Engineering & Technology (Autonomous), Jammu.",
    images: [
      {
        src: "/achievements/iste-award-2026.jpg",
        alt: "Kunal Sharma receiving the ISTE Best Student Award 2026 certificate and trophy at MIET Jammu",
      },
      {
        src: "/achievements/iste-convention-2026.jpg",
        alt: "Group photo of awardees at the ISTE Student Convention 2026 at MIET Jammu",
      },
    ],
  },
  {
    title: "Hackathon Organizer & Student Coordinator",
    issuer: "GNA University Technical Society",
    detail: "Coordinated student hackathons and mentored junior developers in full-stack development.",
  },
  {
    title: "AI Fluency and Framework Certification",
    issuer: "AI Engineering Program",
    detail: "Completed structured coursework on applied LLM workflows and evaluation.",
  },
  {
    title: "Claude 101 & Claude Code in Action",
    issuer: "Anthropic Academy",
    detail: "Completed courses on agent skills, code refactoring, and structured engineering workflows.",
  },
];

// Dummy dataset strictly for the interactive Certificate Verification DEMO
export const demoCertificates = [
  {
    id: "DEMO-2026-0142",
    holder: "Aarav Verma (Dummy Record)",
    program: "Web Application Security Fundamentals",
    issuedAt: "2026-01-15",
    expiresAt: "2028-01-15",
    status: "valid",
    signaturePrefix: "sha256:9f2c...81ab",
    note: "All simulated checks passed.",
  },
  {
    id: "DEMO-2025-0087",
    holder: "Meera Nair (Dummy Record)",
    program: "Full-Stack API Architecture",
    issuedAt: "2024-02-01",
    expiresAt: "2025-02-01",
    status: "expired",
    signaturePrefix: "sha256:3a1e...0d44",
    note: "Dummy record intentionally marked expired to demonstrate expiry detection.",
  },
  {
    id: "DEMO-2026-0099",
    holder: "Rohan Das (Dummy Record)",
    program: "Cloud Foundations Workshop",
    issuedAt: "2026-03-10",
    expiresAt: "2028-03-10",
    status: "revoked",
    signaturePrefix: "sha256:7d4b...22cf",
    note: "Dummy record intentionally marked revoked to demonstrate status validation.",
  },
];

// Existing technical blogs (kept accessible at /blogs and /blogs/:slug)
export const blogs = [
  {
    slug: "web-security-evidence-first-scanning",
    title: "Designing Evidence-First Web Security Checks",
    category: "Security",
    readTime: "5 min read",
    date: "2026",
    author: "Kunal Sharma",
    summary:
      "Why verifying raw HTTP, TLS, and header responses before raising an alert reduces noise in automated web security scanning.",
    tags: ["Security", "Python", "HTTP", "TLS"],
    content: [
      {
        type: "paragraph",
        text: "Automated scanners are easy to build when you only match surface strings, but noisy alerts waste engineering time. A practical check captures the exact request context and response evidence before flagging an issue.",
      },
      {
        type: "heading",
        text: "1. Capture Concrete Evidence",
      },
      {
        type: "paragraph",
        text: "Store the inspected header, TLS configuration, or status code alongside each finding so developers can reproduce the behavior directly.",
      },
      {
        type: "heading",
        text: "2. Separate Missing Hardening from Active Risk",
      },
      {
        type: "paragraph",
        text: "Missing informational headers should not carry the same weight as exposed configuration files or misconfigured CORS with credentials.",
      },
    ],
  },
];
