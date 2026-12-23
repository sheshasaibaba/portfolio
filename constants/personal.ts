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
  bio: "Full stack engineer with 7 years of experience. I focus on fixing systems that are slow, broken, or don't scale well. That means things like cutting query times by 60%, dropping bundle sizes from 2MB to 200KB, and building AI pipelines that hit a 92% automated extraction rate. I do this across the full stack, from Angular and React frontends to Java Spring Boot backends and AWS infrastructure.",
} as const;

/** Rich About section (hero uses `bio`; this is the full narrative). */
export const aboutContent = {
  lead:
    "Full stack engineer with 7 years of experience. I focus on fixing systems that are slow, broken, or don't scale well. That means things like cutting query times by 60%, dropping bundle sizes from 2MB to 200KB, and building AI pipelines that hit a 92% automated extraction rate. I do this across the full stack, from Angular and React frontends to Java Spring Boot backends and AWS infrastructure.",
  pillars: [
    {
      title: "Systems performance",
      body: "When something is slow, I find out why. That might be a bad MongoDB index causing full collection scans, a single-node database setup that needs to become a 3-node Replica Set with automated failover, a bloated JS bundle that never needed to be that large, or a Node process leaking memory under load. I track the root cause down and fix it with numbers to prove it worked.",
    },
    {
      title: "Full-spectrum engineering",
      body: "I have worked across the entire stack. WCAG-compliant Angular and React UIs across 2 MEAN/MERN projects serving 30 colleges in the SBCTC portal, a separate Java Spring Boot enterprise backend, real-time Socket.io orchestration for AI agents, and even React Native mobile apps. Whatever the layer is, I pick it up and ship it.",
    },
    {
      title: "AI pipeline architecture",
      body: "I built 40+ end-to-end document processing pipelines with custom OCR logic, NLP filtering, and a multi-stage LLM verification loop running locally on AWS. The system hit a 92% automated extraction success rate across 8,000+ college transcript templates.",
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
        "I architected a zero-cost cloud setup: FastAPI on Google Cloud Run (free-tier scaling) and a Next.js frontend on Cloudflare Pages.",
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
      "High-precision QA over the SGI Driver's Handbook, using hybrid retrieval to cut hallucinations and retrieval latency.",
    tags: ["Python", "LangChain", "FAISS", "Llama-3.1", "FastAPI", "RRF"],
    link: "https://github.com/sheshasaibaba/sgi-rag-chatbot",
    github: "https://github.com/sheshasaibaba/sgi-rag-chatbot",
    image: "/projects/sgi-rag.svg",
    details:
      "Manual PDF structuring for vectors, FAISS + TF-IDF with RRF, Cross-Encoder re-ranking, sub-2s responses.",
    narrative: {
      mission: "Remove friction from searching dense driver handbooks with a context-aware, high-precision QA system.",
      innovation:
        "Avoided the classic LLM hallucination problem with a hybrid retrieval pipeline instead of a naive PDF chat approach.",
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
    id: "exp-aramb",
    timelineLabel: "2025–26",
    role: "Senior Frontend Lead / Software Engineer",
    company: "Aramb — London, UK (Remote, 1-Year Contract)",
    companyShort: "Aramb",
    period: "Nov 2025 – Oct 2026",
    tenureLabel: "1 year",
    description:
      "Led frontend architecture for an AI agent platform. Moved from REST polling to **Socket.io**, cutting API requests by **35%**, and built a service visualization canvas that handles 100+ nodes without the UI choking.",
    color: "#A855F7",
    highlights: [
      "**AI Orchestration:** The original REST polling setup was hammering the server constantly. Switching to Socket.io cut overall API requests by **35%** and gave users real-time state updates on their AI agents instead of waiting on polling intervals.",
      "**Graph Canvas (React Flow):** Built a dynamic service visualization canvas from scratch using React Flow and Dagre layouts. Handled 100+ nodes with `useMemo` and `useCallback` and wrote custom edge-routing algorithms to stop Main Thread blocking.",
      "**State Management:** Centralized all state in a Zustand store and layered TanStack Query on top for server-state caching. Optimistic Updates made the canvas feel instant even on slower connections.",
      "**Build Migration:** Moved the entire platform from Next.js to Vite. The goal was cutting unnecessary API overhead and making the codebase easier to manage as the team grew.",
      "**Backend Collaboration:** Worked closely with the Go (Golang) and OpenClaw backend teams to lock down strict JSON Schemas and Protobufs. Flattened nested payloads to reduce how much processing the client had to do.",
    ],
  },
  {
    id: "exp-ktech-nlp",
    timelineLabel: "2025",
    role: "Machine Learning Engineer",
    company: "Ktech Products",
    companyShort: "Ktech",
    period: "Mar 2025 – Sep 2025",
    tenureLabel: "~7 months",
    description:
      "Took full ownership of the transcript processing system and served as the core architect, building 40+ pipelines to handle over 8,000 different college transcript formats. Achieved a **92% automated extraction success rate** using a multi-stage LLM verification loop running locally on AWS.",
    color: "#C026D3",
    highlights: [
      "**Scale:** Operated as the core one-man team building 40+ production pipelines to parse complex college transcripts across 8,000+ distinct templates. Each template was different, so generic tools were not enough.",
      "**Custom OCR Logic:** Standard tools like PaddleOCR struggled with dual-column page layouts. I wrote proprietary algorithms to detect document artifacts and automatically split dual-column pages into a single normalized text stream before extraction.",
      "**Multi-Stage LLM Pipeline:** Performed manual data engineering to train NLP models that aggressively filtered PDF noise. The cleaned data then went into localized Ollama models with custom system prompts to extract structured JSON.",
      "**Cross-Check Engine:** Set up a secondary LLM instance to cross-verify extracted JSON against the raw document text. After that, Python scripts counted GPA points and verified totals mathematically before any data was written to SQL.",
      "**92% extraction success rate** achieved through that full pipeline. Mathematical fail-safes meant the system caught its own errors before they reached the client databases.",
      "**Infrastructure & Privacy:** Deployed Dockerized Ollama containers locally on AWS EC2, monitored via CloudWatch. Keeping LLM workloads on-premise meant student data stayed private, which was a hard compliance requirement, and monthly API costs dropped significantly.",
    ],
  },
  {
    id: "exp-ktech-sbctc",
    timelineLabel: "2021–25",
    role: "Senior Software Engineer (Java / Full Stack)",
    company: "Ktech Products",
    companyShort: "Ktech",
    period: "May 2021 – Mar 2025",
    tenureLabel: "~3.8 years",
    description:
      "Architected 1 highly scalable Java Spring Boot enterprise system and supported 2 MEAN/MERN projects for the Washington State Board for Community and Technical Colleges (SBCTC). Integrated 15 new colleges into the portal, drove a **30% increase in application success rate**, and maintained **99.9% system uptime**.",
    color: "#3B82F6",
    stackBadges: [
      "Java",
      "Spring Boot",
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
      "**SBCTC Portal (Scale & Impact):** Integrated 15 new colleges into the SBCTC portal end-to-end. That integration work directly drove a **30% increase in the application success rate** for students applying to community and technical colleges across Washington State.",
      "**Security & IAM:** Manually built JWT-based authentication from scratch and integrated Enterprise SSO using OKTA and OIDC for a seamless login experience. Documented every endpoint with Swagger.",
      "**MongoDB High Availability:** The original setup was a single EC2 instance, which meant one crash would take everything offline. Re-engineered it into a **3-node Multi-AZ MongoDB Replica Set** (2 Data Nodes + 1 Arbiter) with automated failover.",
      "**Query Optimization (60% faster):** Used the MongoDB Profiler to find the slow queries. Applied Compound Indexes following the ESR (Equality, Sort, Range) rule, eliminated full collection scans, and dropped query execution time by **60%**.",
      "**Node.js Resiliency (99.9% uptime):** Configured PM2 in Cluster Mode with memory-restart triggers and wrote Express.js middleware to block unoptimized regex searches before they could cause CPU starvation.",
      "**Bundle Splitting (90% smaller):** Implemented route-based Lazy Loading, separating the heavy admin dashboards from the student-facing application. The JS payload dropped from 2MB to 200KB.",
      "**DOM Virtualization:** Replaced laggy tables rendering 500+ rows with Angular CDK Virtual Scroll and React Window. The admin dashboard went from noticeably slow to smooth.",
      "**MongoDB Query Builder:** Designed and built a custom Query Builder using Angular, Java, and Node.js that let clients pull their own data without writing complex queries. This automated **90% of manual query generation** that was previously coming to the engineering team.",
      "**React Native Mobile App:** Ported the flagship Angular web app to React Native, keeping the same business logic and design tokens across both platforms.",
      "**Leadership:** Led and mentored a team of 6 junior developers. Managed sprint creation in Zoho, allocated tasks, ran PR code reviews, and handled coordination with clients on technical deliverables.",
      "**Accessibility & Data Viz:** Built WCAG-compliant UIs and Highcharts dashboards that tracked user volume, in-progress applications, and final submissions.",
    ],
  },
  {
    id: "exp-vara",
    timelineLabel: "2019–21",
    role: "Full Stack Java / Angular Developer",
    company: "Vara Technologies",
    companyShort: "Vara",
    period: "Feb 2019 – Mar 2021",
    tenureLabel: "~2 years",
    description:
      "Built enterprise web applications using Java Spring Boot and Spring MVC, designed Hibernate entities for ORM mapping, and developed modular Angular frontend components for data-driven UIs.",
    color: "#10B981",
    highlights: [
      "Designed Hibernate entities for ORM mapping and wrote highly optimized SQL and HQL queries powering the main enterprise tools.",
      "Developed dynamic Angular frontend components and built data-driven UIs for the core enterprise application.",
      "Integrated the Google Maps API for real-time geospatial mobile device tracking within the web application.",
      "Handled direct client support. When something broke in production, I was responsible for finding the fix, monitoring server health logs, and deploying the patch.",
    ],
  },
] as const;
