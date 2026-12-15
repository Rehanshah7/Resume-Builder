import { ResumeData } from "./resume";

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "Rehan Shah",
    email: "rehanmshah07@gmail.com",
    phone: "+91-8780489143",
    location: "Ahmedabad, Gujarat - 380061",
    linkedin: "https://www.linkedin.com/in/rehan-shah-2a5523282",
    github: "https://github.com/Rehanshah7",
    portfolio: "https://rehans-portfolio-software-engineer.vercel.app/",
    summary:
      "Full Stack Software Engineer with 2 years of experience shipping 6+ production web and mobile apps with TypeScript, Node.js, NestJS, Next.js, and React Native. Strong in REST API design, RBAC/OAuth 2.0 security, offline-first mobile architecture, and Python/FastAPI services for ML workloads.",
  },
  educations: [
    {
      id: "1",
      school: "Indus University",
      degree: "B.Tech Computer Engineering (CGPA: 9.65)",
      startYear: "2021",
      endYear: "2025",
    },
  ],
  experiences: [
    {
      id: "1",
      company: "- Communication Crafts",
      jobTitle: "Software Engineer Intern → Junior Software Engineer",
      description: `• Developed and shipped 6+ production web and mobile applications using Node.js, Next.js, React.js, and React Native in Agile/Scrum teams.
• Built low-latency REST APIs (<200ms avg response), multi-tenant RBAC security, OAuth 2.0 authentication, and event-driven webhook integrations.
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
      title: "1. Lab Animal Facility Management System",
      companyProjectOrPersonal: "Company Project",
      duration: "8+ months (Ongoing)",
      techStack:
        "NestJS, Next.js, Microservices, PostgreSQL, AWS S3, Docker, RBAC, Webhooks, Raspberry Pi, Arduino ESP",
      description: `• Problem Solved: Eliminated manual cage tracking and fragmented lab records across multi-tier research facilities (facilities, rooms, racks, and cages).
• Built hierarchical facility management with AWS S3 image storage, RBAC, webhook-driven sync, and Raspberry Pi/Arduino ESP hardware integration for automated monitoring.`,
    },
    {
      id: "2",
      title: "2. Vessel Familiarisation System (MVC)",
      companyProjectOrPersonal: "Company Project",
      duration: "15+ months (Ongoing)",
      techStack:
        "React 18, TypeScript, Material UI, TanStack Query, MUI Data Grid & Charts",
      description: `• Problem Solved: Resolved slow maritime compliance reporting and UI lag on large vessel and crew assessment datasets.
• Built structured operational monitoring dashboards and optimized 10,000+ record rendering via virtualized grids and query caching (~40% faster load time).`,
    },
    {
      id: "3",
      title: "3. Offline-First Field Operations Mobile App (Monorepo)",
      companyProjectOrPersonal: "Company Project",
      duration: "4 months",
      techStack:
        "Solito, React Native, Expo, TypeScript, WatermelonDB, NativeWind, Expo Router, Supertokens, TanStack Query, Zod",
      description: `• Problem Solved: Enabled field operations in low/no-connectivity environments while unifying duplicated mobile UI code.
• Implemented offline-first WatermelonDB sync and a reusable monorepo component library, cutting feature development time by ~30%.`,
    },
    {
      id: "4",
      title: "4. Enterprise Inventory & Batch Traceability Platform",
      companyProjectOrPersonal: "Company Project",
      duration: "4 months",
      techStack:
        "React.js, Java, Spring Boot, MySQL, Material-UI, Google Drive API, JWT",
      description: `• Problem Solved: Replaced manual stock tracking and scattered batch records with automated barcode/QR and lot-number traceability.
• Built real-time inventory workflows with batch validation, JWT auth, and automated Google Drive document lifecycle management.`,
    },
    {
      id: "5",
      title: "5. Automated Retail Promotional Campaign & Voucher Engine",
      companyProjectOrPersonal: "Company Project",
      duration: "2 months",
      techStack:
        "TypeScript, Node.js, Express.js, Nodemailer, MVC Architecture",
      description: `• Problem Solved: Replaced manual in-store giveaways with a fraud-resistant digital spin-the-wheel campaign system.
• Engineered probability-based reward allocation, duplicate-entry validation, rate limiting, and instant Nodemailer voucher delivery with zero duplicate redemptions.`,
    },
    {
      id: "6",
      title: "6. Open Source & Personal Projects (GitHub)",
      companyProjectOrPersonal: "Personal Project",
      techStack:
        "TypeScript, React.js, Next.js, Node.js, Express.js, MongoDB Atlas, JWT, OAuth, Stripe API, Tailwind CSS",
      description: `• Published reusable NPM packages (OTP/OAuth Auth supporting Google, GitHub, Microsoft, Okta).
• Built BiteBox (full-stack food commerce with Stripe & JWT), ATS Resume Builder (Next.js, @react-pdf/renderer), Full-Stack Expense Tracker, Personal Chat, and Career Radar AI.`,
    },
  ],
  skills: [
    {
      id: "1",
      skillName: "Languages: TypeScript, JavaScript, Python, Java",
    },
    {
      id: "2",
      skillName:
        "Frontend & Mobile: React.js, Next.js, React Native, Expo, Solito, Tailwind CSS, NativeWind, Material UI, Redux, TanStack Query, React Hook Form, Zod, Server-Side Rendering (SSR), HTML/CSS",
    },
    {
      id: "3",
      skillName:
        "Backend & Cloud: Node.js, Express.js, NestJS, FastAPI, Spring Boot, REST APIs, Microservices, Event-Driven Architecture, API Security, RBAC, OAuth, JWT, Webhooks, AWS S3, Docker, IoT Integration",
    },
    {
      id: "4",
      skillName:
        "Databases & Tools: PostgreSQL, MySQL, MongoDB, MongoDB Atlas, WatermelonDB, Query Optimization, Database Indexing, Git, GitHub, Bitbucket, JIRA",
    },
    {
      id: "5",
      skillName:
        "AI/ML & Data: Scikit-learn, NumPy, Pandas, Matplotlib, Seaborn, ML(Linear, GD, OLS, Logistic, L1, L2, ElasticNet, KNN, Naive Bayes, Decision Trees), Regression, Classification, EDA, Data Cleaning, Feature Engineering, Model Evaluation, Data Visualization",
    },
  ],
  certificates: [],

  achievements: [],
};

export type ResumeContextType = {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
};