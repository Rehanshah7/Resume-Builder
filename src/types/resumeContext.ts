import { ResumeData } from "./resume";

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "Rehan Jain",
    email: "rehanmshah07@gmail.com",
    phone: "+91-8780489143",
    location: "Ahmedabad, Gujarat - 380061",
    linkedin: "https://www.linkedin.com/in/rehan-shah-2a5523282",
    github: "https://github.com/Rehanshah7",
    portfolio: "https://rehans-portfolio-software-engineer.vercel.app/",
    summary:
      "Full Stack Software Engineer with 2 years of production experience in Node.js, NestJS, React.js, Next.js, React Native, and the MERN stack, with working knowledge of Java and Python. Skilled in building scalable web and mobile applications, REST APIs, secure authentication, backend integrations, and enterprise solutions, with hands-on experience in AI/ML and data-driven applications.",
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
      description: `• Developed and shipped 6+ production web and mobile applications using Node.js, Next.js, React.js, and React Native in Agile/Scrum teams.
• Architected low-latency REST APIs (<200ms avg response), multi-tenant RBAC security, OAuth 2.0 authentication, and event-driven webhook integrations.
• Built Python microservices with FastAPI to deploy AI/ML models and automated data-driven pipelines.
• Engineered scalable backend services and object-oriented modules utilizing Java and Spring Boot.
• Hackathon Winner and recipient of 7 internal awards and recognitions for technical ownership, code quality, and timely delivery.`,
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
      description: `• Problem Solved: Eliminated manual cage tracking and fragmented lab records across multi-tier research facilities.
• Architected hierarchical management of facilities, rooms, racks, and cages with AWS S3 storage, RBAC, and webhook-driven synchronization.
• Integrated Raspberry Pi, Arduino ESP, and gantry hardware for automated cage image capture and continuous monitoring.`,
    },
    {
      id: "2",
      title: "2. Vessel Familiarisation System (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React 18, TypeScript, Material UI, TanStack Query, MUI Data Grid & Charts",
      description: `• Problem Solved: Resolved slow maritime compliance reporting and UI lag on large vessel and crew assessment datasets.
• Built structured operational monitoring dashboards and optimized 10,000+ record rendering via virtualized grids and query caching (~40% faster load time).`,
    },
    {
      id: "3",
      title:
        "3. Offline-First Field Operations Mobile App (Monorepo Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React Native, Expo SDK, TypeScript, WatermelonDB, NativeWind, Expo Router, Supertokens, TanStack Query, React Hook Form, Zod",
      description: `• Problem Solved: Enabled field operations in low/no-connectivity environments while unifying duplicated mobile UI code.
• Implemented offline-first WatermelonDB sync and a reusable monorepo component library, cutting feature development time by ~30%.`,
    },
    {
      id: "4",
      title: "4. Enterprise Inventory & Batch Traceability Platform",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React.js, Java, Spring Boot, MySQL, Material-UI, Google Drive API, JWT",
      description: `• Problem Solved: Replaced manual stock tracking and scattered batch records with automated barcode/QR and lot-number traceability.
• Built real-time inventory workflows with batch validation, JWT auth, and automated Google Drive document lifecycle management.`,
    },
    {
      id: "5",
      title:
        "5. Automated Retail Promotional Campaign & Voucher Engine (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "TypeScript, Node.js, Express.js, Nodemailer, MVC Architecture",
      description: `• Problem Solved: Replaced manual in-store giveaways with a fraud-resistant digital spin-the-wheel campaign system.
• Engineered probability-based reward allocation, duplicate-entry validation, rate limiting, and instant Nodemailer voucher delivery.`,
    },
  ],
  skills: [
    {
      id: "1",
      skillName: "Languages: TypeScript, JavaScript, Python, Java, C++",
    },
    {
      id: "2",
      skillName:
        "Frontend & Mobile: React.js, Next.js, React Native, Expo, Solito, Tailwind CSS, NativeWind, Material UI, Redux, TanStack Query, React Hook Form, Zod, Server-Side Rendering (SSR), HTML/CSS",
    },
    {
      id: "3",
      skillName:
        "Backend & Cloud: Node.js, Express.js, NestJS, FastAPI, Spring Boot, REST APIs, Microservices, System Design, Event-Driven Architecture, API Security, RBAC, OAuth, JWT, Webhooks, AWS S3, Docker, Kubernetes, IoT Integration",
    },
    {
      id: "4",
      skillName:
        "Databases & Tools: PostgreSQL, MySQL, MongoDB, MongoDB Atlas, WatermelonDB, Query Optimization, Database Indexing, Git, GitHub, Bitbucket, JIRA",
    },
    {
      id: "5",
      skillName:
        "AI/ML & Data: Scikit-learn, NumPy, Pandas, Matplotlib, Seaborn, Regression, Classification, Model Evaluation",
    },
  ],
  certificates: [],

  achievements: [],
};

export type ResumeContextType = {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
};