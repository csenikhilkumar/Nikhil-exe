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
      "Completed Full Stack Web Development certification with Seldom India (2023) and built end-to-end applications using React.js, Next.js, TypeScript, Node.js, and Express.js.",
      "Served as Full Stack Developer Trainee at Seldom India, Jaipur (Remote, June 2024), deploying a RESTful automation tool for 200+ active users with 95% uptime.",
      "Applied across practical projects including AI Job Interview Helper, Paytm-Project, AI Mental Health Detector, and AI Career Roadmap Generator.",
    ],
    focusAreas: ["React.js", "Next.js", "TypeScript", "Node.js", "REST APIs"],
    relatedWindow: "projects",
  },
  {
    id: "backend",
    index: "02",
    title: "BACKEND ENGINEERING",
    summary:
      "Learning architecture, authentication, databases, and distributed systems.",
    details: [
      "Integrated MongoDB and PostgreSQL (with Prisma ORM) for persistent storage, real-time notifications, and validated transaction APIs.",
      "Implemented JWT authentication, role-based authorization, and MVC architecture refactoring (reducing average execution time by 20% during Seldom India traineeship).",
      "Exploring asynchronous event streaming with Apache Kafka and caching with Redis.",
    ],
    focusAreas: [
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "Redis",
      "JWT Auth",
      "Apache Kafka",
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
      "Working with Linux, Git/GitHub workflows, TurboRepo monorepos, CI/CD pipelines, and Docker containerization.",
      "Studying Nginx reverse proxying, AWS primitives, and Kubernetes orchestration concepts.",
      "Experienced with observability tooling including Prometheus, Grafana, and Loki for application monitoring and log management.",
    ],
    focusAreas: [
      "Linux",
      "Docker",
      "CI/CD",
      "TurboRepo",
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
      "Pursuing B.Tech in Computer Science and Engineering at Sobhasaria Group of Institutions, Sikar (Bikaner Technical University, expected June 2026).",
      "Building, testing, and refining full-stack software projects from end to end.",
      "Actively seeking Full Stack / Software Development opportunities to contribute clean, maintainable, and performance-optimized code.",
    ],
    focusAreas: [
      "B.Tech CSE",
      "Real-World Projects",
      "Full Stack Developer Roles",
    ],
    relatedWindow: "about",
  },
];
