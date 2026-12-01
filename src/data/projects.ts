export type ProjectStatus = "ACTIVE BUILD" | "COMPLETED" | "UPCOMING";

export interface ArchitectureLayer {
  layer: string;
  components: string[];
  responsibility: string;
}

export interface ProjectScreenshot {
  caption: string;
  src: string;
}

export interface ProjectEntry {
  id: string;
  code: string;
  filename: string;
  name: string;
  status: ProjectStatus;
  timeline?: string;
  summary: string;
  description: string;
  problemSolved: string | null;
  architecture: ArchitectureLayer[];
  stack: string[];
  features: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  screenshots: ProjectScreenshot[];
  upcomingNote?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: "ai-interview-assistant",
    code: "PRJ-01",
    filename: "ai-interview-helper.proj",
    name: "AI Job Interview Helper (AI Interview Assistant)",
    status: "COMPLETED",
    timeline: "August 2025",
    summary:
      "AI-powered interview preparation platform for generating personalized technical questions and delivering real-time feedback.",
    description:
      "An AI-powered interview preparation platform designed to help developers practice interviews, answer technical questions, and receive actionable feedback.",
    problemSolved:
      "Developers preparing for technical interviews often lack immediate, structured feedback on how clearly they explain concepts and edge cases. Integrating the Google Gemini API generates personalized interview questions with real-time AI feedback and conversational practice.",
    architecture: [
      {
        layer: "CLIENT LAYER",
        components: ["React.js", "Role-Based Dashboards"],
        responsibility:
          "Interactive interview session workspace, conversational AI assistant UI, and feedback review dashboards.",
      },
      {
        layer: "API & AUTHENTICATION",
        components: ["Node.js", "Express.js", "JWT"],
        responsibility:
          "JWT-secured REST API endpoints for user sessions, role-based access, and Google Gemini API orchestration.",
      },
      {
        layer: "AI & RELATIONAL PERSISTENCE",
        components: ["Google Gemini API", "PostgreSQL", "Prisma ORM"],
        responsibility:
          "Dynamic interview question generation and real-time evaluation backed by relational persistence via Prisma ORM.",
      },
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Google Gemini API",
      "JWT",
    ],
    features: [
      "Dynamic personalized interview question generation via Google Gemini API",
      "Real-time actionable AI feedback and conversational AI assistant",
      "JWT authentication and role-based dashboards",
      "Relational data management with PostgreSQL and Prisma ORM",
    ],
    githubUrl: "https://github.com/csenikhilkumar/job-interview-helper",
    liveUrl: null,
    screenshots: [],
  },
  {
    id: "paytm-project",
    code: "PRJ-02",
    filename: "paytm-project.proj",
    name: "Paytm-Project | Full Stack Payment Web App",
    status: "COMPLETED",
    timeline: "June 2025",
    summary:
      "End-to-end payment platform with TypeScript React frontend, Express backend, JWT auth, and dual database persistence.",
    description:
      "An end-to-end full stack payment web application featuring JWT authentication, role-based authorization, validated transaction APIs, and automated setup documentation.",
    problemSolved:
      "Demonstrates reliable financial-style state transitions, strict payload validation, and clean separation between authentication, account records, and transaction history across relational and document stores.",
    architecture: [
      {
        layer: "CLIENT LAYER",
        components: ["React.js", "TypeScript"],
        responsibility:
          "Type-safe payment dashboard, balance views, transfer workflows, and transaction history UI.",
      },
      {
        layer: "API & SECURITY",
        components: ["Node.js", "Express.js", "TypeScript", "JWT"],
        responsibility:
          "RESTful APIs with request validation, JWT authentication, and role-based authorization middleware.",
      },
      {
        layer: "PERSISTENCE LAYER",
        components: ["PostgreSQL", "MongoDB"],
        responsibility:
          "Stores user accounts, payment records, and transaction histories with automated setup scripts.",
      },
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "REST API",
      "JWT",
    ],
    features: [
      "React.js + TypeScript frontend paired with Express.js + TypeScript backend",
      "Secure JWT authentication and role-based authorization",
      "Validated RESTful APIs persisting accounts, payments, and transaction history",
      "Technical documentation and automated setup scripts for faster onboarding",
    ],
    githubUrl: "https://github.com/csenikhilkumar/paytm-project",
    liveUrl: null,
    screenshots: [],
  },
  {
    id: "ai-mental-health-detector",
    code: "PRJ-03",
    filename: "ai-mental-health-detector.proj",
    name: "AI Mental Health Detector",
    status: "COMPLETED",
    timeline: "July 2025",
    summary:
      "TurboRepo monorepo journaling and mood analysis platform powered by OpenAI API sentiment analysis.",
    description:
      "A full stack journaling and mood analysis platform architected inside a TurboRepo monorepo with OpenAI-powered sentiment analysis, visualization dashboards, and privacy-focused JWT auth.",
    problemSolved:
      "Provides users a private space to log daily reflections while surfacing mood patterns and sentiment insights through structured visualization dashboards.",
    architecture: [
      {
        layer: "MONOREPO & CLIENT",
        components: ["TurboRepo", "React.js", "Data Visualization"],
        responsibility:
          "Shared monorepo workspace hosting interactive journaling flows and mood trend dashboards.",
      },
      {
        layer: "API & PRIVACY LAYER",
        components: ["Node.js", "Express.js", "JWT"],
        responsibility:
          "Privacy-focused JWT authentication and secure user-scoped API endpoints.",
      },
      {
        layer: "NLP & DATABASE",
        components: ["OpenAI API", "PostgreSQL"],
        responsibility:
          "Real-time sentiment analysis, mood detection, and relational entry storage.",
      },
    ],
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "OpenAI API",
      "TurboRepo",
      "JWT",
    ],
    features: [
      "TurboRepo monorepo architecture for full stack workspace organization",
      "Real-time sentiment analysis and mood detection via OpenAI API",
      "Interactive data visualization dashboards for mood trends",
      "Privacy-focused JWT authentication for personalized user data",
    ],
    githubUrl: "https://github.com/csenikhilkumar/mental-health-detecter",
    liveUrl: null,
    screenshots: [],
  },
  {
    id: "ai-career-roadmap-generator",
    code: "PRJ-04",
    filename: "ai-career-roadmap.proj",
    name: "AI Career Roadmap Generator",
    status: "ACTIVE BUILD",
    summary:
      "Skill and interest analysis engine generating personalized career tracks and structured learning roadmaps.",
    description:
      "An application that analyzes user skills and interests to generate career recommendations and personalized learning roadmaps.",
    problemSolved:
      "Self-taught developers and students frequently struggle to connect their current skills with clear next steps. The application turns unstructured skill and interest inputs into tailored, step-by-step learning paths persisted in a relational schema.",
    architecture: [
      {
        layer: "CLIENT LAYER",
        components: ["React"],
        responsibility:
          "Skill & interest intake workflow, career path comparison, and structured roadmap progression UI.",
      },
      {
        layer: "APPLICATION SERVER",
        components: ["Node.js", "Gemini API"],
        responsibility:
          "Processes user skill profiles, generates tailored career recommendations, and formats milestone trees.",
      },
      {
        layer: "RELATIONAL DATA LAYER",
        components: ["PostgreSQL", "Prisma"],
        responsibility:
          "Type-safe ORM queries and relational persistence for user profiles, generated roadmaps, and learning stages.",
      },
    ],
    stack: ["React", "Node.js", "PostgreSQL", "Prisma", "Gemini API"],
    features: [
      "Analysis of user skills and engineering interests",
      "Personalized career path recommendations",
      "Generated step-by-step learning roadmaps via Gemini API",
      "Relational persistence powered by PostgreSQL and Prisma ORM",
    ],
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
  },
  {
    id: "solana-web3-project",
    code: "PRJ-05",
    filename: "solana-web3-upcoming.proj",
    name: "Solana / Web3 Project",
    status: "UPCOMING",
    summary:
      "Reserved workspace slot for an upcoming Solana and Web3 engineering build.",
    description:
      "Upcoming project slot in the Solana / Web3 ecosystem. Specifications, architecture, and repository details will be populated here once the build is complete.",
    problemSolved: null,
    architecture: [],
    stack: ["Solana", "Web3.js", "Anchor", "Cryptography"],
    features: [],
    githubUrl: null,
    liveUrl: null,
    screenshots: [],
    upcomingNote:
      "Currently exploring Solana, Web3.js, Anchor, and cryptography fundamentals. Edit src/data/projects.ts when this project is ready to publish.",
  },
];
