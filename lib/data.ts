export const profile = {
  name: "Mathi Sankar M R",
  title: "Full-Stack Developer & Software Engineer",
  email: "mathisankar707@gmail.com",
  phone: "+91-8778722717",
  location: "Madurai, Tamil Nadu, India",
  github: "https://github.com/Mathi-Sankar",
  linkedin: "https://linkedin.com/in/mathi-sankar-mr",
  resumeUrl: "/MathiSankar_Resume.pdf",
  summary:
    "Full-stack developer and software engineer with strong problem-solving skills, bringing 10 months of cumulative industry experience across 3 internships. Experience ranges from architecting ML-powered financial platforms and semantic search engines to executing complex enterprise platform migrations. Working across Python/React web stacks, C#/.NET desktop environments, and AWS cloud infrastructure — with a proven track record of modernizing legacy systems and taking data-driven projects from prototype to production-ready deployments.",
};

export const stats = [
  { num: "3", lbl: "Internships" },
  { num: "10 mo", lbl: "Industry experience" },
  { num: "4", lbl: "Flagship projects" },
  { num: "8.05", lbl: "CGPA / 10" },
];

export const experience = [
  {
    version: "v3.0",
    date: "05/2026 – 07/2026",
    role: "Software Developer Intern — Platform Migration",
    org: "KLA",
    location: "Chennai",
    points: [
      "Migrated a legacy enterprise desktop tool from **Oracle JDK 8 to Microsoft OpenJDK 25** with Gluon JavaFX 25, eliminating strict Oracle licensing constraints without breaking mission-critical functionality.",
      "Replaced deprecated libraries and internal dependencies with modern, compatible open-source alternatives for a seamless version upgrade.",
      "Adopted **virtual threads** for optimized concurrency, tuned memory/GC profiles, and integrated modern UI libraries (ControlsFX, AtlantaFX).",
    ],
  },
  {
    version: "v2.0",
    date: "05/2025 – 11/2025",
    role: "Software Developer Intern — Client Engineering",
    org: "KLA",
    location: "Chennai",
    points: [
      "Developed a standalone **C# / WPF (MVVM)** desktop application pulling large-scale data from local SQL Server and server-side MongoDB nodes.",
      "Enabled high-performance search, filtering, version comparison, bulk editing, and scheduled reporting — reducing dependency on a monolithic legacy application.",
      "Delivered structured phased releases, cutting data retrieval latency by **40%** with zero downtime.",
      "Designed a continuous merge/sync mechanism between local and remote databases, ensuring **100% data consistency**.",
    ],
  },
  {
    version: "v1.0",
    date: "05/2024 – 07/2024",
    role: "Software Engineering Intern",
    org: "SACHA Engineering Pvt. Ltd.",
    location: "Chennai",
    points: [
      "Built a candidate-selection web tool with **Python, Streamlit, and Django** that accelerated resume filtering and improved HR decision-making.",
      "Implemented tracking dashboards for recruiter progress and pipeline performance, accelerating screening by **30%** across 500+ applicants.",
      "Developed statistical ranking models to score and shortlist candidates from large resume datasets.",
    ],
  },
];

export const projects = [
  {
    name: "PIPELINEX",
    subtitle: "Azure Big Data Warehouse",
    description:
      "Enterprise-grade big data pipeline and warehouse built natively on Microsoft Azure, turning messy e-commerce data into business-ready insights.",
    points: [
      "Medallion Architecture (Bronze → Silver → Gold) on Azure Databricks + Delta Lake, with PySpark orchestrating all transformation logic.",
      "Seamlessly joins structured relational data from Delta Lake with unstructured NoSQL data from MongoDB Atlas — across 100,000+ records.",
      "Gold layer enables complex analyst queries in under 5 seconds, surfaced through interactive Power BI dashboards.",
    ],
    tags: ["Azure", "PySpark", "Databricks", "Delta Lake", "MongoDB", "Power BI"],
    link: "https://github.com/Mathi-Sankar/pipelinex-azure-bigdata",
  },
  {
    name: "INTERVIEWEDGE",
    subtitle: "AI SaaS Interview Platform",
    description:
      "Production-ready full-stack SaaS platform that simulates technical and behavioral interviews with live AI coaching and automated feedback.",
    points: [
      "HD low-latency live video calling via WebRTC with slot-based scheduling, persistent chat, and role-specific interview flows.",
      "Google Gemini AI dynamically generates tailored interview questions in real-time by analyzing live session context.",
      "Next.js 15 frontend backed by PostgreSQL on Supabase with Prisma ORM; produces a detailed AI feedback report automatically after every session.",
    ],
    tags: ["Next.js 15", "WebRTC", "Gemini AI", "PostgreSQL", "Supabase", "Prisma"],
    link: "https://github.com/Mathi-Sankar/interview-ai",
  },
  {
    name: "STOCKSAGE",
    subtitle: "ML-powered trading platform",
    description:
      "A full-stack financial trading platform combining five ML/AI models with live market data feeds.",
    points: [
      "Random Forest, XGBoost, VADER sentiment, Ant Colony Optimization & Pearson pattern matching running concurrently.",
      "Backend pipelines fetch, clean and process real-time market metrics for responsive trading recommendations.",
      "Glassmorphism dashboard with dynamic Chart.js visuals, live ticker autocomplete, canvas-based pattern drawing and a risk/profit estimator.",
    ],
    tags: ["Python", "Flask", "JavaScript", "Chart.js", "ML"],
    link: "https://github.com/Mathi-Sankar/STOCKSAGE",
  },
  {
    name: "LEXRETRIEVE",
    subtitle: "Semantic legal search engine",
    description:
      "Semantic search over thousands of Indian Supreme Court judgments using vector embeddings — fully local, fully private.",
    points: [
      "ChromaDB vector embeddings power highly accurate semantic search; zero paid third-party APIs.",
      "Selenium scraping + PDF-parsing pipeline extracts case metadata, cleans noisy text, and indexes efficiently.",
      "On-demand AI summarization with a React frontend that highlights semantic matches directly inside parsed PDFs.",
    ],
    tags: ["FastAPI", "React", "ChromaDB", "Selenium", "NLP"],
    link: "https://github.com/Mathi-Sankar/Legal_Document_Finder",
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "C#", "Java", "C++", "C", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "React.js",
      "Next.js 15",
      "Node.js",
      "FastAPI",
      "Django",
      "Flask",
      "Tailwind CSS",
      "WPF",
      "JavaFX",
      "Streamlit",
      "OpenCV",
      "PySpark",
      "Prisma",
      "WebRTC",
    ],
  },
  {
    category: "Cloud & Databases",
    items: [
      "AWS Lambda",
      "AWS Bedrock",
      "Azure",
      "Azure Databricks",
      "Docker",
      "MongoDB",
      "DynamoDB",
      "MySQL",
      "SQL Server",
      "PostgreSQL",
      "Supabase",
      "Power BI",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "Postman", "Figma", "Selenium", "ChromaDB"],
  },
];

export const education = [
  {
    degree: "M.Sc. Software Systems",
    institution: "PSG College of Technology",
    meta: "2022 – Present",
    detail: "CGPA: **8.05 / 10.00**",
  },
  {
    degree: "Schooling — Excel Central School",
    institution: "ISC (XII) 2022 · ICSE (X) 2020",
    meta: "",
    detail: "XII: **95.0%** · X: **94.0%**",
  },
];

export const achievements = [
  {
    title: "Walmart Sparkathon 2024",
    tag: "Hackathon",
    detail:
      "Proposed a token-based pre-ordering system to optimize inventory management and reduce logistical overhead.",
  },
  {
    title: "Certifications",
    tag: "Udemy",
    detail: "Django Full-Stack Web Development · Cloud Computing",
  },
];

export const quickFacts = [
  { label: "Location", value: "Madurai, Tamil Nadu" },
  { label: "Degree", value: "M.Sc. Software Systems" },
  { label: "College", value: "PSG College of Technology" },
  { label: "Graduating", value: "2027" },
  { label: "Focus", value: "Full-Stack · ML · Cloud" },
];
