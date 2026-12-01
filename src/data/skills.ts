export type SkillCategoryId =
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
    id: "frontend",
    label: "Frontend",
    description: "Component architecture, type-safe UI systems, and styling.",
    anchor: { x: 185, y: 120 },
  },
  {
    id: "backend",
    label: "Backend",
    description: "Server-side APIs, auth flows, and service architecture.",
    anchor: { x: 430, y: 125 },
  },
  {
    id: "databases",
    label: "Databases",
    description: "Document, relational, ORM, and in-memory data stores.",
    anchor: { x: 675, y: 145 },
  },
  {
    id: "devops",
    label: "DevOps",
    description: "Linux environments, containers, reverse proxies, and cloud.",
    anchor: { x: 220, y: 315 },
  },
  {
    id: "observability",
    label: "Observability",
    description: "Metrics collection, dashboards, and centralized log inspection.",
    anchor: { x: 470, y: 325 },
  },
  {
    id: "messaging",
    label: "Messaging",
    description: "Event streaming and asynchronous message pipelines.",
    anchor: { x: 650, y: 295 },
  },
  {
    id: "web3",
    label: "Web3",
    description: "Solana ecosystem, client libraries, and cryptographic primitives.",
    anchor: { x: 630, y: 430 },
  },
];

export const SKILLS: SkillNode[] = [
  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    related: ["nextjs", "typescript", "javascript", "tailwindcss"],
    usage:
      "Used to build interactive interfaces in AI Interview Assistant and AI Career Roadmap Generator.",
    position: { x: 110, y: 80 },
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    related: ["react", "typescript", "tailwindcss"],
    usage:
      "Used for modern full-stack React applications, routing, and this NIKHIL.EXE portfolio environment.",
    position: { x: 215, y: 65 },
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    related: ["react", "typescript", "nodejs"],
    usage:
      "Core language across browser UIs, Node.js runtime logic, and Web3 scripting.",
    position: { x: 95, y: 160 },
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    related: ["react", "nextjs", "nodejs", "prisma"],
    usage:
      "Used in AI Interview Assistant and web apps for strict contracts between UI state and API payloads.",
    position: { x: 215, y: 145 },
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    related: ["react", "nextjs"],
    usage:
      "Used to craft structured design systems and responsive layouts quickly without bloated stylesheets.",
    position: { x: 165, y: 210 },
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    related: ["expressjs", "typescript", "javascript", "rest-apis"],
    usage:
      "Primary backend runtime for AI Interview Assistant and AI Career Roadmap Generator.",
    position: { x: 375, y: 75 },
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    related: ["nodejs", "rest-apis", "authentication", "mongodb"],
    usage:
      "Used in AI Interview Assistant to structure REST routes, middleware, and API handlers.",
    position: { x: 485, y: 75 },
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "backend",
    related: ["nodejs", "expressjs", "authentication", "postgresql"],
    usage:
      "Designed and consumed JSON HTTP endpoints connecting React frontends with database and AI services.",
    position: { x: 365, y: 155 },
  },
  {
    id: "authentication",
    name: "Authentication",
    category: "backend",
    related: ["expressjs", "rest-apis", "redis", "cryptography"],
    usage:
      "Studied and implemented token/session workflows, access boundaries, and secure request handling.",
    position: { x: 475, y: 155 },
  },
  {
    id: "microservices",
    name: "Microservices",
    category: "backend",
    related: ["nodejs", "kafka", "docker", "kubernetes"],
    usage:
      "Studying service decomposition, inter-service communication, and distributed system trade-offs.",
    position: { x: 425, y: 225 },
  },

  // Databases
  {
    id: "mongodb",
    name: "MongoDB",
    category: "databases",
    related: ["expressjs", "nodejs"],
    usage:
      "Used in AI Interview Assistant to store flexible interview sessions, prompts, and feedback records.",
    position: { x: 610, y: 80 },
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "databases",
    related: ["prisma", "rest-apis"],
    usage:
      "Used in AI Career Roadmap Generator for structured relational modeling of skills and roadmaps.",
    position: { x: 725, y: 90 },
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "databases",
    related: ["postgresql", "typescript", "nodejs"],
    usage:
      "Used alongside PostgreSQL in AI Career Roadmap Generator for schema migrations and type-safe queries.",
    position: { x: 645, y: 165 },
  },
  {
    id: "redis",
    name: "Redis",
    category: "databases",
    related: ["authentication", "microservices", "nodejs"],
    usage:
      "Studied and practiced for caching, rate limiting, and fast ephemeral state management.",
    position: { x: 745, y: 185 },
  },

  // DevOps
  {
    id: "linux",
    name: "Linux",
    category: "devops",
    related: ["git", "docker", "nginx"],
    usage:
      "Daily development environment; comfortable with shell workflows, processes, permissions, and networking.",
    position: { x: 95, y: 295 },
  },
  {
    id: "git",
    name: "Git",
    category: "devops",
    related: ["github", "linux"],
    usage:
      "Used across all projects for version control, branching, and clean commit workflows.",
    position: { x: 185, y: 270 },
  },
  {
    id: "github",
    name: "GitHub",
    category: "devops",
    related: ["git"],
    usage:
      "Hosts repositories and collaborative source management under @csenikhilkumar.",
    position: { x: 275, y: 275 },
  },
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    related: ["linux", "nginx", "kubernetes", "microservices"],
    usage:
      "Explored containerizing backend services, databases, and reproducible local environments.",
    position: { x: 135, y: 370 },
  },
  {
    id: "aws",
    name: "AWS",
    category: "devops",
    related: ["linux", "docker", "nginx"],
    usage:
      "Exploring cloud compute, networking fundamentals, and deployment architectures.",
    position: { x: 235, y: 365 },
  },
  {
    id: "nginx",
    name: "Nginx",
    category: "devops",
    related: ["linux", "docker", "aws"],
    usage:
      "Studied reverse proxying, routing traffic to backend services, and static asset serving.",
    position: { x: 175, y: 440 },
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "devops",
    related: ["docker", "microservices", "prometheus"],
    usage:
      "Exploring container orchestration concepts, pods, services, and deployment manifests.",
    position: { x: 295, y: 425 },
  },

  // Observability
  {
    id: "prometheus",
    name: "Prometheus",
    category: "observability",
    related: ["grafana", "kubernetes", "loki"],
    usage:
      "Exploring time-series metrics scraping and service health instrumentation.",
    position: { x: 420, y: 315 },
  },
  {
    id: "grafana",
    name: "Grafana",
    category: "observability",
    related: ["prometheus", "loki"],
    usage:
      "Exploring metric visualization dashboards and alerting workflows alongside Prometheus and Loki.",
    position: { x: 515, y: 310 },
  },
  {
    id: "loki",
    name: "Loki",
    category: "observability",
    related: ["grafana", "prometheus"],
    usage:
      "Exploring log aggregation and querying structured application logs inside Grafana.",
    position: { x: 465, y: 385 },
  },

  // Messaging
  {
    id: "kafka",
    name: "Kafka",
    category: "messaging",
    related: ["microservices", "nodejs", "docker"],
    usage:
      "Learning event-driven architecture, topics, producers, consumers, and asynchronous pipelines.",
    position: { x: 645, y: 280 },
  },

  // Web3
  {
    id: "solana",
    name: "Solana",
    category: "web3",
    related: ["web3js", "anchor", "cryptography"],
    usage:
      "Exploring Solana account model, transactions, and preparing an upcoming Web3 project.",
    position: { x: 585, y: 445 },
  },
  {
    id: "web3js",
    name: "Web3.js",
    category: "web3",
    related: ["solana", "typescript", "anchor"],
    usage:
      "Studying client-side RPC calls, wallet interactions, and transaction construction.",
    position: { x: 685, y: 405 },
  },
  {
    id: "anchor",
    name: "Anchor",
    category: "web3",
    related: ["solana", "web3js"],
    usage:
      "Exploring Solana smart contract (program) structure, PDAs, and IDL generation.",
    position: { x: 745, y: 460 },
  },
  {
    id: "cryptography",
    name: "Cryptography",
    category: "web3",
    related: ["solana", "authentication"],
    usage:
      "Studying hashing, asymmetric keypairs, digital signatures, and verification fundamentals.",
    position: { x: 640, y: 495 },
  },
];
