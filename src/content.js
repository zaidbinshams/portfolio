// All the text on the site lives here. Change it here and nowhere else.
// Fields called "note" are the short remarks written in the handwriting font.

export const name = "Zaid Bin Shams";

export const links = {
  github: "https://github.com/zaidbinshams",
  linkedin: "https://www.linkedin.com/in/zaid-bin-shams/",
  instagram: "https://www.instagram.com/zaid.bin.shams/",
  email: "mailto:zaidbinshams@gmail.com",
  resume: "https://drive.google.com/drive/folders/1VNKHopslyVc_Chv9kuR6h60vq8StOMdP?usp=sharing",
};

export const intro = {
  greeting: "Hey, I'm Zaid!",
  bio: "I'm a web developer with a keen interest in technology, photography and world politics. I also like to",
  crossedOut: "read and write.",
  correction: "watch YouTube",
  recruiterQuestion: "Are you a recruiter?",
};

// After the recruiter question. Only "linkText" is a link.
export const resumes = {
  before: "Here are my",
  linkText: "resumes",
  after: ", pick one.",
};

// Handwritten, shown next to the time where you are.
export const status = "i'm probably asleep";

// Under the time. Only "linkText" is a link.
export const friends = {
  before: "Meet my",
  linkText: "friends",
  after: "while you wait.",
  link: "https://aatmakendrit.pages.dev",
};

// Section titles. "text" is in the plain font, "note" is handwritten after it.
export const titles = {
  projects: { text: "Stuff I've made" },
  photos: { text: "A glimpse of my gallery" },
  work: { text: "Work I've done", note: "have I?" },
  education: { text: "Places I've slept" },
  skills: { text: "Things I know", note: "and learning" },
  moreProjects: {
    text: "Other work",
    note: "no live links, just trust me (or the code)",
  },
  contact: { text: "Say hi", note: "or anything, really" },
};

export const projects = [
  {
    id: "git-familiar",
    title: "Git Familiar",
    note: "comes with a cat",
    description:
      "Paste a GitHub repo and ask it anything. Every answer points to the exact lines of code, or it isn't shown.",
    technologies: ["React", "TypeScript", "FastAPI", "LangGraph", "Gemini"],
    live: "https://gitfamiliar.pages.dev",
    github: "https://github.com/zaidbinshams/git-familiar",
  },
  {
    id: "delete-your-github",
    title: "Delete Your GitHub",
    note: "this one bites",
    description:
      "Reviews a GitHub profile the way a recruiter would. Every joke must cite evidence, or the code throws it out.",
    technologies: ["React", "TypeScript", "FastAPI", "Gemini"],
    live: "https://deleteyourgithub.pages.dev",
    github: "https://github.com/zaidbinshams/delete-your-github",
  },
  {
    id: "jobviously",
    title: "Jobviously",
    note: "obviously",
    description:
      "Paste a job description, see how you match, and get a one-page resume tailored to it, without inventing anything.",
    technologies: ["React", "TypeScript", "FastAPI", "Gemini", "LaTeX"],
    live: "https://jobviously.pages.dev",
    github: "https://github.com/zaidbinshams/jobviously",
  },
  {
    id: "document-summarizer",
    title: "Document Summary Assistant",
    note: "shows its sources",
    description:
      "Summarises PDFs and scans, then answers questions with page numbers and quotes it has checked.",
    technologies: ["React", "FastAPI", "FAISS", "Gemini", "Tesseract"],
    live: "https://document-summarizer.pages.dev",
    github: "https://github.com/zaidbinshams/document-summarizer",
  },
  {
    id: "career-circus",
    title: "Career Circus",
    note: "very pink. good.",
    description:
      "Tracks every job you apply to: how far you got, what it pays and what happened. No account needed.",
    technologies: ["React", "TypeScript", "Vite"],
    live: "https://careercircus.pages.dev",
    github: "https://github.com/zaidbinshams/career-circus",
  },
  {
    id: "warranty-tracker",
    title: "Warranty Tracker",
    note: "keep the receipt",
    description:
      "Remembers what you bought, how long it's covered and where the receipt is. Reads receipts for you.",
    technologies: ["React", "TypeScript", "Dexie", "Express", "Gemini"],
    live: "https://warrantyztracker.pages.dev",
    github: "https://github.com/zaidbinshams/warranty-tracker",
  },
];

export const moreProjects = [
  {
    id: "hire-me-mcp",
    title: "Hire Me MCP",
    description:
      "Lets your AI assistant use Jobviously and Delete Your GitHub, right from the chat.",
    github: "https://github.com/zaidbinshams/hire-me-mcp",
  },
  {
    id: "customer-support",
    title: "Customer Support Automation",
    description:
      "Agents that route requests, look things up and ask a human before anything sensitive.",
    github:
      "https://github.com/zaidbinshams/customer-support-automation-system",
  },
  {
    id: "college-assistant",
    title: "AI College Assistant",
    description: "Answers several college questions in one go.",
    github: "https://github.com/zaidbinshams/college-assistant",
  },
  {
    id: "portfolio",
    title: "This portfolio",
    note: "you are here",
    description: "The page you're reading, built with React.",
    github: "https://github.com/zaidbinshams/portfolio",
  },
];

// Work and education entries can also have:
//   note         handwritten after the title
//   achievement  an extra line under the detail
//   score        handwritten on the right of the last line, like a mark on a test
//   link         makes the detail a link
export const work = [
  {
    title: "Full Stack Developer Intern",
    detail: "Vectr Technologies",
    date: "May to July 2025",
  },
  {
    title: "Marketing Co-Lead",
    detail: "Entrepreneurship Club, VIT-AP",
    date: "Sep 2024 to Jun 2025",
    achievement: "National Entrepreneurship Challenge",
    score: "17th of 1,200+ teams",
  },
  {
    title: "Content Writer / Journalist",
    detail: "DealNTech",
    date: "Sep 2022 to Jan 2025",
  },
  {
    title: "Content Writer / Journalist",
    detail: "SamInsider",
    date: "Oct to Dec 2024",
  },
];

export const education = [
  {
    title: "VIT-AP University",
    detail: "B.Tech. in Computer Science",
    date: "June 2027",
    score: "8.12 CGPA",
    note: "still here",
  },
  {
    title: "Building Agents with Agentic AI",
    detail: "Certificate, IBM Career Education Program",
    date: "July 2026",
    link: "https://courses.ibmcep.cognitiveclass.ai/certificates/52ffdf8636d44fa084c1999081812d0f",
  },
  {
    title: "Sheffield School",
    detail: "Class 12th, CBSE",
    date: "May 2023",
    score: "84.6%",
  },
  {
    title: "Sheffield School",
    detail: "Class 10th, CBSE",
    date: "April 2021",
    score: "96.2%",
  },
];

// The order matters: skills with something handwritten after them (see "after"
// below) need another skill or two between them, or the notes can overlap.
export const knownSkills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Vitest",
  "Node.js",
  "Zod",
  "Express",
  "Postman",
  "Docker",
  "Linux",
  "Git",
  "GitHub Actions",
  "Java",
  "Python",
  "Pydantic",
  "pytest",
  "LangChain",
  "LangGraph",
  "AI agents",
  "RAG",
  "FAISS",
  "Ollama",
  "Gemini API",
  "Tesseract OCR",
  "SQL",
  "MySQL",
  "SQLite",
  "MongoDB",
  "Redis",
  "Dexie",
];

// Handwritten. "after" is the known skill that this one gets written in next to.
export const learningSkills = [
  { name: "React Native", after: "React" },
  { name: "WebSockets", after: "Node.js" },
  { name: "REST APIs", after: "Express" },
  { name: "System Design", after: "Docker" },
  { name: "FastAPI", after: "Pydantic" },
  { name: "PostgreSQL", after: "MySQL" },
  { name: "GraphQL", after: "MongoDB" },
];

export const contact = {
  text: "Have something to say, build, discuss, or just want to say hello? Drop me a message.",

  // "missing" and "invalid" are handwritten under a field that needs fixing.
  fields: [
    {
      name: "name",
      label: "Name",
      placeholder: "Your name",
      missing: "Please enter your name.",
    },
    {
      name: "email",
      type: "email",
      label: "Email",
      placeholder: "you@example.com",
      missing: "Please enter your email address.",
      invalid: "Please enter a valid email address.",
    },
    {
      name: "message",
      rows: 5,
      label: "Message",
      placeholder: "What's on your mind?",
      missing: "Please enter a message.",
    },
  ],

  send: "Send",
  sending: "Sending...",
  sent: "Sent!",
  thanks: "Thanks, your message is on its way to me.",
  failed:
    "That didn't go through. Please try again, or email me at zaidbinshams@gmail.com.",
};

// Handwritten at the very end of the page.
export const backToTop = "back to top";

// Handwritten between the doodles beside the page, on wide screens only.
export const doodleWords = [
  "zzz",
  "why",
  "8 am",
  "hi",
  "lol",
  "2+2=5",
  "free wifi?",
  "lunch",
  "ok ok",
  "same",
  "send help",
  "help",
  "bored",
  "soon",
];
