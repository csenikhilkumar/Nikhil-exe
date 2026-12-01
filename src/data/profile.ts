export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProfileConfig {
  handle: string;
  name: string;
  role: string;
  tagline: string[];
  status: string;
  availability: string;
  location: string;
  timezone: string;
  version: string;
  photo: {
    src: string;
    alt: string;
  };
  about: {
    paragraphs: string[];
    education: {
      degree: string;
      field: string;
      institution: string;
      university: string;
      cgpa: string;
      expected: string;
      coursework: string[];
    };
    experience: ExperienceEntry[];
    certifications: {
      title: string;
      issuer: string;
      year: string;
    }[];
    careerStatus: string;
  };
  links: {
    github: string;
    linkedin: string | null;
    email: string | null;
    phone: string | null;
  };
  resume: {
    pdfPath: string | null;
    expectedPublicPath: string;
    lastUpdated: string | null;
  };
  bootSequence: string[];
}

export const PROFILE: ProfileConfig = {
  handle: "NIKHIL.EXE",
  name: "NIKHIL KUMAR",
  role: "SOFTWARE ENGINEER / DEVELOPER",
  tagline: [
    "Building digital products.",
    "Understanding systems.",
    "Solving problems.",
  ],
  status: "AVAILABLE FOR OPPORTUNITIES",
  availability: "SEEKING FULL STACK / SWE ROLES",
  location: "RAJASTHAN, INDIA",
  timezone: "Asia/Kolkata",
  version: "v1.0.0",
  photo: {
    src: "/images/nikhil.jpg",
    alt: "Portrait of Nikhil Kumar",
  },
  about: {
    paragraphs: [
      "I'm a software developer from Rajasthan, India, interested in building web applications, backend systems, and exploring Web3 technology.",
      "I enjoy solving problems, understanding how systems work internally, and learning through building practical projects.",
      "My goal is to become a strong engineer capable of building, debugging, and deploying real-world systems.",
    ],
    education: {
      degree: "B.Tech",
      field: "Computer Science and Engineering",
      institution: "Sobhasaria Group of Institutions, Sikar, Rajasthan",
      university: "Bikaner Technical University",
      cgpa: "7.20 / 10 (5th Semester)",
      expected: "Expected: June 2026",
      coursework: [
        "Data Structures",
        "Web Development",
        "Database Systems",
        "Cloud Computing",
        "Distributed Systems",
        "Algorithms",
      ],
    },
    experience: [
      {
        role: "Full Stack Developer Trainee",
        company: "Seldom India",
        location: "Jaipur (Remote)",
        period: "June 2024",
        highlights: [
          "Developed and deployed a Node.js and Express.js automation tool using RESTful API design, serving 200+ active users with 95% uptime and real-time responsiveness.",
          "Integrated MongoDB and PostgreSQL databases to handle persistent storage, real-time notifications, and automated reminders across the full stack application.",
          "Refactored codebase following MVC architecture principles, reducing average execution time by 20% and improving long-term code maintainability and scalability.",
        ],
      },
    ],
    certifications: [
      {
        title: "Full Stack Web Development",
        issuer: "Seldom India",
        year: "2023",
      },
    ],
    careerStatus: "Seeking software development opportunities.",
  },
  links: {
    github: "https://github.com/csenikhilkumar",
    linkedin: "https://www.linkedin.com/in/nikhil-kumar-21568a27b",
    email: "csenikhilkumar@gmail.com",
    phone: "+91-7737140277",
  },
  resume: {
    pdfPath: "/resume.pdf",
    expectedPublicPath: "public/resume.pdf",
    lastUpdated: "2025",
  },
  bootSequence: [
    "INITIALIZING PERSONAL ENVIRONMENT...",
    "LOADING ENGINEERING PROFILE...",
    "LOADING PROJECTS...",
    "SYSTEM READY.",
  ],
};
