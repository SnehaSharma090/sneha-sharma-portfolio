/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this one file to update the whole site.
 *  Nothing here needs any knowledge of the page layout.
 *
 *  Things you may want to replace later (search for "TODO"):
 *   - per-project GitHub links (currently point to the GitHub profile)
 *   - per-project screenshots (`image`)
 *   - certificate links (`certificateUrl`) and dates (`date`)
 * ─────────────────────────────────────────────────────────────────────────
 */

export type IconName =
  | "brain"
  | "sparkles"
  | "layers"
  | "server"
  | "message"
  | "cloud"
  | "file"
  | "award"
  | "trophy"
  | "users"
  | "mic"
  | "code"
  | "database"
  | "wrench"
  | "cpu"
  | "activity"
  | "terminal"
  | "lightbulb"
  | "shield"
  | "bot"
  | "network"
  | "book"
  | "palette"
  | "music"
  | "target"
  | "rocket";

export const profile = {
  name: "Sneha Sharma",
  title: "AI & Machine Learning Engineer",
  tagline: "Engineering Intelligence. Building Solutions. Creating Impact.",
  /** Lines cycled by the typing effect in the hero. */
  roles: ["AI & Machine Learning Engineer", "Software Developer", "Generative AI Enthusiast"],
  subline: "M.Tech CSE · Machine Intelligence · PES University, Bengaluru",
  intro:
    "Building intelligent systems, engineering scalable solutions, and transforming ideas into meaningful digital experiences.",
  email: "sneha272003@gmail.com",
  phone: "+91 7583060525",
  /** Set to true to show the phone number in the Contact section. */
  showPhone: false,
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/sneha-sharma-132615238/",
  github: "https://github.com/SnehaSharma090",
  githubHandle: "SnehaSharma090",
  /** The file lives in public/resume/. Replace the file to update the resume. */
  resumeUrl: "/resume/Sneha_Sharma_Resume.pdf",
  /** Profile photo, a file in public/images. */
  photoUrl: "/images/sneha-sharma-portrait.webp",
  resumeSummary:
    "AI and Machine Learning Engineer with hands-on experience in Machine Learning, NLP, Generative AI, LLM applications, RAG-based systems, data preprocessing, model training, and full-stack development using Python, Flask, REST APIs, and Scikit-learn. Built applications for text classification, sentiment analysis, and priority prediction reaching up to 92.3% classification accuracy and 91% priority-prediction accuracy, backed by a strong foundation in Data Structures, DBMS, Operating Systems, and Computer Networks.",
  openTo: "Open to internships, AI/ML and software engineering roles, and research collaborations.",
  /** Chips that drift around the hero portrait. */
  floatingTech: ["Python", "React", "Flask", "Docker", "Scikit-learn", "RAG"],
};

export const about = {
  bio: [
    "I'm an AI and Machine Learning Engineer with hands-on experience in Machine Learning, NLP, Gen AI, LLM applications, RAG-based systems, data preprocessing, model training, and full-stack development.",
    "I'm currently pursuing my M.Tech in Computer Science (Machine Intelligence) at PES University, Bengaluru, where I'm building CodePulse — an AI code-intelligence platform — as my major project. Along the way I've built AI-powered applications, machine learning models, agentic AI systems, REST APIs, and full-stack web apps.",
    "What drives me is turning research ideas into dependable, user-centric products. I want to contribute to technological innovation that is genuinely meaningful — systems that are intelligent, scalable, and solve real problems for real people.",
  ],
  quickFacts: [
    { label: "Location", value: "Bengaluru, Karnataka, India" },
    { label: "Currently", value: "M.Tech at PES University (CGPA 8.14)" },
    { label: "Open to", value: "Internships, AI/ML and SWE roles, research collaborations" },
  ],
  services: [
    {
      icon: "brain",
      title: "AI & Machine Learning Development",
      description: "Intelligent applications, predictive models, classification systems, and AI automation.",
    },
    {
      icon: "sparkles",
      title: "Generative AI & Agentic AI Development",
      description: "AI assistants, RAG systems, knowledge-based apps, and intelligent code analysis tools.",
    },
    {
      icon: "layers",
      title: "Full-Stack Web Development",
      description: "Responsive apps with React.js, Node.js, Express.js, MongoDB, and REST APIs.",
    },
    {
      icon: "server",
      title: "Backend & API Development",
      description: "Backend services, ML model integration, and RESTful APIs with Python and Flask.",
    },
    {
      icon: "message",
      title: "Natural Language Processing",
      description: "Text classification, sentiment analysis, complaint analysis, and text processing.",
    },
    {
      icon: "cloud",
      title: "Salesforce CRM & Automation",
      description: "Custom Salesforce apps, process automation, reports, and dashboards.",
    },
    {
      icon: "file",
      title: "Technical Documentation",
      description: "Technical docs, educational programming content, and project reports.",
    },
  ] satisfies { icon: IconName; title: string; description: string }[],
  stats: [
    { value: 92.3, decimals: 1, suffix: "%", label: "Classification accuracy" },
    { value: 91, decimals: 0, suffix: "%", label: "Priority-prediction accuracy" },
    { value: 88, decimals: 0, suffix: "%", label: "Sentiment classification accuracy" },
    { value: 5, decimals: 0, suffix: "", label: "Featured projects" },
    { value: 8.14, decimals: 2, suffix: "", label: "M.Tech CGPA" },
  ],
};

export const education = [
  {
    degree: "Master of Technology in Computer Science and Engineering (Machine Intelligence)",
    school: "PES University",
    place: "Bengaluru, Karnataka",
    period: "2025 – Present (Expected 2027)",
    grade: "CGPA: 8.14",
  },
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "ITM University",
    place: "Gwalior, Madhya Pradesh",
    period: "2021 – 2025",
    grade: "CGPA: 7.7",
  },
];

export const coursework = [
  "Data Structures and Algorithms",
  "Operating Systems",
  "Database Management Systems",
  "Computer Networks",
  "Software Development",
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Reinforcement Learning",
  "Artificial Intelligence",
];

/** Most recent first. `id` is used for links from other sections. */
export const experience = [
  {
    id: "exp-reflex",
    role: "Salesforce CRM & Automation Intern",
    company: "Reflex Solution",
    period: "Aug 2024 – Sep 2024",
    points: [
      "Configured and customized a Salesforce CRM using Objects, Fields, Relationships, Apex, and Workflow Automation to streamline business operations.",
      "Built a Garage Management System with appointment scheduling, customer management, billing, and feedback features.",
      "Designed dashboards and analytical reports to monitor business activities and give actionable customer insights.",
    ],
  },
  {
    id: "exp-learnbay",
    role: "Technical Writing Intern",
    company: "Learnbay (AI & Data Science)",
    period: "Nov 2023 – Jan 2025",
    points: [
      "Researched emerging technologies and translated complex technical concepts into clear, developer-friendly learning content.",
      "Created technical and educational content on programming, AI, ML, and data science.",
      "Built technical documentation and communication skills.",
    ],
  },
  {
    id: "exp-gdsc",
    role: "Technical Session Facilitator",
    company: "Google Developer Student Clubs (GDSC)",
    period: "2023",
    points: [
      "Delivered coding and technical sessions for junior students and supported peer learning.",
      "Took part in workshops, coding sessions, and developer community initiatives.",
    ],
  },
];

export const skills = [
  { id: "languages", icon: "code", title: "Programming Languages", items: ["Python", "C++", "JavaScript", "SQL", "Apex"] },
  { id: "ai", icon: "bot", title: "Artificial Intelligence", items: ["Generative AI", "Agentic AI", "AI Agents", "RAG", "LLMs"] },
  {
    id: "ml",
    icon: "brain",
    title: "Machine Learning",
    items: [
      "Scikit-learn",
      "Logistic Regression",
      "Random Forest",
      "Linear SVC",
      "Classification",
      "Predictive Analytics",
      "Data Preprocessing",
      "Feature Engineering",
      "Model Training",
      "Model Evaluation",
    ],
  },
  { id: "nlp", icon: "message", title: "NLP", items: ["TF-IDF", "NLTK", "Sentiment Analysis", "Text Classification", "VADER"] },
  { id: "data", icon: "activity", title: "Data & Visualization", items: ["NumPy", "Pandas", "Matplotlib", "Jupyter Notebook"] },
  { id: "frontend", icon: "palette", title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Streamlit"] },
  { id: "backend", icon: "server", title: "Backend & APIs", items: ["Node.js", "Express.js", "Flask", "REST APIs", "RESTful Services"] },
  { id: "databases", icon: "database", title: "Databases", items: ["MongoDB", "SQL"] },
  { id: "cloud", icon: "cloud", title: "Cloud & CRM", items: ["Salesforce CRM", "Salesforce Automation", "AWS Cloud Foundations"] },
  { id: "tools", icon: "wrench", title: "Developer Tools", items: ["Git", "GitHub", "VS Code", "Docker", "WSL"] },
  {
    id: "engineering",
    icon: "shield",
    title: "Software Engineering",
    items: ["Static Code Analysis", "AST", "Debugging", "Code Similarity Detection", "Software Testing"],
  },
  {
    id: "core",
    icon: "cpu",
    title: "Core CS Concepts",
    items: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks", "Software Development"],
  },
  {
    id: "professional",
    icon: "users",
    title: "Professional Skills",
    items: ["Leadership", "Teamwork", "Technical Writing", "Problem-Solving", "Research", "Communication"],
  },
] satisfies { id: string; icon: IconName; title: string; items: string[] }[];

export const projectCategories = ["AI/ML", "Full-Stack", "NLP", "CRM"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  id: string;
  title: string;
  badge?: string;
  description: string;
  categories: ProjectCategory[];
  icon: IconName;
  /** Short code-style caption shown in the preview area. */
  previewLabel: string;
  /** TODO: add a screenshot URL here to replace the generated preview. */
  image?: string;
  metrics?: { value: string; label: string }[];
  features: string[];
  future?: string[];
  contribution?: string[];
  tech: string[];
  /** TODO: replace with the project's own repository link. */
  github: string;
};

export const projects: Project[] = [
  {
    id: "codepulse",
    title: "CodePulse: AI Code Intelligence for Education",
    badge: "In Progress · M.Tech Major Project",
    description:
      "An AI-powered code review and analysis platform to improve software quality, security, and programming practices.",
    categories: ["AI/ML"],
    icon: "terminal",
    previewLabel: "codepulse.review(repo)",
    features: [
      "Multi-language code review pipeline",
      "AST analysis",
      "GitHub repository-level analysis",
      "Automated bug and security vulnerability detection",
      "Code quality scoring",
      "RAG-based coding guidance",
      "Beginner, intermediate, and advanced review modes",
      "Auto-fix recommendations",
      "Code similarity detection using lexical tokens and structural AST analysis (in development)",
    ],
    future: [
      "Full-stack integration",
      "Dynamic code execution",
      "Automated test case evaluation",
      "Personalized coding recommendations",
    ],
    tech: ["Python", "Streamlit", "AST", "Static Analysis", "Generative AI", "RAG", "GitHub Integration", "Docker"],
    github: "https://github.com/SnehaSharma090",
  },
  {
    id: "patient-complaints",
    title: "Patient Complaint Management & Analytics System",
    description:
      "A Flask-based AI/ML healthcare platform covering complaint classification, priority prediction, sentiment analysis, and emergency detection.",
    categories: ["AI/ML", "NLP"],
    icon: "activity",
    previewLabel: "classify(complaint) → priority",
    metrics: [
      { value: "92.3%", label: "Classification accuracy (TF-IDF + Logistic Regression)" },
      { value: "91%", label: "Priority-prediction accuracy (Random Forest)" },
    ],
    features: [
      "Automated categorization",
      "Emergency detection",
      "Sentiment analysis",
      "Priority prediction",
      "Real-time processing",
      "REST API integration",
    ],
    contribution: [
      "ML model development",
      "Dataset preprocessing",
      "Model training",
      "Performance evaluation",
      "Model integration",
    ],
    tech: [
      "Python",
      "Scikit-learn",
      "NLTK",
      "TF-IDF",
      "Logistic Regression",
      "Random Forest",
      "VADER",
      "Flask",
      "Pandas",
      "Matplotlib",
    ],
    github: "https://github.com/SnehaSharma090",
  },
  {
    id: "twitter-sentiment",
    title: "Twitter Sentiment & Emotion Analysis",
    description:
      "ML models trained and evaluated on a large corpus of tweets to classify text across multiple emotional categories.",
    categories: ["NLP", "AI/ML"],
    icon: "message",
    previewLabel: "sentiment(tweet) → emotion",
    metrics: [{ value: "88%", label: "Classification accuracy" }],
    features: [
      "Text preprocessing",
      "Feature engineering",
      "Sentiment classification",
      "Model performance evaluation",
    ],
    tech: ["Python", "NLP", "Scikit-learn", "Logistic Regression", "Linear SVC", "Matplotlib"],
    github: "https://github.com/SnehaSharma090",
  },
  {
    id: "food-donation",
    title: "MERN Food Donation & Distribution Platform",
    description: "A full-stack app that reduces food wastage by connecting food donors with NGOs.",
    categories: ["Full-Stack"],
    icon: "layers",
    previewLabel: "POST /api/donations",
    features: [
      "Donor and NGO management",
      "Food donation listings",
      "Role-based authentication",
      "Database integration",
      "RESTful API endpoints",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "REST API", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/SnehaSharma090",
  },
  {
    id: "garage-crm",
    title: "Salesforce Garage Management System",
    description:
      "A cloud CRM app that automates garage operations and improves customer relationship management.",
    categories: ["CRM"],
    icon: "cloud",
    previewLabel: "Appointment__c.schedule()",
    features: [
      "Customer management",
      "Vehicle records",
      "Service appointment scheduling",
      "Billing",
      "Customer feedback",
      "Workflow automation",
      "Reports",
      "Dashboards",
    ],
    tech: ["Salesforce CRM", "Apex", "Salesforce Objects", "Salesforce Automation"],
    github: "https://github.com/SnehaSharma090",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  icon: IconName;
  note?: string;
  /** e.g. "2024" — leave out until known. */
  date?: string;
  /** TODO: paste the certificate link here to show a "View Certificate" button. */
  certificateUrl?: string;
  /** Link to an entry elsewhere on the page, e.g. "#exp-learnbay". */
  relatedHref?: string;
  relatedLabel?: string;
};

export const certifications: Certification[] = [
  { title: "AWS Cloud Foundations", issuer: "Amazon Web Services", icon: "cloud" },
  { title: "Salesforce Administration and Developer Virtual Internship", issuer: "Salesforce", icon: "award" },
  {
    title: "Amazon ML Challenge",
    issuer: "Amazon",
    icon: "target",
    note: "Participated in a competitive machine learning challenge environment.",
  },
  {
    title: "Technical Writing Internship",
    issuer: "Learnbay",
    icon: "file",
    relatedHref: "#exp-learnbay",
    relatedLabel: "See experience",
  },
];

/**
 * Leadership and extracurricular highlights.
 * `tag` is the small label, `meta` the place or year, `points` the details under the summary.
 */
export const leadership = [
  {
    icon: "mic",
    tag: "Leadership",
    title: "Technical Session Facilitator, Google Developer Student Clubs",
    meta: "GDSC · 2023",
    description:
      "Planned and delivered coding and technical sessions for junior students as part of the campus developer community.",
    points: [
      "Explained programming concepts step by step and helped juniors debug their own code",
      "Took part in workshops, coding sessions and developer community initiatives",
      "Supported peer learning by answering questions during and after sessions",
    ],
  },
  {
    icon: "music",
    tag: "Performing arts",
    title: "1st Position, State-Level Dance Competitions",
    meta: "State level",
    description: "Won first place competing against dancers from across the state.",
    points: [
      "Performed on stage in front of judges and large audiences",
      "Built discipline, consistency and confidence through regular practice",
    ],
  },
  {
    icon: "trophy",
    tag: "Public speaking",
    title: "2nd Position, School-Level Debate Competitions",
    meta: "School level",
    description: "Placed second in debate, arguing a position clearly under time pressure.",
    points: [
      "Researched topics and structured arguments and rebuttals",
      "Strengthened the communication skills used today in presentations and technical writing",
    ],
  },
  {
    icon: "users",
    tag: "Teamwork",
    title: "Peer Collaboration in Competitive Learning Environments",
    meta: "University",
    description:
      "Worked with classmates in technical discussions, presentations and group activities across competitive learning environments.",
    points: [
      "Shared ideas and divided work within project and study groups",
      "Presented group work and took feedback from peers and faculty",
    ],
  },
] satisfies { icon: IconName; tag: string; title: string; meta: string; description: string; points: string[] }[];

/** Sections shown in the navigation bar, in order. */
export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];
