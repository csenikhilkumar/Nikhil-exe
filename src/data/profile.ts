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
      institution: string;
    };
    careerStatus: string;
  };
  links: {
    github: string;
    linkedin: string | null;
    email: string | null;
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
  availability: "SEEKING SOFTWARE DEVELOPMENT ROLES",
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
      institution: "Bikaner Technical University",
    },
    careerStatus: "Seeking software development opportunities.",
  },
  links: {
    github: "https://github.com/csenikhilkumar",
    // Set to your full LinkedIn URL when ready (e.g. "https://linkedin.com/in/your-handle")
    linkedin: null,
    // Set to your public contact email when ready (e.g. "you@example.com")
    email: null,
  },
  resume: {
    // Place your PDF in /public/resume.pdf and set this to "/resume.pdf"
    pdfPath: null,
    expectedPublicPath: "public/resume.pdf",
    lastUpdated: null,
  },
  bootSequence: [
    "INITIALIZING PERSONAL ENVIRONMENT...",
    "LOADING ENGINEERING PROFILE...",
    "LOADING PROJECTS...",
    "SYSTEM READY.",
  ],
};
