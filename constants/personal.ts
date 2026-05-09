/**
 * Source-of-truth profile content. Mapped in `data.ts` / `experience.ts`.
 */

export const personalInfo = {
  name: "Sheshasaibaba Gujjari",
  title: "Senior Full Stack Software Engineer",
  location: "Canada (Remote-ready)",
  phone: "306-880-5568",
  email: "sheshasaibabagujjari@gmail.com",
  github: "https://github.com/sheshasaibaba",
  linkedin: "https://www.linkedin.com/in/sheshasaibaba-gujjari-05716b2a5/",
  resumeUrl: "/resume.pdf",
  bio: "Senior Software Engineer with 7 years of full-stack experience. Architected high-availability systems, real-time AI orchestration layers, and localized LLM pipelines on AWS. Focused on measurable impact: 60% query latency reduction, 90% bundle size cuts, and a 92% automated extraction success rate.",
} as const;

/** Rich About section (hero uses `bio`; this is the full narrative). */
export const aboutContent = {
  lead:
    "Senior Software Engineer with 7 years of full-stack experience. Architected high-availability systems, real-time AI orchestration layers, and localized LLM pipelines on AWS. Focused on measurable impact: 60% query latency reduction, 90% bundle size cuts, and a 92% automated extraction success rate.",
  pillars: [
    {
      title: "Systems performance",
      body: "I track down broken or slow systems and fix the root cause. MongoDB replica sets, PM2 cluster tuning, compound index design, DOM virtualization — I find the bottleneck and eliminate it with numbers to back it up.",
    },
    {
      title: "Full-spectrum engineering",
      body: "From WCAG-compliant Angular/React UIs for 15+ colleges in the SBCTC portal, to React Native mobile apps, to real-time Socket.io orchestration layers, and pre-production Azure VM environments.",
    },
    {
      title: "AI pipeline architecture",
      body: "I built 40+ end-to-end IDP pipelines with custom OCR logic, NLP training, and a multi-stage LLM verification loop on AWS that achieved a 92% automated extraction success rate across 8,000+ college transcript templates.",
    },
  ],
} as const;

/** Stack logos: `lib/tech-stack-icons.tsx` (react-icons). Only Zustand uses `public/icons/zustand.svg`. */
export const techStackSource = [
  {
    category: "Languages",
    emoji: "💬",
    items: [
      { label: "TypeScript", emoji: "📘" },
      { label: "JavaScript (ES6+)", emoji: "🟨" },
      { label: "Java (Spring Boot)", emoji: "☕" },
      { label: "Python", emoji: "🐍" },
      { label: "SQL", emoji: "🗃️" },
      { label: "Solidity", emoji: "⛓️" },
    ],
  },
  {
    category: "Frontend",
    emoji: "🖥️",
    items: [
      { label: "React", emoji: "⚛️" },
      { label: "Next.js", emoji: "▲" },
      { label: "Vite", emoji: "⚡" },
      { label: "Angular (v8–14)", emoji: "🅰️" },
      { label: "React Native", emoji: "📱" },
      { label: "React Flow / Dagre", emoji: "🔀" },
      { label: "Zustand", emoji: "🐻" },
      { label: "TanStack Query", emoji: "🔁" },
      { label: "Highcharts", emoji: "📊" },
      { label: "Angular CDK", emoji: "🧩" },
      { label: "HTML5 / CSS3", emoji: "📝" },
    ],
  },
  {
    category: "Backend & security",
    emoji: "🔐",
    items: [
      { label: "Node.js", emoji: "🟢" },
      { label: "Express.js", emoji: "🚂" },
      { label: "FastAPI", emoji: "⚡" },
      { label: "Spring Boot / Security", emoji: "🍃" },
      { label: "JWT / OAuth 2.0 (Okta/OIDC)", emoji: "🪪" },
      { label: "Hibernate", emoji: "🧱" },
      { label: "RabbitMQ", emoji: "🐰" },
      { label: "Spring Batch", emoji: "📦" },
      { label: "REST API design", emoji: "🔌" },
    ],
  },
  {
    category: "AI & data",
    emoji: "🧠",
    items: [
      { label: "LangChain", emoji: "⛓️" },
      { label: "RAG", emoji: "🔎" },
      { label: "FAISS", emoji: "🧮" },
      { label: "Ollama", emoji: "🦙" },
      { label: "NLP / OCR", emoji: "📄" },
      { label: "InsightFace / DeepFace", emoji: "👤" },
      { label: "Scikit-learn", emoji: "📐" },
      { label: "Pandas / NumPy", emoji: "📈" },
      { label: "PostgreSQL", emoji: "🐘" },
      { label: "MongoDB", emoji: "🍃" },
    ],
  },
  {
    category: "Cloud & DevOps",
    emoji: "☁️",
    items: [
      { label: "AWS (S3, EC2, Lambda, EKS, CloudWatch)", emoji: "🟠" },
      { label: "Azure VMs", emoji: "🔷" },
      { label: "Google Cloud Run", emoji: "🏃" },
      { label: "Docker", emoji: "🐳" },
      { label: "PM2 Cluster Mode", emoji: "🔄" },
      { label: "GitHub Actions", emoji: "🚀" },
      { label: "Linux", emoji: "🛠️" },
    ],
  },
  {
    category: "Testing",
    emoji: "🧪",
    items: [
      { label: "Jest", emoji: "✅" },
      { label: "Vitest", emoji: "⚡" },
      { label: "Cypress", emoji: "🌲" },
      { label: "PyTest", emoji: "🐍" },
    ],
  },
] as const;

export const projectsSource = [
  {
    id: "taxbynav",
    title: "TaxByNav",
    technicalHighlight:
      "Zero-cost architecture, Cloud Run + Cloudflare, tuned for a true $0 ops footprint (cost optimization at the core).",
    description:
      "Live production SaaS for tax filing and appointments: zero recurring infra spend while staying secure and scalable.",
    tags: ["FastAPI", "Next.js 16", "PostgreSQL", "Google SSO", "Cloud Run"],
    link: "https://taxbynav.com",
    github: "https://github.com/sheshasaibaba/taxbynav",
    image: "/projects/taxbynav.svg",
    details:
      "JWT + refresh, Google SSO, async appointment engine, Gmail SMTP, real clients, ~$0/mo server overhead.",
    narrative: {
      problem:
        "A tax filing client needed a robust, secure platform with appointment booking under a strict zero recurring monthly infrastructure budget.",
      solution:
        "I architected a “zero-cost” cloud shape: FastAPI on Google Cloud Run (free-tier scaling) and a Next.js frontend on Cloudflare Pages.",
      technicalDeepDive: [
        "JWT authentication with refresh tokens and Google SSO for a smooth login path.",
        "Custom asynchronous appointment engine (SQLModel + SQLAlchemy): 30-minute slots with automatic cleanup of stale data.",
        "Gmail SMTP for automated admin alerts and client confirmations.",
      ],
      impact:
        "Delivered a real-world business tool that processes actual clients with nearly $0/month in server overhead.",
    },
  },
  {
    id: "sgi-chatbot",
    title: "SGI Handbook RAG Chatbot",
    technicalHighlight:
      "Hybrid retrieval with dense + sparse vectors, math-aware grounding, not just API glue.",
    description:
      "High-precision QA over the SGI Driver’s Handbook, using hybrid retrieval to cut hallucinations and retrieval latency.",
    tags: ["Python", "LangChain", "FAISS", "Llama-3.1", "FastAPI", "RRF"],
    link: "https://github.com/sheshasaibaba/sgi-rag-chatbot",
    github: "https://github.com/sheshasaibaba/sgi-rag-chatbot",
    image: "/projects/sgi-rag.svg",
    details:
      "Manual PDF structuring for vectors, FAISS + TF-IDF with RRF, Cross-Encoder re-ranking, sub-2s responses.",
    narrative: {
      mission: "Remove friction from searching dense driver handbooks with a context-aware, high-precision QA system.",
      innovation:
        "Avoided the classic LLM hallucination trap with a hybrid retrieval pipeline instead of “chat the PDF” only.",
      technicalDeepDive: [
        "Manually curated and indexed the handbook PDF into structured text for better vector search.",
        "Retrieval: FAISS dense search + TF-IDF sparse search combined with Reciprocal Rank Fusion (RRF).",
        "Re-ranking: Cross-Encoder on top-k chunks, cutting manual lookup time by about 60%.",
        "Stack: Python, LangChain, Llama-3.1, FastAPI.",
      ],
    },
  },
  {
    id: "blockveritas",
    title: "BlockVeritas",
    technicalHighlight: "Hybrid on-chain + IPFS, ~95% lower storage cost vs naive all-on-chain metadata.",
    description:
      "Community-driven news verification dApp: Proof-of-Reputation voting and Sybil-resistant jury mechanics.",
    tags: ["Solidity", "Ethereum", "IPFS", "Pinata"],
    link: "#",
    github: "#",
    image: "/projects/blockveritas.svg",
    details:
      "PoR voting, weighted jury in Solidity, metadata on IPFS (Pinata) with hashes anchored on-chain.",
    narrative: {
      mission: "Combat centralized media bias with a transparent, community-driven verification platform.",
      technicalDeepDive: [
        "Proof-of-Reputation (PoR): users vote on content veracity with reputation-weighted outcomes.",
        "~95% storage cost reduction: hybrid model with metadata on IPFS via Pinata and cryptographic hashes on Ethereum.",
        "Weighted jury mechanism in Solidity to mitigate Sybil-style attacks.",
      ],
    },
  },
] as const;

export const experienceSource = [
  {
    id: "exp-clode",
    timelineLabel: "2025–26",
    role: "Frontend Lead / Developer",
    company: "Clode",
    companyShort: "Clode",
    period: "Nov 2025 – Mar 2026",
    tenureLabel: "~5 months",
    description:
      "Led frontend architecture for an AI agent platform. Migrated from REST polling to **Socket.io**, cutting API requests by **35%**, and engineered a dynamic service canvas handling 100+ nodes.",
    color: "#A855F7",
    highlights: [
      "**AI Orchestration:** Championed migration from REST polling to Socket.io, reducing API network requests by **35%** and eliminating server request storms for real-time AI agent state sync.",
      "**Graph Canvas (React Flow):** Engineered a dynamic service visualization canvas using React Flow and Dagre layouts. Handled 100+ nodes with `useMemo`/`useCallback` and custom edge-routing to prevent Main Thread blocking.",
      "**State Management:** Architected a centralized Zustand store with TanStack Query for server-state caching. Used Optimistic Updates to make the canvas feel instantaneous.",
      "**Build Migration:** Led platform migration from Next.js to Vite, significantly reducing initial load latency and API overhead.",
      "**Backend Collaboration:** Worked with Go (Golang) and OpenClaw backend teams to define strict JSON Schemas/Protobufs, flattening nested payloads to minimize client-side processing.",
    ],
  },
  {
    id: "exp-ktech-nlp",
    timelineLabel: "2024–25",
    role: "Machine Learning Engineer",
    company: "Ktech Products",
    companyShort: "Ktech",
    period: "Jan 2024 – Sep 2025",
    tenureLabel: "~1.5 years",
    description:
      "Core architect for 40+ end-to-end IDP pipelines parsing scores from 8,000+ distinct college transcript templates. Achieved a **92% automated extraction success rate** using a multi-stage LLM verification loop on AWS.",
    color: "#C026D3",
    highlights: [
      "**Scale:** Operated as a core one-man team building 40+ production pipelines to parse hard-to-read PDF transcripts across 8,000+ distinct college templates.",
      "**Custom OCR Logic:** Engineered PyOCR and PaddleOCR solutions with proprietary algorithms to detect document artifacts and auto-divide dual-column page splits into a single normalized text stream.",
      "**Multi-Stage LLM Pipeline:** Performed manual data engineering to train NLP models, using them to aggressively filter PDF noise before feeding cleaned data into localized Ollama models for structured JSON extraction.",
      "**Cross-Check Engine:** Implemented a secondary LLM instance to cross-verify extracted JSON against raw document text, then ran Python scripts to count GPA points and verify totals before export to SQL.",
      "**92% success rate** across automated extraction. Achieved data accuracy through mathematical fail-safes before writing validated JSON into SQL tables used by client websites.",
      "**Infrastructure & Privacy:** Deployed Ollama locally on AWS EC2, ensuring complete data privacy for sensitive academic records and eliminating recurring cloud API costs.",
    ],
  },
  {
    id: "exp-ktech-sbctc",
    timelineLabel: "2021–23",
    role: "Software Engineer (Full Stack)",
    company: "Ktech Products",
    companyShort: "Ktech",
    period: "May 2021 – Dec 2023",
    tenureLabel: "~2.5 years",
    description:
      "Managed 2 full MEAN stack projects end-to-end for SBCTC (Washington State Board for Community and Technical Colleges). Integrated 15 colleges into the portal, drove a **30% increase in application success rate**, and maintained **99.9% system uptime**.",
    color: "#3B82F6",
    stackBadges: [
      "Angular",
      "React",
      "Node.js",
      "MongoDB",
      "React Native",
      "OKTA/OIDC",
      "JWT",
      "Highcharts",
      "PM2",
      "WCAG",
      "Zoho",
    ],
    highlights: [
      "**SBCTC Portal (Client & Scale):** Integrated 15 new colleges into the SBCTC portal end-to-end, driving a **30% increase in application success rate**.",
      "**Security & IAM:** Manually engineered JWT-based authentication from scratch and implemented Enterprise SSO using OKTA/OIDC. Documented all endpoints with Swagger.",
      "**MongoDB High-Availability:** Re-engineered a single EC2 setup into a **3-node Multi-AZ MongoDB Replica Set** (2 Data Nodes + 1 Arbiter), eliminating the single point of failure with automated failover.",
      "**Query Optimization (60% faster):** Used MongoDB Profiler (`slowms: 100`) to identify bottlenecks. Applied Compound Indexes following the **ESR rule**, eliminating `COLLSCAN` operations and dropping query time from 1000ms to ~400ms.",
      "**Node.js Resiliency (99.9% uptime):** Configured PM2 in Cluster Mode with memory-restart triggers (`--max-memory-restart 1G`) and built Express.js middleware to block unoptimized regex searches, preventing CPU starvation.",
      "**Bundle Splitting (90% smaller):** Implemented route-based Lazy Loading, reducing the JS payload from 2MB to 200KB by separating heavy admin dashboards from the student-facing application.",
      "**DOM Virtualization:** Replaced laggy tables with Angular CDK Virtual Scroll / React Window to handle 500+ row datasets without UI lag.",
      "**MongoDB Query Builder:** Designed and built a custom Query Builder (Angular + Node.js) with 300–500ms debouncing, automating **90% of manual query generation** for clients.",
      "**React Native Mobile App:** Ported the flagship Angular web app to React Native, maintaining identical business logic and design tokens for a seamless cross-platform experience.",
      "**Leadership:** Mentored and led a team of 6 junior developers. Managed sprint creation in Zoho, allocated tasks, conducted PR reviews, and coordinated with clients on technical deliverables.",
      "**Accessibility & Data Viz:** Designed WCAG-compliant UIs and built Highcharts dashboards tracking user volume, in-progress, and submitted applications.",
    ],
  },
  {
    id: "exp-vara",
    timelineLabel: "2019–21",
    role: "Java Developer",
    company: "Vara Technologies",
    companyShort: "Vara",
    period: "Feb 2019 – Mar 2021",
    tenureLabel: "~2 years",
    description:
      "Created Hibernate entities for database mapping and wrote optimized SQL and HQL queries.",
    color: "#10B981",
    highlights: [
      "Developed front-end UI elements and handled AJAX calls using JSP, HTML, and JavaScript.",
      "Integrated Google Maps API for real-time mobile device tracking within the web application.",
      "Provided direct technical support to clients to resolve production issues and maintain stability.",
    ],
  },
] as const;
