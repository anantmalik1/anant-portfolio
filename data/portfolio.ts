export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  accent: "cyan" | "violet" | "emerald";
  description: string;
  skills: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  accent?: "cyan" | "violet" | "emerald";
}

export interface FlagshipProject {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  repoUrl: string;
  repoLabel: string;
  stack: string[];
  accent: "cyan" | "violet" | "emerald";
  metrics: { label: string; value: string }[];
  highlights: string[];
  telemetryTag: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
}

export interface LabRepo {
  name: string;
  language: string;
  category: "AI Agents & Voice" | "RAG & NLP" | "Computer Vision & DL" | "ML & Data Science";
  description: string;
  repoUrl: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: string;
  accent: "cyan" | "violet" | "emerald";
  impactMetric?: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  metric: string;
  description: string;
  accent: "cyan" | "violet" | "emerald";
}

export const PROFILE = {
  name: "Anant Raj Malik",
  shortHandle: "ARM // AI-ML",
  headline: "AI-ML Engineer | Python Developer",
  location: "Muzaffarnagar, Uttar Pradesh, India",
  status: "Open to AI/ML Opportunities",
  phone: "+91-7300761628",
  email: "anantmalik124@gmail.com",
  github: {
    url: "https://github.com/anantmalik1",
    handle: "anantmalik1",
    publicRepos: 17,
    stars: 39,
  },
  linkedin: {
    url: "https://www.linkedin.com/in/anant-malik-553877292/",
    label: "anant-malik-553877292",
  },
  roles: [
    "AI-ML Engineer",
    "Hybrid RAG Architect",
    "Computer Vision Developer",
    "Python & FastAPI Engineer",
  ],
  summary:
    "Analytical AI-ML Engineer and Python Developer with hands-on experience building production-grade Hybrid RAG platforms, Multi-Agent AI architectures, Computer Vision systems, and scalable FastAPI backends. Proficient in Python, SQL, PyTorch, LangChain, LangGraph, FAISS, BM25, YOLOv11 (ONNX), and Docker. Proven track record of optimizing algorithms, securing multi-tenant APIs with JWT/RBAC, and deploying full-stack AI applications using Next.js, Three.js, AWS S3, and Hugging Face Spaces.",
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    code: "MOD_01 // CORE_LANG",
    accent: "cyan",
    description: "Core programming & relational query foundations for AI backends and pipelines.",
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    id: "genai-rag",
    title: "Generative AI & RAG",
    code: "MOD_02 // GENAI_RAG",
    accent: "violet",
    description:
      "Hybrid retrieval pipelines, cross-encoder reranking, stateful multi-agent orchestration, and evaluation.",
    skills: [
      "Hybrid RAG",
      "BM25",
      "FAISS",
      "Reciprocal Rank Fusion (RRF)",
      "PyTorch Cross-Encoder Reranking",
      "LangChain",
      "LangGraph",
      "Multi-Agent Systems",
      "Semantic Chunking",
      "RAGAS Evaluation",
      "Groq / OpenAI-Compatible APIs",
      "Mistral AI",
      "Prompt Engineering",
    ],
  },
  {
    id: "ml-cv",
    title: "ML & Computer Vision",
    code: "MOD_03 // VISION_ML",
    accent: "emerald",
    description:
      "Real-time edge inference, deep learning pipelines, statistical modeling, and NLP feature extraction.",
    skills: [
      "PyTorch",
      "YOLOv11",
      "ONNX Runtime",
      "OpenCV",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Supervised Learning",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "NLP",
      "TF-IDF",
      "EDA",
    ],
  },
  {
    id: "backend-security",
    title: "Backend, Security & DB",
    code: "MOD_04 // SYS_BACKEND",
    accent: "cyan",
    description:
      "Low-latency streaming APIs, zero-trust tenant isolation, relational/NoSQL persistence, and cloud object storage.",
    skills: [
      "FastAPI",
      "RESTful APIs",
      "SSE Streaming",
      "WebSockets",
      "JWT",
      "RBAC",
      "Multi-Tenant Architecture",
      "Query Optimization",
      "SDLC",
      "OOP",
      "DSA",
      "MySQL",
      "SQLite",
      "MongoDB",
      "AWS S3",
    ],
  },
  {
    id: "frontend-devops",
    title: "Frontend, DevOps & Tools",
    code: "MOD_05 // SPATIAL_OPS",
    accent: "violet",
    description:
      "Interactive 3D interfaces, containerized microservices, reproducible Python tooling, and cloud demos.",
    skills: [
      "Next.js",
      "React",
      "Three.js",
      "Framer Motion",
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "uv",
      "Hugging Face Spaces",
      "Streamlit",
      "Gradio",
      "Jupyter Notebook",
      "VS Code",
    ],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "docushield",
    title: "DocuShield — Multi-Tenant Hybrid RAG Platform",
    subtitle: "Zero-Trust Hybrid Retrieval, Cross-Encoder Reranking & 3D Vector Telemetry",
    date: "Dec 2026",
    repoUrl: "https://github.com/anantmalik1/docushield-hybrid-rag",
    repoLabel: "github.com/anantmalik1/docushield-hybrid-rag",
    stack: [
      "FastAPI",
      "PyTorch",
      "FAISS",
      "BM25",
      "Next.js",
      "Three.js",
      "MySQL",
      "AWS S3",
      "Docker",
    ],
    accent: "cyan",
    telemetryTag: "RAGAS_FAITHFULNESS: 95.4%",
    metrics: [
      { label: "RAGAS Faithfulness", value: "~95.4%" },
      { label: "Async PDF Limit", value: "150 MB" },
      { label: "Reranker", value: "MiniLM-L-6-v2" },
    ],
    highlights: [
      "Zero-trust multi-tenant Hybrid RAG combining BM25 lexical search, FAISS dense embeddings, Reciprocal Rank Fusion (RRF), and PyTorch Cross-Encoder reranking (ms-marco-MiniLM-L-6-v2).",
      "SSE-streamed answers with inline page citations and ~95.4% RAGAS faithfulness for verifiable enterprise document synthesis.",
      "Async ingestion pipeline supporting PDFs up to 150 MB with JWT + RBAC (Admin, Engineer, Viewer), AWS S3 storage, and real-time 3D vector telemetry.",
    ],
    architectureSummary:
      "Multi-tenant isolation enforced via JWT + RBAC guards every document upload, vector namespace, and streaming query across lexical + dense retrieval stages.",
    architectureNodes: [
      {
        id: "ingest",
        label: "Async Ingestion & Auth",
        detail: "FastAPI · JWT + RBAC (Admin/Engineer/Viewer) · AWS S3 · PDFs up to 150 MB",
        accent: "cyan",
      },
      {
        id: "index",
        label: "Dual-Index Hybrid Store",
        detail: "Semantic Chunking · BM25 Lexical Index + FAISS Dense Vectors · MySQL Metadata",
        accent: "violet",
      },
      {
        id: "rerank",
        label: "RRF + Cross-Encoder",
        detail: "Reciprocal Rank Fusion · PyTorch ms-marco-MiniLM-L-6-v2 Reranking",
        accent: "emerald",
      },
      {
        id: "stream",
        label: "SSE Citations & 3D HUD",
        detail: "Token-streamed answers · Inline Page Citations · ~95.4% RAGAS · Next.js + Three.js",
        accent: "cyan",
      },
    ],
  },
  {
    id: "crowdshield",
    title: "CrowdShield AI — Stampede Early-Warning System",
    subtitle: "CPU-Optimized YOLOv11n ONNX Surveillance & 3D Spatial Command Center",
    date: "Dec 2026",
    repoUrl: "https://github.com/anantmalik1/CrowdShield-AI",
    repoLabel: "github.com/anantmalik1/CrowdShield-AI",
    stack: [
      "Python",
      "FastAPI",
      "YOLOv11n (ONNX Runtime)",
      "OpenCV",
      "WebSockets",
      "React",
      "Three.js",
    ],
    accent: "emerald",
    telemetryTag: "CV_PIPELINE: YOLOv11n_ONNX",
    metrics: [
      { label: "Inference Engine", value: "ONNX CPU" },
      { label: "Transport", value: "WebSockets" },
      { label: "Alert Channel", value: "Telegram Bot" },
    ],
    highlights: [
      "Real-time multi-camera crowd surveillance and stampede early-warning pipeline combining YOLOv11n (ONNX Runtime) with OpenCV optical-flow motion analysis optimized for CPU.",
      "Low-latency FastAPI + WebSocket telemetry streaming live crowd density, velocity, and anomaly scores directly to a 3D Spatial Command Center.",
      "Automated Telegram Bot API incident alerts dispatched with annotated snapshots upon threshold breaches.",
    ],
    architectureSummary:
      "Multi-camera frames pass through CPU-accelerated ONNX detection and optical-flow tracking before fanning out to WebSocket 3D visualization and automated alerting.",
    architectureNodes: [
      {
        id: "cams",
        label: "Multi-Camera Feed Ingest",
        detail: "OpenCV Frame Capture · Multi-Stream Synchronization",
        accent: "emerald",
      },
      {
        id: "yolo",
        label: "YOLOv11n ONNX + Optical Flow",
        detail: "CPU-Optimized ONNX Runtime · Crowd Velocity & Density Estimation",
        accent: "cyan",
      },
      {
        id: "ws",
        label: "FastAPI WebSocket Telemetry",
        detail: "Low-Latency Density, Velocity & Anomaly Score Stream",
        accent: "violet",
      },
      {
        id: "alert",
        label: "3D Command & Telegram Alerts",
        detail: "React + Three.js Spatial HUD · Telegram Bot API Annotated Snapshots",
        accent: "emerald",
      },
    ],
  },
  {
    id: "mais",
    title: "M.A.I.S. — Multi-Agent Intelligence System",
    subtitle: "Stateful LangGraph Orchestration Across Specialized Research Agents",
    date: "Apr 2026",
    repoUrl: "https://github.com/anantmalik1/Multi-Agent-System",
    repoLabel: "github.com/anantmalik1/Multi-Agent-System",
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "Mistral AI",
      "Tavily Search",
      "Streamlit",
      "Hugging Face Spaces",
    ],
    accent: "violet",
    telemetryTag: "AGENTS: SEARCH→READER→WRITER→CRITIC",
    metrics: [
      { label: "Orchestrator", value: "LangGraph" },
      { label: "Active Agents", value: "4 Roles" },
      { label: "Hosting", value: "HF Spaces" },
    ],
    highlights: [
      "Autonomous multi-agent research system where specialized agents (Search, Reader, Writer, Critic) collaborate for real-time web research, scraping, synthesis, and automated report generation.",
      "Stateful LangGraph execution graph enabling iterative reflection and quality verification loops powered by Mistral AI and Tavily Search.",
      "Deployed with an interactive Streamlit interface on Hugging Face Spaces for transparent step-by-step agent inspection.",
    ],
    architectureSummary:
      "Stateful directed graph coordinates specialized LLM roles with reflection loops between synthesis and critique before emitting final intelligence reports.",
    architectureNodes: [
      {
        id: "search",
        label: "Search Agent",
        detail: "Tavily Search · Real-Time Query Decomposition & Source Discovery",
        accent: "violet",
      },
      {
        id: "reader",
        label: "Reader Agent",
        detail: "Web Scraping · Context Extraction & Fact Filtering",
        accent: "cyan",
      },
      {
        id: "writer",
        label: "Writer Agent",
        detail: "LangChain + Mistral AI · Structured Synthesis & Drafting",
        accent: "emerald",
      },
      {
        id: "critic",
        label: "Critic Agent (LangGraph Loop)",
        detail: "Automated Verification · Iterative Refinement · Streamlit HF Spaces",
        accent: "violet",
      },
    ],
  },
];

export const LAB_REPOS: LabRepo[] = [
  {
    name: "Sentra-Modular-offline-Voice-Assistant",
    language: "TypeScript",
    category: "AI Agents & Voice",
    description: "Modular offline voice assistant architecture engineered in TypeScript.",
    repoUrl: "https://github.com/anantmalik1/Sentra-Modular-offline-Voice-Assistant",
    tags: ["TypeScript", "Offline Voice", "Modular"],
  },
  {
    name: "City-AI-Agent",
    language: "Python",
    category: "AI Agents & Voice",
    description: "All-in-one AI assistant for intelligent Q&A, real-time weather, and news retrieval.",
    repoUrl: "https://github.com/anantmalik1/City-AI-Agent",
    tags: ["Python", "AI Agent", "Weather & News"],
  },
  {
    name: "Neuro-Rag-AI",
    language: "Python",
    category: "RAG & NLP",
    description: "RAG document Q&A pipeline built with LangChain, ChromaDB, Mistral AI, and Streamlit.",
    repoUrl: "https://github.com/anantmalik1/Neuro-Rag-AI",
    tags: ["LangChain", "ChromaDB", "Mistral AI", "Streamlit"],
  },
  {
    name: "neuraldocs-ai",
    language: "Python",
    category: "RAG & NLP",
    description: "Neural document Q&A system combining LangChain, ChromaDB, Mistral AI, and Streamlit.",
    repoUrl: "https://github.com/anantmalik1/neuraldocs-ai",
    tags: ["LangChain", "ChromaDB", "Mistral AI", "Streamlit"],
  },
  {
    name: "Sentra-AI-chatbot",
    language: "Python",
    category: "AI Agents & Voice",
    description: "Conversational AI chatbot system built with Python.",
    repoUrl: "https://github.com/anantmalik1/Sentra-AI-chatbot",
    tags: ["Python", "Chatbot", "NLP"],
  },
  {
    name: "Emotion-AI-usnig-NLP",
    language: "Jupyter Notebook",
    category: "RAG & NLP",
    description: "Natural language processing pipeline for text emotion classification.",
    repoUrl: "https://github.com/anantmalik1/Emotion-AI-usnig-NLP",
    tags: ["NLP", "Jupyter", "Classification"],
  },
  {
    name: "next_word_prediction",
    language: "Jupyter Notebook",
    category: "RAG & NLP",
    description: "Sequence modeling experiment for next-word prediction.",
    repoUrl: "https://github.com/anantmalik1/next_word_prediction",
    tags: ["NLP", "Sequence Model", "Jupyter"],
  },
  {
    name: "cnn-mnist-digit-classifier",
    language: "Python",
    category: "Computer Vision & DL",
    description: "Convolutional Neural Network for handwritten MNIST digit recognition.",
    repoUrl: "https://github.com/anantmalik1/cnn-mnist-digit-classifier",
    tags: ["CNN", "Computer Vision", "MNIST"],
  },
  {
    name: "Trader-Sentiment-Analysis",
    language: "Jupyter Notebook",
    category: "ML & Data Science",
    description: "Exploratory data analysis correlating trader behavior with Bitcoin Fear & Greed Index.",
    repoUrl: "https://github.com/anantmalik1/Trader-Sentiment-Analysis",
    tags: ["EDA", "Fear & Greed Index", "Pandas"],
  },
  {
    name: "Heart-Disease-Model-ML-",
    language: "Python",
    category: "ML & Data Science",
    description: "K-Nearest Neighbors heart disease prediction web application built with Streamlit.",
    repoUrl: "https://github.com/anantmalik1/Heart-Disease-Model-ML-",
    tags: ["KNN", "Scikit-learn", "Streamlit"],
  },
  {
    name: "insurance-ml-feature-engineering",
    language: "Jupyter Notebook",
    category: "ML & Data Science",
    description: "Applied feature engineering and ML modeling workflow on insurance datasets.",
    repoUrl: "https://github.com/anantmalik1/insurance-ml-feature-engineering",
    tags: ["Feature Engineering", "ML", "Jupyter"],
  },
  {
    name: "World_Population_Analysis",
    language: "Jupyter Notebook",
    category: "ML & Data Science",
    description: "Exploratory data analysis and demographic trend visualization on world population.",
    repoUrl: "https://github.com/anantmalik1/World_Population_Analysis",
    tags: ["EDA", "Data Analysis", "Jupyter"],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "unlox",
    role: "Campus Ambassador",
    organization: "Unlox Academy",
    period: "Mar 2026 – Apr 2026",
    location: "Remote",
    type: "Part-time",
    accent: "violet",
    impactMetric: "Community & Outreach",
    highlights: [
      "Promoted the Job Bridge Program across student cohorts and technical communities.",
      "Drove peer engagement and coordinated active student groups.",
    ],
  },
  {
    id: "intern-geek",
    role: "Python Intern",
    organization: "Intern GEEK",
    period: "Sep 2025 – Oct 2025",
    location: "Remote",
    type: "Internship",
    accent: "cyan",
    impactMetric: "+22% Runtime Perf · -18% Debug Time",
    highlights: [
      "Designed scalable Python solutions using Object-Oriented Programming (OOP) and Data Structures & Algorithms (DSA).",
      "Improved runtime execution performance by 22% through algorithmic refactoring and optimization.",
      "Reduced debugging and issue-resolution time by 18% via structured unit testing and validation pipelines.",
    ],
  },
  {
    id: "intern-pe",
    role: "Python Programming Intern",
    organization: "Intern Pe",
    period: "Jul 2025 – Aug 2025",
    location: "Remote",
    type: "Internship",
    accent: "emerald",
    impactMetric: "+15% Code Efficiency · 50+ DSA Problems",
    highlights: [
      "Built modular Python applications following standard Software Development Life Cycle (SDLC) practices.",
      "Increased code efficiency and maintainability by 15%.",
      "Solved 50+ algorithmic and Data Structures & Algorithms (DSA) problems.",
    ],
  },
];

export const EDUCATION = {
  institution: "Quantum University, Roorkee",
  degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
  period: "2023 – 2027",
  cgpa: "6.90 / 10",
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "event-organizer",
    title: "Technical Event Organizer",
    subtitle: "Coding & Aptitude Competitions",
    date: "2025",
    metric: "150+ Participants",
    description:
      "Led coding and aptitude competitions, designing problem sets and managing structured evaluations for 150+ participants.",
    accent: "cyan",
  },
  {
    id: "ai-workshop",
    title: "AI Workshop / Webinar",
    subtitle: "Building Your Own College AI Assistant",
    date: "Mar 2026",
    metric: "LLM Orchestration",
    description:
      'Completed hands-on session on "Building Your Own College AI Assistant" focusing on LLM orchestration and workflow automation.',
    accent: "violet",
  },
];

export const TELEMETRY_TICKER_ITEMS = [
  "NODE_ZONE::01 [HERO_CORE]",
  "HYBRID_RAG::BM25+FAISS+RRF",
  "RERANKER::ms-marco-MiniLM-L-6-v2",
  "RAGAS_FAITHFULNESS::95.4%",
  "CV_INFERENCE::YOLOv11n_ONNX_CPU",
  "AGENT_GRAPH::SEARCH>READER>WRITER>CRITIC",
  "SECURITY::ZERO_TRUST_JWT_RBAC",
  "LOCATION::MUZAFFARNAGAR_UP_IN",
  "GITHUB::anantmalik1 [17_REPOS | 39_STARS]",
];
