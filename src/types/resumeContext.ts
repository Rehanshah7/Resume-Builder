import { ResumeData } from "./resume";

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "Rehan Jain",
    email: "rehanmshah07@gmail.com",
    phone: "8780489143",
    location: "Ahmedabad, Gujarat - 380061",
    linkedin: "https://www.linkedin.com/in/rehan-shah-2a5523282",
    github: "https://github.com/Rehanshah7",
    portfolio: "https://rehans-portfolio-software-engineer.vercel.app/",
    summary:
      "Full Stack Software Engineer with 2+ years of experience in Node.js, NestJS, React.js, Next.js, React Native, and the MERN stack, with working knowledge of Java and Python. Skilled in building scalable web and mobile applications, REST APIs, secure authentication, backend integrations, and enterprise solutions, with hands-on experience in AI/ML and data-driven applications.",
  },
  educations: [
    {
      id: "1",
      school: "Indus University",
      degree: "B.tech Computer Engineering",
      startYear: "2021",
      endYear: "2025",
    },
  ],
  experiences: [
    {
      id: "1",
      company: "- Communication Crafts",
      jobTitle: "Junior Software Engineer",
      description: `• Developed production web and mobile apps with Node.js, Next.js, React.js, Next.js and React Native.
• Architected high-throughput REST APIs, RBAC security, OAUTH and third-party integrations.
• Built Python microservices with FastAPI to deploy AI/ML models and data-driven pipelines.
• Contributed to backend services and object-oriented modules utilizing Java.
• Hackathon Winner and received 7 internal rewards and recognitions for reliable, high-quality project delivery.`,
      startDate: "Dec 2024",
      endDate: "Present",
    },
  ],
  projects: [
    {
      id: "1",
      title:
        "1. AI-Driven Laboratory Animal Facility Management & Monitoring System (Module Based Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "NestJS, Next.js, PostgreSQL, AWS S3, Docker, RBAC, Webhooks, Raspberry Pi, Arduino ESP, Stepper Motors",
      description: `• Problem Solved: Eliminated manual cage tracking, fragmented lab records, and delayed animal health monitoring across multi-tier research facilities.
• Architected and developed a laboratory animal facility management platform supporting hierarchical management of facilities, rooms, racks and cages.
• Integrated AWS S3 and webhook-driven workflows for secure image storage, notifications and operational synchronization.
• Implemented hardware integration with Raspberry Pi, Arduino ESP and gantry systems enabling automated cage image capture and real-time monitoring.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "2",
      title: "2. Vessel Familiarisation System (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React 18, TypeScript, Material UI, TanStack Query, MUI Data Grid & Charts",
      description: `• Problem Solved: Resolved slow maritime compliance reporting and severe UI lag when rendering large vessel and crew assessment datasets.
• Enhanced a marinetime compliance and vessel training platform with a structured dashboard for operational monitoring and reporting.
• Optimized large dataset handling with efficient rendering and reducing page load time for high-performance usage.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "3",
      title: "3. Mobile App (Monorepo Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React Native, Expo SDK, TypeScript, WatermelonDB, NativeWind, Expo Router, Supertokens, TanStack Query, React Hook Form, Zod",
      description: `• Problem Solved: Enabled field operations in low/no-connectivity environments while unifying duplicated mobile UI code and slow data updates.
• Implemented offline-first architecture using WatermelonDB with background synchronization.
• Developed reusable component architecture accross the monorepo reducing feature development time.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "4",
      title: "4. Admin Panel and Website Development",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React.js, Java, Spring Boot, MySQL, Material-UI, Google Drive API, JWT",
      description: `• Problem Solved: Replaced error-prone manual stock tracking and scattered product/batch documents with automated barcode/QR and lot-number traceability.
• Developed an inventory management system of whey protiens GYM powder with structured workflows including tracking, validation, and lifecycle management of data.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "5",
      title: "5. AI Testing Agent",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "Python, FastAPI, OpenAI API, AI Agents, AI Modeling, Reasoning, Automated Testing, React.js",
      description: `• Problem Solved: Replaced error-prone manual stock tracking and scattered product/batch documents with automated barcode/QR and lot-number traceability.
• Developed an inventory management system of whey protiens GYM powder with structured workflows including tracking, validation, and lifecycle management of data.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "6",
      title:
        "6. Spinning Game for a Famous Gourmet Grocery Store (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "TypeScript, Node.js, Nodemailer, Express.js, MVC Architecture",
      description: `• Problem Solved: Testing AI agents and chatbots manually made it difficult to identify incorrect responses, out-of-domain answers, excessive token consumption, and inconsistencies in their behavior.
• Developed an AI-powered testing agent that automatically connects to another AI agent or chatbot and evaluates its responses and behavior.
• Implemented backend URL and authentication credential/token configuration, automated login, conversational test execution, domain-specific response validation, and token usage analysis.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "7",
      title: "7. Open Source",
      companyProjectOrPersonal: "Personal Project",
      techStack:
        "Node.js, TypeScript, React.js, Express.js, MongoDB Atlas, JWT, OAuth, Stripe API, Nodemailer, NPM Package Development",
      description: `• Problem Solved: Reduced repetitive auth/onboarding boilerplate for React/Node teams via reusable NPM packages, and streamlined restaurant ordering and table bookings in one platform.
• Developed and published reusable NPM packages including an Authentication Package supporting OTP-based authentication and OAuth providers (Google, GitHub, Microsoft, Okta), and a customizable React TourGuide Component featuring dynamic step navigation, element highlighting, theme customization, and optional voice narration support.
• Built BiteBox, a full-stack food commerce platform using React.js, Node.js, Express.js and MongoDB Atlas, supporting online ordering, reservations, JWT-based authentication, Stripe payment integration and automated email notifications.`,
      // startDate: "2024",
      // endDate: "2024",
    },
  ],
  skills: [
  // Backend Development
  { id: "1", skillName: "Node.js / Express.js / NestJS" },
  { id: "2", skillName: "Python / FastAPI" },
  { id: "3", skillName: "AWS S3 / Webhooks / IoT Integration" },

  // AI / Machine Learning
  { id: "4", skillName: "Scikit-learn ML" },
  { id: "5", skillName: "NumPy / Pandas" },
  { id: "6", skillName: "Matplotlib / Seaborn" },
  { id: "7", skillName: "Machine Learning / Model Evaluation" },
  { id: "8", skillName: "Regression / Classification" },

  // Programming Languages
  { id: "9", skillName: "TypeScript / JavaScript" },
  { id: "10", skillName: "Python / Java / C++" },

  // Frontend Development
  { id: "11", skillName: "React.js / Next.js" },
  { id: "12", skillName: "React Native / Solito" },
  { id: "13", skillName: "Tailwind CSS / NativeWind" },
  { id: "14", skillName: "HTML / CSS" },

  // Databases
  { id: "15", skillName: "PostgreSQL / MySQL" },
  { id: "16", skillName: "MongoDB / MongoDB Atlas" },

  // DevOps & Cloud
  { id: "17", skillName: "Docker / Kubernetes" },

  // Tools & Other Technologies
    { id: "18", skillName: "Git / GitHub / Bitbucket" },
    { id: "19", skillName: "JIRA Task Management" },
    { id: "20", skillName: "Redux / State Management"   },
  { id: "21", skillName: "UI Development / Validation " },
  ],
  certificates: [],

  achievements: [
    {
      id: "1",
      title: "Company Awards",
      description:
        `• Hackathon Winner.
        • Received 7 organizational awards for ownership, technical excellence and successful delivery of critical client projects.`,
      year: "2025 – Present",
    },
  ],
};

export type ResumeContextType = {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
};