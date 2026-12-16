export interface CareerCommit {
  id: string;
  hash: string;
  branch: "main" | "feat/ai-rag" | "lead/gitops";
  shortLabel: string;
  period: string;
  title: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  stack: string[];
}

export interface ProjectItem {
  hash: string;
  slug: string;
  title: string;
  context: string;
  tagline: string;
  description: string;
  impact: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  tag: string;
  items: { name: string; detail: string }[];
}

export const LINKS = {
  github: "https://github.com/AnkurPath",
  linkedin: "https://www.linkedin.com/in/ankur-kumar-pathak-56b86b168/",
  leetcode: "https://www.leetcode.com/ankur_pathak",
  x: "https://x.com/ankurpathak_12",
  email: "mailto:pathakankur384@gmail.com",
  phone: "tel:+918299728977",
};

export const PROFILE = {
  name: "Ankur Kumar Pathak",
  shortName: "Ankur",
  handle: "ankurpathak",
  role: "Software Development Engineer",
  experienceYears: "5 years",
  location: "Bengaluru, India",
  email: "pathakankur384@gmail.com",
  phone: "+91 8299728977",
  headline: "I engineer Python & Rust microservices, Kubernetes GitOps, and AI systems.",
  summary:
    "Software Development Engineer with 5 years of experience designing and developing scalable microservices, high-performance APIs, and cloud-native applications across Python, Rust, Kubernetes, Argo CD, and RAG pipelines.",
  education: {
    institution: "Biju Patnaik University of Technology",
    degree: "Bachelor of Technology in Mechanical Engineering",
    location: "Bhubaneswar, Odisha",
    period: "Aug 2015 – May 2019",
  },
};

export const CAREER_COMMITS: CareerCommit[] = [
  {
    id: "education",
    hash: "c1f409a",
    branch: "main",
    shortLabel: "B.Tech · BPUT",
    period: "Aug 2015 – May 2019",
    title: "B.Tech in Mechanical Engineering",
    org: "Biju Patnaik University of Technology",
    location: "Bhubaneswar, Odisha",
    summary:
      "Built analytical problem-solving and engineering systems thinking before transitioning into production backend and cloud-native software engineering.",
    highlights: [
      "Strong foundation in applied mathematics, systems modeling, and structured engineering discipline",
      "Self-driven transition into Python, data structures, distributed systems, and backend engineering",
    ],
    metrics: [
      { value: "2019", label: "B.Tech graduate" },
      { value: "5 yrs", label: "SDE experience" },
    ],
    stack: ["Engineering Math", "Systems Thinking", "Python"],
  },
  {
    id: "bizdata-async",
    hash: "8b2d7e1",
    branch: "main",
    shortLabel: "Bizdata Inc",
    period: "Apr 2022 – Jun 2024",
    title: "Associate Software Engineer",
    org: "Bizdata Inc",
    location: "Bengaluru, India",
    summary:
      "Engineered backend services, WebSocket APIs, and high-throughput asynchronous data integrations for SaaS workloads.",
    highlights: [
      "Engineered backend services and WebSocket APIs using FastAPI and ZeroMQ, reducing log delivery latency by 40% and improving message throughput by 25%",
      "Developed REST APIs using FastAPI and MySQL for seamless SaaS data integrations and faster processing",
      "Resolved complex production issues, maintaining 99% uptime and reducing customer-reported bugs",
    ],
    metrics: [
      { value: "-40%", label: "Log delivery latency" },
      { value: "+25%", label: "Message throughput" },
      { value: "99%", label: "Product reliability" },
    ],
    stack: ["Python", "FastAPI", "ZeroMQ", "WebSockets", "MySQL"],
  },
  {
    id: "notebook-llm",
    hash: "4a9c310",
    branch: "feat/ai-rag",
    shortLabel: "Notebook LLM",
    period: "AI / RAG Project",
    title: "Notebook LLM",
    org: "Applied AI Systems",
    location: "OpenAI + RAG",
    summary:
      "Built an AI-powered application utilizing Retrieval-Augmented Generation (RAG) and the OpenAI API to contextually query and summarize complex documents.",
    highlights: [
      "Chunked and embedded multi-page technical documents for semantic retrieval before LLM synthesis",
      "Grounded answers in retrieved context chunks to minimize hallucinations on dense documents",
      "Designed clean summarization and contextual Q&A workflows powered by the OpenAI API",
    ],
    metrics: [
      { value: "RAG", label: "Retrieval architecture" },
      { value: "OpenAI", label: "Synthesis & Q&A" },
    ],
    stack: ["Python", "OpenAI API", "RAG", "Embeddings", "Vector Search"],
  },
  {
    id: "self-consistency",
    hash: "7e5b12d",
    branch: "feat/ai-rag",
    shortLabel: "Self-Consistency",
    period: "LLM Reasoning Project",
    title: "Self-Consistency Answer Engine",
    org: "Applied AI Systems",
    location: "Reasoning & Eval",
    summary:
      "Developed an advanced AI query engine implementing self-consistency prompting techniques to improve the accuracy, reasoning, and reliability of LLM responses.",
    highlights: [
      "Sampled diverse reasoning paths across queries and aggregated consensus answers to boost reliability",
      "Reduced single-pass reasoning errors on multi-step analytical prompts",
      "Structured evaluation pipeline to measure answer consistency across complex queries",
    ],
    metrics: [
      { value: "Multi-path", label: "Chain-of-thought sampling" },
      { value: "Consensus", label: "Reliability scoring" },
    ],
    stack: ["Python", "OpenAI API", "Self-Consistency", "Prompt Engineering"],
  },
  {
    id: "staffinity-saas",
    hash: "f3d8a04",
    branch: "main",
    shortLabel: "Staffinity · SaaS",
    period: "Jul 2024 – Present",
    title: "Software Developer — Data Visualization SaaS",
    org: "Staffinity Technologies GmbH",
    location: "Bengaluru, India",
    summary:
      "Built low-latency FastAPI & PostgreSQL APIs serving 5,000+ active users with OAuth 2.0 / JWT security and mentored peers through rigorous code reviews.",
    highlights: [
      "Built REST APIs using FastAPI and PostgreSQL for a Data Visualization SaaS serving 5,000+ active users with minimal latency",
      "Implemented secure authentication and authorization using JWT tokens and OAuth 2.0 across endpoints, ensuring 99.9% uptime",
      "Conducted rigorous code reviews and managed pull requests, mentoring peers on engineering best practices",
    ],
    metrics: [
      { value: "5,000+", label: "Active SaaS users" },
      { value: "99.9%", label: "API uptime SLA" },
    ],
    stack: ["FastAPI", "PostgreSQL", "OAuth 2.0", "JWT", "Pytest", "React.js"],
  },
  {
    id: "westack-lead",
    hash: "e91c6b2",
    branch: "lead/gitops",
    shortLabel: "WeStack · Lead",
    period: "Jul 2024 – Present",
    title: "Lead Developer — WeStack Kubernetes GitOps",
    org: "Staffinity Technologies GmbH",
    location: "Rust + Kubernetes",
    summary:
      "Led development of WeStack, a multi-tenant Kubernetes GitOps platform powered by a high-performance Rust (gRPC) backend, Keycloak JWT, OPA RBAC, Argo CD, and Helm.",
    highlights: [
      "Architected a high-performance Rust backend using Tonic (gRPC) with Keycloak JWT validation and OPA-driven RBAC",
      "Automated multi-tenant cluster and application provisioning via Argo CD and Helm",
      "Cut environment provisioning time from hours to minutes with declarative GitOps workflows",
    ],
    metrics: [
      { value: "hrs → min", label: "Provisioning time" },
      { value: "Rust gRPC", label: "Tonic control plane" },
      { value: "OPA + JWT", label: "Zero-trust RBAC" },
    ],
    stack: ["Rust", "Tonic (gRPC)", "Kubernetes", "Argo CD", "Helm", "Keycloak", "OPA"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    hash: "e91c6b2",
    slug: "westack",
    title: "WeStack — Kubernetes GitOps Platform",
    context: "Staffinity Technologies GmbH · Lead Developer",
    tagline: "Multi-tenant Kubernetes provisioning cut from hours to minutes.",
    description:
      "A declarative GitOps control plane featuring a high-performance Rust (Tonic gRPC) backend, Keycloak JWT authentication, Open Policy Agent (OPA) RBAC enforcement, and automated Helm + Argo CD cluster deployments.",
    impact: [
      "Reduced multi-tenant provisioning time from hours to minutes",
      "Enforced fine-grained policy checks via Keycloak JWT + OPA RBAC",
      "Eliminated manual cluster drift using GitOps sync with Argo CD & Helm",
    ],
    stack: ["Rust", "Tonic", "gRPC", "Kubernetes", "Argo CD", "Helm", "Keycloak", "OPA"],
    featured: true,
  },
  {
    hash: "f3d8a04",
    slug: "data-viz-saas",
    title: "High-Throughput Data Visualization SaaS API",
    context: "Staffinity Technologies GmbH · Software Developer",
    tagline: "Low-latency FastAPI + PostgreSQL backend serving 5,000+ active users.",
    description:
      "Production REST API layer backing a multi-user analytics & visualization platform, hardened with OAuth 2.0 and JWT token verification and tuned PostgreSQL queries.",
    impact: [
      "Serves 5,000+ active users with minimal query latency",
      "Maintains 99.9% uptime across authenticated API endpoints",
      "Enforces OAuth 2.0 & JWT authorization across multi-tenant boundaries",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "OAuth 2.0", "JWT", "Pytest"],
    featured: true,
  },
  {
    hash: "8b2d7e1",
    slug: "async-log-pipeline",
    title: "Real-Time ZeroMQ Log & Telemetry Pipeline",
    context: "Bizdata Inc · Associate Software Engineer",
    tagline: "40% lower log delivery latency & 25% higher message throughput.",
    description:
      "Asynchronous backend services and WebSocket streaming APIs engineered with FastAPI and ZeroMQ to ingest, process, and stream high-volume SaaS telemetry with MySQL persistence.",
    impact: [
      "Reduced end-to-end log delivery latency by 40%",
      "Improved asynchronous message throughput by 25%",
      "Sustained 99% reliability score while cutting customer-reported bugs",
    ],
    stack: ["Python", "FastAPI", "ZeroMQ", "WebSockets", "MySQL"],
    featured: false,
  },
  {
    hash: "4a9c310",
    slug: "notebook-llm",
    title: "Notebook LLM — RAG Document Assistant",
    context: "Personal AI Engineering Project",
    tagline: "Context-aware querying & summarization over complex documents.",
    description:
      "AI-powered knowledge engine utilizing Retrieval-Augmented Generation (RAG) and the OpenAI API to index dense documents, retrieve relevant passages, and generate grounded summaries.",
    impact: [
      "Semantic retrieval pipeline grounds answers in source document chunks",
      "Supports multi-document contextual Q&A and structured summarization",
    ],
    stack: ["Python", "OpenAI API", "RAG", "Vector Search", "FastAPI"],
    repoUrl: "https://github.com/AnkurPath/notebook",
    featured: true,
  },
  {
    hash: "7e5b12d",
    slug: "self-consistency-engine",
    title: "Self-Consistency Answer Engine",
    context: "Personal AI Engineering Project",
    tagline: "Multi-path reasoning aggregation for reliable LLM outputs.",
    description:
      "Advanced AI query engine implementing self-consistency prompting techniques—sampling diverse reasoning chains and selecting consensus answers to improve factual accuracy and reliability.",
    impact: [
      "Improves reasoning robustness on ambiguous or multi-step queries",
      "Reduces variance compared to single-pass greedy LLM decoding",
    ],
    stack: ["Python", "OpenAI API", "Self-Consistency", "LLM Eval"],
    repoUrl: "https://github.com/AnkurPath/self-consistency-answer-engine",
    featured: false,
  },
  {
    hash: "a3fe44a",
    slug: "btools",
    title: "btools — Client-Side Browser Utilities",
    context: "Open Source · React 19 + TypeScript + Vite",
    tagline: "100% client-side CSV/TSV reader, Markdown viewer, JSON formatter & Diff suite.",
    description:
      "Fast, zero-upload developer utilities running entirely in the browser. Includes global drag-and-drop file routing, Cmd/Ctrl+K quick switcher, hash-based navigation, and persisted light/dark themes.",
    impact: [
      "CSV & TSV Reader with inline cell editing, multi-column filtering, numeric sorting, column pinning, and CSV/JSON export",
      "Markdown Viewer with split/preview/editor modes, GFM, syntax highlighting, anchor TOC, HTML export & print-to-PDF",
      "JSON Formatter (tree view + JSONPath copy + recursive sort) and Split/Unified Diff Viewer with .patch download",
    ],
    stack: ["TypeScript", "React 19", "Vite 6", "Tailwind CSS v4", "Vitest"],
    repoUrl: "https://github.com/AnkurPath/btools",
    liveUrl: "https://btools-ankur.vercel.app",
    featured: true,
  },
];

export const GITOPS_PIPELINE = [
  {
    hash: "a1c09e1",
    step: "Declare",
    detail: "Tenant manifest committed to Git with Helm chart values and target namespace specs.",
  },
  {
    hash: "b4f82d0",
    step: "Authenticate",
    detail: "Keycloak issues signed JWT tokens verified at the Rust gRPC API boundary.",
  },
  {
    hash: "c93e11a",
    step: "Authorize",
    detail: "OPA evaluates RBAC policies against tenant claims before any cluster mutation.",
  },
  {
    hash: "d08b54c",
    step: "Orchestrate",
    detail: "Rust (Tonic) control plane reconciles state and triggers Argo CD sync hooks.",
  },
  {
    hash: "e72a43f",
    step: "Deploy",
    detail: "Argo CD renders Helm templates and rolls out isolated workloads to Kubernetes.",
  },
  {
    hash: "f51d890",
    step: "Verified",
    detail: "Multi-tenant environment live in minutes instead of hours with 99.9% reliability.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    tag: "core",
    items: [
      { name: "Python", detail: "Async services, FastAPI, AI/RAG pipelines, Pytest" },
      { name: "Rust", detail: "High-performance gRPC microservices with Tonic" },
      { name: "SQL", detail: "Relational modeling, query tuning, PostgreSQL & MySQL" },
      { name: "TypeScript", detail: "Type-safe full-stack web apps with React & Next.js" },
    ],
  },
  {
    category: "Frameworks & Messaging",
    tag: "runtime",
    items: [
      { name: "FastAPI", detail: "REST & WebSocket APIs serving 5,000+ active users" },
      { name: "Tonic (gRPC)", detail: "Low-latency typed RPC control plane in Rust" },
      { name: "ZeroMQ", detail: "Async message queues (-40% latency, +25% throughput)" },
      { name: "React.js / Next.js", detail: "Interactive SaaS frontends & SSR apps" },
      { name: "Pytest", detail: "Automated unit & integration test suites" },
    ],
  },
  {
    category: "Cloud, DevOps & GitOps",
    tag: "infra",
    items: [
      { name: "Kubernetes", detail: "Multi-tenant cluster workloads & isolation" },
      { name: "Argo CD & Helm", detail: "Automated declarative GitOps deployments" },
      { name: "Docker & CI/CD", detail: "Containerized builds & automated release gates" },
      { name: "AWS & Git", detail: "Cloud infrastructure & disciplined PR/code review flows" },
    ],
  },
  {
    category: "Databases & Security",
    tag: "data + sec",
    items: [
      { name: "PostgreSQL & MySQL", detail: "High-reliability relational storage" },
      { name: "Redis & MongoDB", detail: "Caching, low-latency state & document stores" },
      { name: "OAuth 2.0 & JWT", detail: "Keycloak token auth across APIs (99.9% uptime)" },
      { name: "OPA RBAC", detail: "Policy-driven authorization for multi-tenant clusters" },
    ],
  },
];
