import { ResumeData } from "./resume";

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "Rehan Jain",
    email: "rehanmshah07@gmail.com",
    phone: "8780489143",
    location: "Ahmedabad, Gujarat - 380061",
    linkedin: "https://www.linkedin.com/in/rehan-shah-2a5523282",
    github: "https://github.com/Rehanshah7",
    summary:
      "Full Stack Engineer with 1.5+ years of experience developing scalable web and mobile applications using MERN, NestJS, Next.js and React Native. Experienced in designing secure authentication systems (JWT, OAuth, RBAC), optimizing APIs, implementing offline-first architectures and building enterprise-grade dashboard solutions.",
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
      company: "Communication Crafts",
      jobTitle: "Junior Software Engineer",
      description: ``,
      startDate: "Dec 2024",
      endDate: "Present",
    },
  ],
  projects: [
    {
      id: "1",
      title:
        "AI-Driven Laboratory Animal Facility Management & Monitoring System (Module Based Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "NestJS, Next.js, PostgreSQL, AWS S3, Docker, RBAC, Webhooks, Raspberry Pi, Arduino ESP, Stepper Motors",
      description: `• Architected and developed a laboratory animal facility management platform supporting hierarchical management of facilities, rooms, racks and cages.
• Designed and implemented a scalable RBAC system with fine-grained permission management and staff allocation workflows.
• Integrated AWS S3 and webhook-driven workflows for secure image storage, notifications and operational synchronization.
• Implemented hardware integration with Raspberry Pi, Arduino ESP and gantry systems enabling automated cage image capture and real-time monitoring.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "2",
      title: "Vessel Familiarisation System (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React 18, TypeScript, Material UI, TanStack Query, MUI Data Grid & Charts",
      description: `• Enhanced a marinetime compliance and vessel training platform with a structured dashboard for operational monitoring and reporting.
• Optimized large dataset handling with efficient rendering and reducing page load time for high-performance usage.
• Developed interactive users, categories, departments, assessments, companies, vessels, locations and report analytics modules to visualize operational and compliance data effectively.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "3",
      title: "Mobile App (Monorepo Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React Native, Expo SDK, TypeScript, WatermelonDB, NativeWind, Expo Router, Supertokens, TanStack Query, React Hook Form, Zod",
      description: `• Implemented offline-first architecture using WatermelonDB with background synchronization.
• Developed reusable component architecture accross the monorepo reducing feature development time.
• Integrated SuperTokens authentication with role-based access and admin impersonation.
• Improved application responsiveness through query caching and optimized state management with useTransition hook.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "4",
      title: "Admin Panel and Website Development",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "React.js, Node.js, Express.js, MySQL, Material-UI, Google Drive API, JWT",
      description: `• Developed an inventory management system of whey protiens GYM powder with structured workflows including tracking, validation, and lifecycle management of data.
• Integrated document storage and retrieval system along with barcode/QR-based and lot-number tracking fast and efficient product identification.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "5",
      title:
        "Spinning Game for a Famous Gourmet Grocery Store (MVC Architecture)",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "TypeScript, Node.js, Nodemailer, Express.js, MVC Architecture",
      description: `• Designed and implemented core game logic powering the spinning game mechanics, ensuring accurate outcomes and consistent rule execution.
• Built backend services with a clean and structured MVC Architecture and RESTful APIs to manage game operations, results processing and CRUd operations for the users and the products.`,
      // startDate: "2024",
      // endDate: "2024",
    },
    {
      id: "6",
      title: "Open Source & Personal Projects",
      companyProjectOrPersonal: "Company Project",
      techStack:
        "Node.js, TypeScript, React.js, Express.js, MongoDB Atlas, JWT, OAuth, Stripe API, Nodemailer, NPM Package Development",
      description: `• Developed and published reusable NPM packages including an Authentication Package supporting OTP-based authentication and OAuth providers (Google, GitHub, Microsoft, Okta), and a customizable React TourGuide Component featuring dynamic step navigation, element highlighting, theme customization, and optional voice narration support.
      • Built BiteBox, a full-stack food commerce platform using React.js, Node.js, Express.js and MongoDB Atlas, supporting online ordering, reservations, JWT-based authentication, Stripe payment integration and automated email notifications.`,
      // startDate: "2024",
      // endDate: "2024",
    },
  ],
  skills: [
    { id: "1", skillName: "Node.js / Express.js / Nest.js" },
    { id: "2", skillName: "Docker / Kubernetes" },
    { id: "3", skillName: "React.js / Next.js / Redux" },
    { id: "4", skillName: "React Native / Solito" },
    { id: "5", skillName: "TypeScript / JavaScript" },
    { id: "6", skillName: "MySQL / PostgreSQL / MongoDB" },
    { id: "7", skillName: "NativeWind / Tailwind CSS" },
    { id: "8", skillName: "Expo / Expo SDK / EAS" },
    { id: "9", skillName: "React-Hook-Form / Zod / TanStack Query" },
    { id: "10", skillName: "JWT / OAuth / RBAC" },
    { id: "11", skillName: "HTML / CSS" },
    { id: "12", skillName: "Git / GitHub / Bitbucket / JIRA" },
  ],
  certificates: [
    {
      id: "1",
      title: "B.Tech Certificate",
      issuer: "Indus University",
      year: "2025",
    },
    {
      id: "2",
      title: "MERN Stack Course Completion",
      issuer: "Apna College",
      year: "2023",
    },
  ],

  achievements: [
    {
      id: "1",
      title: "Company Awards",
      description:
        "• Received 4 organizational awards for ownership, technical excellence and successful delivery of critical client projects.",
      year: "2025 – Present",
    },
  ],
};

export type ResumeContextType = {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
};
