export interface CaseStudy {
  id: string;
  shortTitle: string;
  title: string;
  summary: string;
  modalSummary: string;
  highlights: string[];
  stack: string;
  focusArea: string;
  kind: "selected" | "archive";
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  summary: string;
  period: string;
  location: string;
  current?: boolean;
}

export interface EducationItem {
  degree: string;
  meta: string;
}

export interface StackCategory {
  title: string;
  items: string;
}

export const PROFILE = {
  handle: "wasif23ahad",
  name: "Mohammad Wasif Ahad",
  title: "AI Engineer",
  headline:
    "AI Engineer building production LLM systems, agentic workflows, and security-first backends.",
  bio: "2+ years of engineering experience across enterprise RAG, agent evaluation, and distributed telemetry. Currently an M.Sc. CSE candidate at BRAC University focused on reliable retrieval and policy-enforced tool execution.",
  roleLabel: "AI Engineer @ SimpliDigify",
  location: "Dhaka, Bangladesh (GMT+6)",
  focus: "Agentic Systems · Eval · Security",
  email: "wasifahad300@gmail.com",
  phone: "+8801973116555",
  githubUrl: "https://github.com/wasif23ahad",
  linkedinUrl: "https://www.linkedin.com/in/wasifahad/",
  resumePdfUrl: "/Resume/MohammadWasifAhad_Resume.pdf",
  resumeFileName: "MohammadWasifAhad_Resume.pdf",
  copyright: "© 2026 Mohammad Wasif Ahad",
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "agentguard",
    shortTitle: "AgentGuard",
    title: "AgentGuard — Secure Agent Execution & Policy Gateway",
    summary:
      "Policy-enforced MCP gateway with deterministic guardrails and a 300-case adversarial vs benign evaluation suite.",
    modalSummary:
      "Intercepts tool calls across Model Context Protocol (MCP) servers with deterministic RBAC, argument schema validation, and prompt-injection filtering before execution.",
    highlights: [
      "Evaluated against a 300-case adversarial vs. benign test suite measuring false-block rate and policy bypass resilience.",
      "Streams structured execution spans and policy decisions to PostgreSQL and OpenTelemetry collectors.",
    ],
    stack: "Python · FastAPI · LangGraph · MCP · PostgreSQL · OpenTelemetry",
    focusArea: "Agent Security",
    kind: "selected",
  },
  {
    id: "evalflow",
    shortTitle: "EvalFlow",
    title: "EvalFlow — LLM & Agent Evaluation Platform",
    summary:
      "Dataset versioning, trace replay, automated CI regression gates, and groundedness/cost telemetry.",
    modalSummary:
      "Automated evaluation harness for multi-step agent trajectories, combining versioned golden datasets with deterministic trace replay.",
    highlights: [
      "Enforces CI/CD merge gates on groundedness, tool-selection accuracy, and token cost budgets.",
      "Integrates Langfuse trace ingestion with DeepEval scoring pipelines.",
    ],
    stack: "Python · FastAPI · React · Langfuse · DeepEval · PostgreSQL · Docker",
    focusArea: "Evaluation Infrastructure",
    kind: "selected",
  },
  {
    id: "citeops",
    shortTitle: "CiteOps",
    title: "CiteOps — Multi-Tenant Citation-Locked Enterprise RAG",
    summary:
      "Citation-locked multi-tenant RAG with PostgreSQL 17 RLS, single-CTE hybrid retrieval, calibrated ONNX reranking, and generation-versioned semantic caching.",
    modalSummary:
      "Multi-tenant Tier-2 support and security compliance knowledge engine built around Hexagonal Architecture, database-enforced PostgreSQL 17 Row-Level Security, and deterministic post-generation citation verification.",
    highlights: [
      "Enforces 0.0% cross-tenant leakage (0/50 golden probes) via forced PostgreSQL 17 RLS (NOBYPASSRLS) and tenant- & version-scoped Redis cache keys.",
      "Achieves 0.9750 Context Recall@5 across 50 golden queries using single-CTE pgvector HNSW + dual-dictionary tsvector RRF, calibrated ONNX reranking, and dual-gate abstention (100% abstention accuracy).",
      "Delivers 1.0 ms p50 / 2.0 ms p95 warm L1/L2 semantic cache hits (vs. 2,463 ms cold RAG) with O(1) corpus-version invalidation, DeepEval CI/CD quality gates, and Langfuse OTel tracing.",
    ],
    stack:
      "Python · FastAPI · Next.js · PostgreSQL 17 · pgvector · Redis · ONNX · DeepEval · Langfuse",
    focusArea: "Enterprise RAG",
    kind: "selected",
    liveUrl: "https://citeops.vercel.app",
    githubUrl: "https://github.com/wasif23ahad/CiteOps",
  },
  {
    id: "shohojflow",
    shortTitle: "ShohojFlow ERP",
    title: "ShohojFlow ERP — Manufacturing Data & ERP Architecture",
    summary:
      "Normalized relational schema covering production orders, procurement, WIP tracking, QC, and immutable audit trails.",
    modalSummary:
      "End-to-end relational data model and backend services built for garment and discrete manufacturing operations.",
    highlights: [
      "Models production orders, supplier procurement, work-in-progress (WIP) checkpoints, QC inspections, and immutable audit trails.",
      "Redis-backed job queues and MinIO object storage for compliance attachments.",
    ],
    stack: "TypeScript · PostgreSQL · NestJS · Redis · MinIO · Docker",
    focusArea: "Backend Architecture",
    kind: "selected",
  },
  {
    id: "rag-pipeline",
    shortTitle: "RAG Document Pipeline",
    title: "RAG Document Pipeline — Semantic Retrieval System",
    summary:
      "Structure-aware document chunking, FAISS vector indexing, and low-latency LangChain retrieval API.",
    modalSummary:
      "High-throughput semantic ingestion and retrieval API engineered for dense technical documentation.",
    highlights: [
      "Structure-aware chunking preserving section hierarchy and metadata filters.",
      "FAISS vector indexing paired with a FastAPI + LangChain retrieval endpoint.",
    ],
    stack: "Python · LangChain · FAISS · FastAPI",
    focusArea: "Retrieval Systems",
    kind: "selected",
    liveUrl: "https://rag-chatbot-frontend-6dv6.onrender.com/",
    githubUrl: "https://github.com/wasif23ahad/ai-rag-chatbot-pdf",
  },
];

export const ARCHIVE_PROJECTS: CaseStudy[] = [
  {
    id: "planora",
    shortTitle: "Planora",
    title: "Planora — Full-Stack Events Platform",
    summary: "Event discovery, RBAC workflows & real-time ticketing",
    modalSummary:
      "Full-stack event management ecosystem allowing users to discover, join, and pay for public or private events with dedicated User, Owner, and Admin moderation workflows.",
    highlights: [
      "Implemented JWT + Google OAuth 2.0 authentication with strict Role-Based Access Control across User, Owner, and Admin tiers.",
      "Integrated SSLCommerz real-time checkout and redirect verification flows with synchronized payment and participant approval states.",
    ],
    stack: "Next.js · Express.js · Tailwind CSS · Google OAuth · SSLCommerz",
    focusArea: "Full-Stack Web",
    kind: "archive",
    liveUrl: "https://planora-frontend-green.vercel.app",
    githubUrl: "https://github.com/wasif23ahad/planora-frontend",
  },
  {
    id: "foodhub",
    shortTitle: "FoodHub",
    title: "FoodHub — Multi-Role Food Ordering Platform",
    summary: "Multi-vendor ordering, persistent cart & scoped dashboards",
    modalSummary:
      "Multi-role food ordering platform connecting local food providers and customers with dietary-filtered meal browsing, persistent cart state, and role-scoped dashboards.",
    highlights: [
      "Coordinated a multi-role order state machine across Customer, Provider, and Admin surfaces with TanStack Query and Zustand.",
      "Configured cross-domain Better-Auth session cookies and relational lifecycle modeling with Prisma over PostgreSQL.",
    ],
    stack: "Next.js · Prisma · PostgreSQL · Better-Auth · Zustand",
    focusArea: "Full-Stack Web",
    kind: "archive",
    liveUrl: "https://foodhub-frontend-sand.vercel.app/",
    githubUrl: "https://github.com/wasif23ahad/foodHub-frontend",
  },
  {
    id: "parksmart",
    shortTitle: "ParkSmart",
    title: "ParkSmart — IoT + AI Real-Time Parking Telemetry",
    summary: "Real-time occupancy ingestion, alerts & sensor health scoring",
    modalSummary:
      "Full-stack IoT telemetry platform ingesting live occupancy signals from parking-spot devices to run threshold alerting, telemetry validation, and sensor degradation health scoring.",
    highlights: [
      "Built filtering and validation pipelines for noisy, intermittent MQTT sensor payloads to prevent false occupancy alerts.",
      "Designed responsive Django REST + PostgreSQL query patterns powering real-time dashboard monitoring and sensor health metrics.",
    ],
    stack: "React · TypeScript · Django · DRF · PostgreSQL · MQTT",
    focusArea: "IoT & Telemetry",
    kind: "archive",
    githubUrl: "https://github.com/wasif23ahad/smart-parking-system-fullstack",
  },
];

export const ALL_CASE_STUDIES: CaseStudy[] = [
  ...CASE_STUDIES,
  ...ARCHIVE_PROJECTS,
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "AI Engineer",
    company: "SimpliDigify",
    summary:
      "250K+ doc permission-aware RAG, stateful MCP agents, AWS EKS/Terraform, mentoring 2 engineers.",
    period: "Jun 2026 – Present",
    location: "Dhaka",
    current: true,
  },
  {
    role: "AI & Agentic Systems Engineer",
    company: "Quanteron",
    summary:
      "50K+ Ethereum PoS validator pipelines, RL trust scoring, immutable PostgreSQL telemetry.",
    period: "Jul 2025 – Jun 2026",
    location: "Dhaka",
  },
  {
    role: "Jr. Machine Learning Engineer",
    company: "Bondstein Technologies Limited",
    summary: "YOLO dataset pipelines, IoT edge deployment.",
    period: "Jul 2024 – Nov 2024",
    location: "Dhaka",
  },
  {
    role: "ML Engineer Intern",
    company: "Bondstein Technologies Limited",
    summary: "CV annotation, synthetic audio/media generation.",
    period: "Apr 2024 – Jul 2024",
    location: "Dhaka",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc. CSE, BRAC University",
    meta: "2025–Present · CGPA 3.45/4.00",
  },
  {
    degree: "B.Sc. EEE, AUST",
    meta: "2019–2023",
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "AI & LLM Engineering",
    items:
      "LangGraph · MCP · LangChain · Permission-Aware RAG · FAISS · PyTorch · YOLO · RL Trust Scoring",
  },
  {
    title: "Evaluation & Security",
    items:
      "DeepEval · Langfuse · OpenTelemetry · Adversarial Red-Teaming · Policy Gateways · Trace Replay · CI Gates",
  },
  {
    title: "Infra & Backend",
    items:
      "Python · FastAPI · TypeScript · NestJS · PostgreSQL · Redis · MinIO · Docker · AWS EKS · Terraform",
  },
];
