export type SkillCategoryId =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "devops"
  | "observability"
  | "messaging"
  | "web3";

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  description: string;
  anchor: { x: number; y: number };
}

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  related: string[];
  usage: string;
  position: { x: number; y: number };
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Core programming languages across web, backend, and systems.",
    anchor: { x: 205, y: 24 },
  },
  {
    id: "frontend",
    label: "Frontend",
    description: "Component architecture, type-safe UI systems, and styling.",
    anchor: { x: 160, y: 108 },
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server-side APIs, auth flows, and service architecture.",
    anchor: { x: 475, y: 24 },
  },
  {
    id: "databases",
    label: "Databases",
    description: "Document, relational, ORM, and in-memory data stores.",
    anchor: { x: 705, y: 24 },
  },
  {
    id: "devops",
    label: "DevOps",
    description: "Linux environments, containers, reverse proxies, and cloud.",
    anchor: { x: 195, y: 248 },
  },
  {
    id: "observability",
    label: "Observability",
    description: "Metrics collection, dashboards, and centralized log inspection.",
    anchor: { x: 472, y: 248 },
  },
  {
    id: "messaging",
    label: "Messaging",
    description: "Event streaming and asynchronous message pipelines.",
    anchor: { x: 690, y: 215 },
  },
  {
    id: "web3",
    label: "Web3",
    description: "Solana ecosystem, client libraries, and cryptographic primitives.",
    anchor: { x: 665, y: 342 },
  },
];

export const SKILLS: SkillNode[] = [
  // Languages
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    related: ["typescript", "react", "nodejs"],
    usage:
      "Core ES6+ language across browser UIs, Node.js/Express backends, and Web3 scripting.",
    position: { x: 95, y: 52 },
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    related: ["javascript", "react", "nextjs", "nodejs", "prisma"],
    usage:
      "Used in Paytm-Project, Next.js apps, and Express APIs for strict contracts between UI state and backend payloads.",
    position: { x: 205, y: 52 },
  },
  {
    id: "rust",
    name: "Rust",
    category: "languages",
    related: ["solana", "anchor", "cryptography"],
    usage:
      "Exploring Rust for systems fundamentals and writing Solana programs with the Anchor framework.",
    position: { x: 315, y: 52 },
  },

  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    related: ["nextjs", "typescript", "javascript", "tailwindcss"],
    usage:
      "Used to build interactive interfaces across AI Job Interview Helper, Paytm-Project, AI Mental Health Detector, and AI Career Roadmap Generator.",
    position: { x: 105, y: 145 },
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    related: ["react", "typescript", "tailwindcss"],
    usage:
      "Used for modern full-stack React applications, App Router workflows, and this NIKHIL.EXE portfolio environment.",
    position: { x: 215, y: 145 },
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    related: ["react", "nextjs"],
    usage:
      "Used to craft structured design systems and responsive layouts quickly without bloated stylesheets.",
    position: { x: 160, y: 198 },
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    related: ["expressjs", "typescript", "javascript", "rest-apis"],
    usage:
      "Primary backend runtime across Seldom India automation tooling and full-stack personal projects.",
    position: { x: 425, y: 68 },
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    related: ["nodejs", "rest-apis", "authentication", "mongodb"],
    usage:
      "Used to structure REST routes, MVC architecture, validation middleware, and API handlers.",
    position: { x: 535, y: 68 },
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    related: ["nodejs", "expressjs", "authentication", "postgresql"],
    usage:
      "Designed and consumed JSON HTTP endpoints connecting React frontends with databases and AI APIs.",
    position: { x: 415, y: 132 },
  },
  {
    id: "authentication",
    name: "Authentication",
    category: "backend",
    related: ["expressjs", "rest-apis", "redis", "cryptography"],
    usage:
      "Implemented JWT authentication and role-based authorization across Paytm-Project, AI Job Interview Helper, and AI Mental Health Detector.",
    position: { x: 530, y: 132 },
  },
  {
    id: "microservices",
    name: "Microservices",
    category: "backend",
    related: ["nodejs", "kafka", "docker", "kubernetes"],
    usage:
      "Studying service decomposition, inter-service communication, and distributed system trade-offs.",
    position: { x: 472, y: 195 },
  },

  // Databases
  {
    id: "mongodb",
    name: "MongoDB",
    category: "databases",
    related: ["expressjs", "nodejs"],
    usage:
      "Used at Seldom India and in Paytm-Project for flexible document persistence and real-time notification data.",
    position: { x: 655, y: 68 },
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    related: ["prisma", "rest-apis"],
    usage:
      "Used across Seldom India, Paytm-Project, AI Mental Health Detector, and AI Job Interview Helper for relational modeling.",
    position: { x: 760, y: 72 },
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "databases",
    related: ["postgresql", "typescript", "nodejs"],
    usage:
      "Used alongside PostgreSQL in AI Job Interview Helper and AI Career Roadmap Generator for schema migrations and type-safe queries.",
    position: { x: 660, y: 142 },
  },
  {
    id: "redis",
    name: "Redis",
    category: "databases",
    related: ["authentication", "microservices", "nodejs"],
    usage:
      "Studied and practiced for caching, rate limiting, and fast ephemeral state management.",
    position: { x: 760, y: 150 },
  },

  // DevOps
  {
    id: "linux",
    name: "Linux",
    category: "devops",
    related: ["git", "docker", "nginx"],
    usage:
      "Daily development environment; comfortable with shell workflows, processes, permissions, and networking.",
    position: { x: 90, y: 295 },
  },
  {
    id: "git",
    name: "Git",
    category: "devops",
    related: ["github", "linux"],
    usage:
      "Used across all projects for version control, branching, and clean commit workflows.",
    position: { x: 195, y: 285 },
  },
  {
    id: "github",
    name: "GitHub",
    category: "devops",
    related: ["git"],
    usage:
      "Hosts repositories and collaborative source management under @csenikhilkumar.",
    position: { x: 300, y: 290 },
  },
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    related: ["linux", "nginx", "kubernetes", "microservices"],
    usage:
      "Explored containerizing backend services, databases, and reproducible local environments.",
    position: { x: 115, y: 365 },
  },
  {
    id: "aws",
    name: "AWS",
    category: "devops",
    related: ["linux", "docker", "nginx"],
    usage:
      "Exploring cloud compute, networking fundamentals, and deployment architectures.",
    position: { x: 225, y: 360 },
  },
  {
    id: "nginx",
    name: "Nginx",
    category: "devops",
    related: ["linux", "docker", "aws"],
    usage:
      "Studied reverse proxying, routing traffic to backend services, and static asset serving.",
    position: { x: 155, y: 435 },
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "devops",
    related: ["docker", "microservices", "prometheus"],
    usage:
      "Exploring container orchestration concepts, pods, services, and deployment manifests.",
    position: { x: 275, y: 425 },
  },

  // Observability
  {
    id: "prometheus",
    name: "Prometheus",
    category: "observability",
    related: ["grafana", "kubernetes", "loki"],
    usage:
      "Exploring time-series metrics scraping and service health instrumentation.",
    position: { x: 420, y: 305 },
  },
  {
    id: "grafana",
    name: "Grafana",
    category: "observability",
    related: ["prometheus", "loki"],
    usage:
      "Exploring metric visualization dashboards and alerting workflows alongside Prometheus and Loki.",
    position: { x: 525, y: 305 },
  },
  {
    id: "loki",
    name: "Loki",
    category: "observability",
    related: ["grafana", "prometheus"],
    usage:
      "Exploring log aggregation and querying structured application logs inside Grafana.",
    position: { x: 472, y: 375 },
  },

  // Messaging
  {
    id: "kafka",
    name: "Kafka",
    category: "messaging",
    related: ["microservices", "nodejs", "docker"],
    usage:
      "Learning event-driven architecture, topics, producers, consumers, and asynchronous pipelines.",
    position: { x: 690, y: 252 },
  },

  // Web3
  {
    id: "solana",
    name: "Solana",
    category: "web3",
    related: ["web3js", "anchor", "rust", "cryptography"],
    usage:
      "Exploring Solana account model, transactions, and preparing an upcoming Web3 project.",
    position: { x: 595, y: 392 },
  },
  {
    id: "web3js",
    name: "Web3.js",
    category: "web3",
    related: ["solana", "typescript", "anchor"],
    usage:
      "Studying client-side RPC calls, wallet interactions, and transaction construction.",
    position: { x: 715, y: 392 },
  },
  {
    id: "anchor",
    name: "Anchor",
    category: "web3",
    related: ["solana", "rust", "web3js"],
    usage:
      "Exploring Solana smart contract (program) structure in Rust, PDAs, and IDL generation.",
    position: { x: 735, y: 462 },
  },
  {
    id: "cryptography",
    name: "Cryptography",
    category: "web3",
    related: ["solana", "rust", "authentication"],
    usage:
      "Studying hashing, asymmetric keypairs, digital signatures, and verification fundamentals.",
    position: { x: 615, y: 462 },
  },
];
