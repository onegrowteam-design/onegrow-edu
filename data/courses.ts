export type CourseCategory =
  | "Full-Stack"
  | "Cloud & DevOps"
  | "AI & ML"
  | "Cybersecurity"
  | "Data Engineering";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface CourseModule {
  title: string;
  duration: string;
  lessons: string[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  level: CourseLevel;
  format: "Live + Self-Paced" | "Self-Paced Pro";
  badge?: string;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  duration: string;
  lessonsCount: number;
  projectsCount: number;
  priceInr: number;
  originalPriceInr: number;
  priceUsd: number;
  originalPriceUsd: number;
  accentColor: string;
  techStack: string[];
  instructor: {
    name: string;
    role: string;
    experience: string;
  };
  outcomes: string[];
  modules: CourseModule[];
}

export interface LearningPath {
  id: string;
  title: string;
  role: string;
  duration: string;
  coursesCount: number;
  description: string;
  skills: string[];
  salaryRange: string;
  courseIds: string[];
}

export const COURSES: Course[] = [
  {
    id: "cloud-devops-architect",
    slug: "cloud-devops-kubernetes-mastery",
    title: "Production Cloud & DevOps Engineering",
    subtitle:
      "Master AWS, Docker, Kubernetes, Terraform, and GitHub Actions by deploying fault-tolerant microservices.",
    category: "Cloud & DevOps",
    level: "Intermediate",
    format: "Live + Self-Paced",
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 1240,
    studentsCount: 6420,
    duration: "14 Weeks",
    lessonsCount: 96,
    projectsCount: 6,
    priceInr: 7999,
    originalPriceInr: 15999,
    priceUsd: 99,
    originalPriceUsd: 199,
    accentColor: "from-blue-600 to-indigo-600",
    techStack: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus"],
    instructor: {
      name: "Aarav Mehta",
      role: "Principal SRE & Cloud Architect",
      experience: "11+ yrs • Ex-Atlassian",
    },
    outcomes: [
      "Architect multi-region AWS infrastructure using Terraform IaC",
      "Deploy & autoscale microservices on production EKS Kubernetes clusters",
      "Build zero-downtime CI/CD pipelines with GitHub Actions & ArgoCD",
      "Implement full observability with Prometheus, Grafana & OpenTelemetry",
    ],
    modules: [
      {
        title: "Module 1: Linux Internals, Networking & Containers",
        duration: "3 Weeks",
        lessons: [
          "Linux process management, systemd & network namespaces",
          "Docker multi-stage builds & image security scanning",
          "Container networking, volumes & Docker Compose stacks",
        ],
      },
      {
        title: "Module 2: AWS Cloud & Terraform IaC",
        duration: "4 Weeks",
        lessons: [
          "VPC design, subnets, NAT gateways & IAM least-privilege",
          "Terraform state management, modules & workspaces",
          "Automated RDS, S3, CloudFront & ALB provisioning",
        ],
      },
      {
        title: "Module 3: Kubernetes & GitOps in Production",
        duration: "4 Weeks",
        lessons: [
          "Pods, Deployments, Ingress, HPA & Helm charts",
          "EKS cluster operations, RBAC & secrets management",
          "GitOps continuous delivery with ArgoCD & rollbacks",
        ],
      },
      {
        title: "Module 4: Observability & Capstone",
        duration: "3 Weeks",
        lessons: [
          "Prometheus metrics, Alertmanager & Grafana dashboards",
          "Centralized logging & distributed tracing",
          "Capstone: High-availability e-commerce platform deployment",
        ],
      },
    ],
  },
  {
    id: "fullstack-nextjs-system",
    slug: "fullstack-nextjs-typescript-systems",
    title: "Full-Stack Next.js & Distributed Systems",
    subtitle:
      "Build scalable SaaS products with Next.js, TypeScript, PostgreSQL, Redis, and payment integrations.",
    category: "Full-Stack",
    level: "Intermediate",
    format: "Live + Self-Paced",
    badge: "Most Popular",
    rating: 4.9,
    reviewsCount: 980,
    studentsCount: 5310,
    duration: "12 Weeks",
    lessonsCount: 84,
    projectsCount: 5,
    priceInr: 6999,
    originalPriceInr: 13999,
    priceUsd: 89,
    originalPriceUsd: 179,
    accentColor: "from-sky-600 to-blue-600",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Tailwind CSS"],
    instructor: {
      name: "Riya Sharma",
      role: "Staff Frontend & Systems Engineer",
      experience: "9+ yrs • Ex-Razorpay",
    },
    outcomes: [
      "Design type-safe full-stack apps with Next.js App Router & Server Actions",
      "Model relational schemas in PostgreSQL with indexing & query optimization",
      "Implement auth, RBAC, rate-limiting with Redis, and webhook-driven billing",
      "Ship production SaaS with automated Playwright & Vitest suites",
    ],
    modules: [
      {
        title: "Module 1: Advanced TypeScript & React Architecture",
        duration: "3 Weeks",
        lessons: [
          "Type-level programming, generics & discriminated unions",
          "Server Components vs Client Components & streaming SSR",
          "Accessible design systems with Tailwind CSS",
        ],
      },
      {
        title: "Module 2: Databases, Caching & API Design",
        duration: "4 Weeks",
        lessons: [
          "PostgreSQL schema design, transactions & Prisma ORM",
          "Redis caching strategies, queues & rate-limiting",
          "Secure authentication, OAuth2 & session management",
        ],
      },
      {
        title: "Module 3: Payments, Real-Time & Deployment",
        duration: "5 Weeks",
        lessons: [
          "Stripe/Razorpay subscriptions & idempotent webhooks",
          "Real-time collaboration with WebSockets",
          "Capstone: Multi-tenant SaaS analytics platform",
        ],
      },
    ],
  },
  {
    id: "ai-llm-engineering",
    slug: "applied-ai-llm-rag-engineering",
    title: "Applied AI, LLMs & Production RAG",
    subtitle:
      "Engineer enterprise AI agents, fine-tune open-weight models, and deploy low-latency RAG pipelines.",
    category: "AI & ML",
    level: "Advanced",
    format: "Live + Self-Paced",
    badge: "New Cohort",
    rating: 4.8,
    reviewsCount: 640,
    studentsCount: 3890,
    duration: "10 Weeks",
    lessonsCount: 72,
    projectsCount: 5,
    priceInr: 8999,
    originalPriceInr: 17999,
    priceUsd: 119,
    originalPriceUsd: 229,
    accentColor: "from-violet-600 to-indigo-600",
    techStack: ["Python", "PyTorch", "LangGraph", "Qdrant", "FastAPI", "vLLM"],
    instructor: {
      name: "Dr. Kabir Verma",
      role: "Lead ML Engineer",
      experience: "10+ yrs • PhD AI Systems",
    },
    outcomes: [
      "Build hybrid semantic + BM25 RAG pipelines with reranking & citations",
      "Orchestrate multi-step tool-calling AI agents with guardrails",
      "Fine-tune Llama/Mistral models using QLoRA & evaluate with benchmarks",
      "Serve quantized models at scale with vLLM & FastAPI",
    ],
    modules: [
      {
        title: "Module 1: Embeddings, Vector DBs & Hybrid RAG",
        duration: "3 Weeks",
        lessons: [
          "Chunking strategies, dense & sparse embeddings",
          "Qdrant/pgvector indexing & cross-encoder reranking",
          "RAG evaluation metrics (faithfulness, recall, latency)",
        ],
      },
      {
        title: "Module 2: Agentic Workflows & Fine-Tuning",
        duration: "4 Weeks",
        lessons: [
          "Structured outputs, tool calling & LangGraph state machines",
          "LoRA / QLoRA fine-tuning & synthetic dataset curation",
          "Prompt injection defense & output guardrails",
        ],
      },
      {
        title: "Module 3: Inference Optimization & Capstone",
        duration: "3 Weeks",
        lessons: [
          "KV-cache, continuous batching & vLLM deployment",
          "Capstone: Autonomous enterprise knowledge assistant",
        ],
      },
    ],
  },
  {
    id: "cybersecurity-soc-pentest",
    slug: "ethical-hacking-cloud-cybersecurity",
    title: "Offensive Security & Cloud Defense",
    subtitle:
      "Learn web app penetration testing, network forensics, SIEM operations, and cloud security hardening.",
    category: "Cybersecurity",
    level: "Beginner",
    format: "Self-Paced Pro",
    rating: 4.8,
    reviewsCount: 520,
    studentsCount: 2940,
    duration: "10 Weeks",
    lessonsCount: 68,
    projectsCount: 4,
    priceInr: 5999,
    originalPriceInr: 11999,
    priceUsd: 79,
    originalPriceUsd: 149,
    accentColor: "from-emerald-600 to-teal-600",
    techStack: ["Kali Linux", "Burp Suite", "Wireshark", "OWASP", "Splunk", "AWS Security"],
    instructor: {
      name: "Vikram Nair",
      role: "Principal Security Researcher",
      experience: "12+ yrs • OSCP, CISSP",
    },
    outcomes: [
      "Identify & exploit OWASP Top 10 vulnerabilities ethically",
      "Perform network packet analysis & threat hunting with Wireshark",
      "Write SIEM detection rules and incident response playbooks",
      "Audit cloud IAM, S3, and Kubernetes clusters for misconfigurations",
    ],
    modules: [
      {
        title: "Module 1: Networking, Linux & Recon",
        duration: "3 Weeks",
        lessons: [
          "TCP/IP packet inspection with Wireshark",
          "Active & passive reconnaissance with Nmap & OSINT",
        ],
      },
      {
        title: "Module 2: Web App Pentesting (OWASP Top 10)",
        duration: "4 Weeks",
        lessons: [
          "SQLi, XSS, SSRF, IDOR & auth bypass labs in Burp Suite",
          "API security testing & JWT vulnerabilities",
        ],
      },
      {
        title: "Module 3: Blue Team, SIEM & Cloud Hardening",
        duration: "3 Weeks",
        lessons: [
          "Log correlation, threat detection & incident response",
          "Capstone: Full red-team & blue-team audit report",
        ],
      },
    ],
  },
  {
    id: "data-engineering-spark",
    slug: "modern-data-engineering-spark-dbt",
    title: "Modern Data Engineering & Streaming",
    subtitle:
      "Design petabyte-scale data pipelines with Apache Spark, Kafka, Airflow, dbt, and Snowflake.",
    category: "Data Engineering",
    level: "Intermediate",
    format: "Live + Self-Paced",
    badge: "High Demand",
    rating: 4.9,
    reviewsCount: 470,
    studentsCount: 2480,
    duration: "11 Weeks",
    lessonsCount: 78,
    projectsCount: 4,
    priceInr: 7499,
    originalPriceInr: 14999,
    priceUsd: 95,
    originalPriceUsd: 189,
    accentColor: "from-amber-600 to-orange-600",
    techStack: ["Python", "Apache Spark", "Kafka", "Airflow", "dbt", "Snowflake"],
    instructor: {
      name: "Neha Kulkarni",
      role: "Staff Data Platform Engineer",
      experience: "9+ yrs • Ex-Flipkart",
    },
    outcomes: [
      "Build real-time streaming ingestion pipelines with Apache Kafka",
      "Process large-scale batch datasets efficiently using PySpark",
      "Orchestrate reliable DAGs in Apache Airflow with data quality checks",
      "Model analytics-ready warehouses in Snowflake using dbt",
    ],
    modules: [
      {
        title: "Module 1: Data Modeling & SQL Mastery",
        duration: "3 Weeks",
        lessons: [
          "Dimensional modeling, slowly changing dimensions & Parquet",
          "Window functions, CTEs & warehouse query tuning",
        ],
      },
      {
        title: "Module 2: Distributed Processing with Spark & Kafka",
        duration: "4 Weeks",
        lessons: [
          "PySpark transformations, partitioning & memory tuning",
          "Kafka producers, consumers & Structured Streaming",
        ],
      },
      {
        title: "Module 3: Orchestration with Airflow & dbt",
        duration: "4 Weeks",
        lessons: [
          "Airflow DAGs, sensors & failure alerting",
          "dbt transformations, tests & lineage documentation",
        ],
      },
    ],
  },
  {
    id: "dsa-system-design-pro",
    slug: "dsa-low-high-level-system-design",
    title: "DSA & System Design for Top Tech",
    subtitle:
      "Crack senior engineering interviews with structured DSA patterns, LLD, and distributed HLD.",
    category: "Full-Stack",
    level: "Beginner",
    format: "Self-Paced Pro",
    rating: 4.9,
    reviewsCount: 1510,
    studentsCount: 8120,
    duration: "16 Weeks",
    lessonsCount: 120,
    projectsCount: 8,
    priceInr: 4999,
    originalPriceInr: 9999,
    priceUsd: 65,
    originalPriceUsd: 129,
    accentColor: "from-slate-700 to-slate-900",
    techStack: ["TypeScript", "Java", "C++", "Redis", "Kafka", "System Design"],
    instructor: {
      name: "Siddharth Rao",
      role: "Engineering Manager",
      experience: "13+ yrs • Ex-Microsoft",
    },
    outcomes: [
      "Master 18 core problem-solving patterns across trees, graphs & DP",
      "Design clean OOP architectures & SOLID low-level systems",
      "Architect distributed systems: rate limiters, feeds, chat & URL shorteners",
      "Practice with 30+ annotated mock interview walkthroughs",
    ],
    modules: [
      {
        title: "Module 1: Core Data Structures & Patterns",
        duration: "6 Weeks",
        lessons: [
          "Sliding window, two pointers, binary search & recursion",
          "Trees, tries, heaps & graph traversal algorithms",
        ],
      },
      {
        title: "Module 2: Dynamic Programming & Low-Level Design",
        duration: "5 Weeks",
        lessons: [
          "1D/2D DP, memoization & state transitions",
          "Design patterns: Factory, Strategy, Observer & Parking Lot LLD",
        ],
      },
      {
        title: "Module 3: High-Level Distributed System Design",
        duration: "5 Weeks",
        lessons: [
          "Consistent hashing, sharding, replication & CAP theorem",
          "Case studies: Distributed cache, notification engine & video streaming",
        ],
      },
    ],
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "path-cloud",
    title: "Cloud & DevOps Architect Track",
    role: "Site Reliability / Cloud Engineer",
    duration: "24 Weeks",
    coursesCount: 2,
    description:
      "Go from Linux & networking fundamentals to designing multi-region AWS, Terraform, and Kubernetes clusters.",
    skills: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"],
    salaryRange: "₹18L – ₹38L / $125k+",
    courseIds: ["cloud-devops-kubernetes-mastery", "cybersecurity-soc-pentest"],
  },
  {
    id: "path-fullstack-ai",
    title: "AI-Native Full-Stack Engineer",
    role: "Senior Product / AI Engineer",
    duration: "22 Weeks",
    coursesCount: 2,
    description:
      "Combine production Next.js & distributed backends with LLM agents, vector search, and RAG pipelines.",
    skills: ["Next.js", "TypeScript", "PostgreSQL", "PyTorch", "LangGraph"],
    salaryRange: "₹20L – ₹45L / $140k+",
    courseIds: ["fullstack-nextjs-typescript-systems", "applied-ai-llm-rag-engineering"],
  },
  {
    id: "path-data",
    title: "Data & Platform Engineering Track",
    role: "Data Platform Engineer",
    duration: "20 Weeks",
    coursesCount: 2,
    description:
      "Build real-time streaming pipelines, lakehouse architectures, and rock-solid system design foundations.",
    skills: ["PySpark", "Kafka", "Airflow", "dbt", "System Design"],
    salaryRange: "₹16L – ₹36L / $120k+",
    courseIds: ["modern-data-engineering-spark-dbt", "dsa-low-high-level-system-design"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Pranav Joshi",
    transition: "QA Analyst → DevOps Engineer at Cred",
    quote:
      "The Kubernetes and Terraform labs weren't toy demos—we debugged real broken clusters. That hands-on confidence helped me clear 4 rounds of interviews.",
    course: "Production Cloud & DevOps Engineering",
  },
  {
    name: "Ananya Iyer",
    transition: "Junior Dev → Full-Stack Engineer at Freshworks",
    quote:
      "Building a multi-tenant SaaS with PostgreSQL indexing, Redis rate-limiting, and Stripe webhooks made my portfolio stand out immediately.",
    course: "Full-Stack Next.js & Distributed Systems",
  },
  {
    name: "Rohan Deshmukh",
    transition: "Backend Dev → AI Systems Engineer",
    quote:
      "Most AI courses stop at basic API wrappers. TechIT taught us hybrid RAG evaluation, QLoRA fine-tuning, and vLLM serving under real latency budgets.",
    course: "Applied AI, LLMs & Production RAG",
  },
];

export const FAQS = [
  {
    q: "Are the courses live, self-paced, or both?",
    a: "Flagship cohorts include weekend live mentorship sessions, code reviews, and doubt-clearing alongside lifetime access to HD recorded modules and cloud labs.",
  },
  {
    q: "Do I get hands-on projects and a verified certificate?",
    a: "Yes. Every course includes 4–8 production-grade projects hosted on GitHub and a verifiable completion certificate upon passing the capstone evaluation.",
  },
  {
    q: "What if I miss a live class or need extra help?",
    a: "All live sessions are recorded and uploaded within 2 hours. You also get dedicated Discord/community mentor support and 1-on-1 office hours.",
  },
  {
    q: "Is there a refund or course-switch policy?",
    a: "We offer a no-questions-asked 7-day refund guarantee on all self-paced and cohort enrollments, plus free batch transfers if your schedule changes.",
  },
];
