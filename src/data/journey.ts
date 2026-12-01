export interface JourneyEntry {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string[];
  focusAreas: string[];
  relatedWindow?: "projects" | "skills" | "about";
}

export const ENGINEERING_LOG: JourneyEntry[] = [
  {
    id: "fullstack",
    index: "01",
    title: "FULL-STACK DEVELOPMENT",
    summary: "Building web applications and APIs.",
    details: [
      "Building interactive browser interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
      "Connecting client applications to Node.js and Express REST APIs with clean request/response contracts.",
      "Applied across practical projects like AI Interview Assistant and AI Career Roadmap Generator.",
    ],
    focusAreas: ["React", "Next.js", "TypeScript", "Node.js", "REST APIs"],
    relatedWindow: "projects",
  },
  {
    id: "backend",
    index: "02",
    title: "BACKEND ENGINEERING",
    summary:
      "Learning architecture, authentication, databases, and distributed systems.",
    details: [
      "Working with both document (MongoDB) and relational (PostgreSQL + Prisma) data models.",
      "Studying authentication flows, Redis caching patterns, and service boundaries.",
      "Exploring asynchronous messaging with Kafka and microservice design trade-offs.",
    ],
    focusAreas: [
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Redis",
      "Authentication",
      "Kafka",
    ],
    relatedWindow: "skills",
  },
  {
    id: "infrastructure",
    index: "03",
    title: "INFRASTRUCTURE",
    summary:
      "Exploring Docker, Linux, cloud infrastructure, deployment, and monitoring.",
    details: [
      "Developing on Linux and containerizing applications with Docker.",
      "Studying Nginx reverse proxying, AWS primitives, and Kubernetes orchestration concepts.",
      "Exploring observability stacks including Prometheus, Grafana, and Loki.",
    ],
    focusAreas: [
      "Linux",
      "Docker",
      "Nginx",
      "AWS",
      "Kubernetes",
      "Prometheus / Grafana / Loki",
    ],
    relatedWindow: "skills",
  },
  {
    id: "web3",
    index: "04",
    title: "WEB3",
    summary:
      "Exploring Solana, blockchain, cryptography, and decentralized applications.",
    details: [
      "Studying blockchain fundamentals, cryptographic signatures, and Solana's account model.",
      "Learning Web3.js and Anchor to prepare an upcoming decentralized application build.",
    ],
    focusAreas: ["Solana", "Web3.js", "Anchor", "Cryptography"],
    relatedWindow: "projects",
  },
  {
    id: "current-mission",
    index: "05",
    title: "CURRENT MISSION",
    summary: "Build practical projects and become job-ready.",
    details: [
      "Completing B.Tech at Bikaner Technical University while sharpening system design and debugging skills.",
      "Building, testing, and refining real-world software projects from end to end.",
      "Actively seeking software development opportunities to contribute and grow as an engineer.",
    ],
    focusAreas: [
      "Real-World Projects",
      "Debugging & Deployment",
      "Software Engineering Roles",
    ],
    relatedWindow: "about",
  },
];
