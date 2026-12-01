export type ProjectStatus = "ACTIVE BUILD" | "UPCOMING";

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
    filename: "ai-interview-assistant.proj",
    name: "AI Interview Assistant",
    status: "ACTIVE BUILD",
    summary:
      "AI-powered interview preparation platform for practicing technical interviews with structured feedback.",
    description:
      "An AI-powered interview preparation platform designed to help developers practice interviews, answer technical questions, and receive actionable feedback.",
    problemSolved:
      "Developers preparing for technical interviews often lack immediate, structured feedback on how clearly they explain concepts and edge cases. This platform simulates interactive interview Q&A sessions and evaluates responses into clear improvement areas.",
    architecture: [
      {
        layer: "CLIENT LAYER",
        components: ["React", "TypeScript"],
        responsibility:
          "Interactive interview session workspace, question prompts, response editor, and feedback breakdown view.",
      },
      {
        layer: "API & ORCHESTRATION",
        components: ["Node.js", "Express"],
        responsibility:
          "REST endpoints for session lifecycle, prompt construction, response validation, and Gemini API orchestration.",
      },
      {
        layer: "AI & PERSISTENCE",
        components: ["Gemini API", "MongoDB"],
        responsibility:
          "LLM-driven question generation and response evaluation paired with document storage for sessions and history.",
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Gemini API",
    ],
    features: [
      "Structured technical interview question sessions",
      "Actionable AI-generated feedback on developer responses",
      "Type-safe React + TypeScript frontend interface",
      "RESTful Node.js & Express backend API with MongoDB persistence",
    ],
    // Set to the specific repository URL when published (e.g. "https://github.com/csenikhilkumar/...")
    githubUrl: null,
    // Set to the live deployment URL when hosted
    liveUrl: null,
    // Add screenshot paths under /public/images/projects/... when ready
    screenshots: [],
  },
  {
    id: "ai-career-roadmap-generator",
    code: "PRJ-02",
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
    code: "PRJ-03",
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
