// @ts-check
/**
 * Structured Resume Data Store (Bilingual: English & 繁體中文)
 * Central repository of skills, quick info, education, experience, and projects.
 * Formatted with formal English and professional Traditional Chinese (Taiwan localization).
 * Visual emphasis is focused strictly on quantifiable metrics, scale, and key achievements.
 * Supports universal browser execution (file:// and http://) without module/CORS restrictions.
 */

// ============================================================================
// Type Definitions (JSDoc / TypeScript Language Server)
// ============================================================================

/**
 * @typedef {Object} SkillColumn
 * @property {string} category - Category title (e.g., "Backend", "Frontend")
 * @property {readonly string[]} items - Specific technical skill names
 */

/**
 * @typedef {Object} InfoItem
 * @property {string} label - Description label (e.g., "Work Experience")
 * @property {string} value - Formatted value string
 */

/**
 * @typedef {Object} EducationItem
 * @property {string} degree - Degree and field of study
 * @property {string} badge - Degree level badge (e.g., "Master", "Bachelor")
 * @property {string} school - University or institution name
 * @property {string} duration - Study duration range
 * @property {string} logoClass - Semantic CSS background logo class
 * @property {string} [logoIcon] - Optional FontAwesome icon class
 * @property {string} [logoStyle] - Optional inline CSS styles for logo
 * @property {readonly string[]} highlights - Honors, GPA, or specializations
 */

/**
 * @typedef {Object} ExperienceItem
 * @property {string} role - Role or position title
 * @property {string} badge - Employment status (e.g., "Full-time", "Trainee")
 * @property {string} company - Organization name
 * @property {string} duration - Employment duration range
 * @property {string} logoClass - Semantic CSS background logo class
 * @property {string} [logoIcon] - Optional FontAwesome icon class
 * @property {string} [logoStyle] - Optional inline CSS for custom logo scaling
 * @property {readonly string[]} bullets - Pure text bullet accomplishments
 */

/**
 * @typedef {Object} ProjectSkillSection
 * @property {string} heading - Section header (e.g., "Backend Skills")
 * @property {readonly string[]} items - Pure text technical accomplishment items
 */

/**
 * @typedef {Object} ProjectImage
 * @property {string} src - Asset path or URL
 * @property {string} alt - Accessible image description
 * @property {string} [containerClass] - Sizing and layout CSS classes
 */

/**
 * @typedef {Object} ProjectItem
 * @property {string} name - Project name
 * @property {boolean} isFeatured - Whether to show the featured star badge
 * @property {string} category - Primary project category
 * @property {string} type - Project classification (e.g., "Personal project")
 * @property {string} duration - Completion date
 * @property {string} logoClass - Semantic CSS logo background class
 * @property {string} [logoIcon] - Optional FontAwesome icon class
 * @property {string} [logoStyle] - Optional inline CSS styles
 * @property {string} description - High-level project summary
 * @property {readonly ProjectSkillSection[]} skillSections - Grouped technical accomplishments
 * @property {ProjectImage} [image] - Optional screenshot or architectural diagram
 * @property {boolean} [isInternal] - Whether the project is an internal/proprietary platform
 * @property {string} [internalNote] - Note for internal platforms (e.g., "Google Internal Platform (Proprietary)")
 * @property {string} [demoUrl] - Live demo application URL
 * @property {string} [githubUrl] - GitHub repository URL
 */

/**
 * @typedef {Object} UIText
 * @property {string} profileSubtitle
 * @property {string} summary
 * @property {string} downloadCv
 * @property {string} skillSet
 * @property {string} information
 * @property {string} resumeTab
 * @property {string} projectTab
 * @property {string} education
 * @property {string} experience
 * @property {string} projects
 * @property {string} viewGithub
 */

/**
 * @typedef {Object} ResumeLocaleData
 * @property {UIText} UI_TEXT
 * @property {readonly SkillColumn[]} SKILLS_DATA
 * @property {readonly InfoItem[]} INFO_DATA
 * @property {readonly EducationItem[]} EDUCATION_DATA
 * @property {readonly ExperienceItem[]} EXPERIENCE_DATA
 * @property {readonly ProjectItem[]} PROJECTS_DATA
 */

/**
 * @typedef {Object} ResumeData
 * @property {ResumeLocaleData} en
 * @property {ResumeLocaleData} zh
 * @property {readonly SkillColumn[]} SKILLS_DATA
 * @property {readonly InfoItem[]} INFO_DATA
 * @property {readonly EducationItem[]} EDUCATION_DATA
 * @property {readonly ExperienceItem[]} EXPERIENCE_DATA
 * @property {readonly ProjectItem[]} PROJECTS_DATA
 * @property {UIText} UI_TEXT
 */

(function () {
  'use strict';

  /** @type {Record<string, any>} */
  const root = typeof window !== 'undefined' ? window : globalThis;
  /** @type {Record<string, any>} */
  const constants = root.ResumeConstants || {};

  const COMPLIANCE_AGENT_DEMO_URL = constants.COMPLIANCE_AGENT_DEMO_URL || "https://compliance-agent.j842671395.workers.dev/";
  const COMPLIANCE_AGENT_GITHUB_URL = constants.COMPLIANCE_AGENT_GITHUB_URL || "https://github.com/Haohaoscreamandrun/compliance_agent";

  // ============================================================================
  // English Dataset (en)
  // ============================================================================

  /** @type {UIText} */
  const EN_UI_TEXT = Object.freeze({
    profileSubtitle: "Full-Stack & Applied AI Engineer (Python / TypeScript / Agentic Systems)",
    summary: "Full-Stack & Applied AI Engineer with 2+ years of production web and distributed systems experience supporting Google Camera 3A platforms (Angular, TypeScript, Python gRPC, WebUSB), complemented by 5+ years of enterprise regulatory compliance and industrial data analysis. Architected and deployed **Compliance Agent**, a live multi-tenant, citation-grounded agentic AI workspace (Google Gemini, FastAPI, PostgreSQL 16 JSONB, Angular 19, Cloudflare Workers/Containers/R2) verified by automated offline and live VLM benchmarks (**100% clause recall**, **1.00 GHS F1**). Reduced production camera data transfer latency by **76%–81%** and earned **Google TypeScript Readability** certification.",
    downloadCv: "Download CV",
    skillSet: "Skill Set",
    information: "Information",
    resumeTab: "Resume",
    projectTab: "Project",
    education: "Education",
    experience: "Experience",
    projects: "Projects",
    viewGithub: "View GitHub Repository",
  });

  /** @type {readonly SkillColumn[]} */
  const EN_SKILLS_DATA = Object.freeze([
    {
      category: "AI & Agentic Systems",
      items: [
        "Google Gemini (Multimodal)",
        "Agentic Tool Calling",
        "Constrained JSON (Pydantic)",
        "Visual Grounding (box_2d)",
        "LLM Failover & Evals",
        "Deterministic Diffing",
      ],
    },
    {
      category: "Backend & Data",
      items: [
        "Python 3 (FastAPI, gRPC)",
        "PostgreSQL 16 (JSONB)",
        "SQLAlchemy 2.0 / Alembic",
        "Protocol Buffers (v3)",
        "MySQL / Redis",
        "OAuth 2.0 / JWT",
      ],
    },
    {
      category: "Frontend & Web",
      items: [
        "TypeScript (Readability)",
        "Angular 19 (Signals, M3)",
        "RxJS / Angular CDK",
        "WebUSB / WebADB API",
        "Inline SVG Overlays",
        "IndexedDB / HTML5 / CSS3",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Cloudflare Workers / R2",
        "Cloudflare Access (RS256)",
        "Neon Postgres / AWS",
        "Docker / Nginx / Linux",
        "GitHub Actions / Bazel",
        "Pytest / Git / Gerrit",
      ],
    },
  ]);

  /** @type {readonly InfoItem[]} */
  const EN_INFO_DATA = Object.freeze([
    { label: "Software Engineering", value: "2+ years" },
    { label: "Regulatory Project Mgmt", value: "4+ years" },
    { label: "Industrial Data Analysis", value: "1+ year" },
    { label: "Location", value: "Taipei, Taiwan" },
    { label: "Languages", value: "English (TOEIC 910 Gold) / Mandarin (Native)" },
    { label: "Certification", value: "Google TypeScript Readability" },
  ]);

  /** @type {readonly EducationItem[]} */
  const EN_EDUCATION_DATA = Object.freeze([
    {
      degree: "Master of Science (M.S.), Horticulture and Landscape Architecture",
      badge: "Master",
      school: "National Taiwan University (NTU)",
      duration: "Sep 2016 – Jul 2018",
      logoClass: "bg-ntu-logo",
      highlights: [
        "GPA: **3.98 / 4.00** (49 credits) | Focus: Plant Physiology / Crop Molecular Breeding",
        "Honor: **Know-You Social Welfare Foundation Academic Scholarship**",
        "Entrepreneurship: Co-Founder, Cross Melon (**NTU Garage Incubator**, 2016–2017) — designed sensor-based automated environmental control systems for hydroponic plant growth.",
        "Publication: Chen, H. and H. S. Lo (2017). Effect of nutrient temperature on growth and development of deep flow technique hydroponic netted melon. (J. Taiw. Soc. Hortic. Sci. 64: 276–277).",
      ],
    },
    {
      degree: "Bachelor of Science (B.S.), Horticulture",
      badge: "Bachelor",
      school: "National Chung Hsing University (NCHU)",
      duration: "Sep 2012 – Jul 2016",
      logoClass: "bg-nchu-logo",
      highlights: [
        "GPA: **3.85 / 4.00** (154 credits)",
        "Internship: Yu, Su-May's Lab, Institute of Molecular Biology, Academia Sinica",
        "Leadership: Deputy Director, International Agriculture Service Mission, NCHU",
      ],
    },
  ]);

  /** @type {readonly ExperienceItem[]} */
  const EN_EXPERIENCE_DATA = Object.freeze([
    {
      role: "Full-Stack Software Engineer",
      badge: "Full-time",
      company: "Intelligent Manpower Corp. (Supporting Google — Camera 3A & Imaging Platform)",
      duration: "Nov 2024 – Present",
      logoClass: "bg-imc-logo",
      bullets: [
        "Reduced end-to-end camera image transfer latency by **76%–81%** (from 43–59s down to **10–11s per image**) by designing and developing a new Angular and Python gRPC web platform that replaced 4 manual command-line and server steps with a streamlined **single-click browser-to-cloud workflow**.",
        "Eliminated browser out-of-memory errors during large multi-gigabyte uploads, limiting client memory consumption to **under 105 MB** by designing a three-tier WebUSB-to-HTTP transfer queue with immediate object memory release.",
        "Accelerated dataset indexing and cross-cluster storage transfers for **thousands of files** across cloud storage and distributed file systems by implementing concurrent Python gRPC pipelines with batch URL retrieval and secure OAuth 2.0 token authorization.",
        "Prevented partial data corruption and redundant uploads across unstable connections, **eliminating duplicate transfers upon retry** through per-file checkpoint tracking, exponential backoff intervals, and strict gRPC status validation.",
        "Reduced redundant backend server requests during multi-version telemetry and image comparison by developing an Angular Signals reactive state architecture with deterministic pair-ID alignment, custom equality comparison, and a **24-hour local IndexedDB client cache**.",
        "Maintained reliable automated testing and regression protection across **more than 150 full-stack modules** and earned **Google TypeScript Readability certification**, creating reusable dependency-injection test suites, Angular CDK component testing harnesses, and isolated Bazel unit tests.",
      ],
    },
    {
      role: "Software Engineer Trainee (Backend & Cloud Systems Specialization — Batch #5)",
      badge: "Trainee",
      company: "WeHelp Software Engineering Bootcamp (Padax Ltd.)",
      duration: "Apr 2024 – Sep 2024",
      logoClass: "bg-wehelp-logo bg-no-repeat bg-center",
      logoStyle: "background-size: 70%; background-color: white; mix-blend-mode: normal;",
      bullets: [
        "Completed 24 weeks of intensive software engineering training specializing in backend architecture, relational database design, and cloud infrastructure.",
        "Engineered full-stack web services with Python FastAPI, MySQL spatial indexing (**up to 6x** geospatial query speedup), Redis caching, JWT role-based authentication, OpenCV.js (WebAssembly) / Tesseract.js OCR, and TapPay SDK deployed via Docker, Nginx, and AWS (EC2, RDS, ELB, S3, CloudFront, Route53).",
      ],
    },
    {
      role: "Regulatory & Import Tolerance Specialist",
      badge: "Full-time",
      company: "ActiveHire (Supporting Corteva Agriscience & BASF Taiwan)",
      duration: "Feb 2020 – Apr 2024",
      logoClass: "bg-activehire-logo",
      bullets: [
        "Spearheaded end-to-end regulatory project management, new product registrations, label/crop extensions, global Safety Data Sheet (SDS) labeling compliance, and multi-site experimental trial data pipelines (including Adavelt™) with international regulatory and engineering teams at Corteva Agriscience.",
        "Managed government communications, regulatory data submissions, and operational compliance procedures to ensure product registration and regulatory standards for BASF Agricultural Solutions.",
      ],
    },
    {
      role: "Data & Research Analyst (Industrial Machine Data)",
      badge: "Full-time",
      company: "TECHS TECH Co., Ltd.",
      duration: "Oct 2018 – Jan 2020",
      logoClass: "bg-techs-logo",
      bullets: [
        "Harvested industrial fermentation machine sensor data via USB interfaces and developed R programs for data cleaning, statistical modeling, and visualization to analyze critical temperature logs and detect operational anomalies.",
        "Optimized product formulations and manufacturing efficiency, verifying performance across **more than 15 experimental trial groups** through multivariate statistical analysis and parameter optimization.",
      ],
    },
  ]);

  /** @type {readonly ProjectItem[]} */
  const EN_PROJECTS_DATA = Object.freeze([
    {
      name: "Compliance Agent — Citation-Grounded AI Regulatory Workspace",
      isFeatured: true,
      category: "Applied AI & Multi-Tenant SaaS",
      type: "Solo Full-Stack AI Project",
      duration: "2026 (Live in Production)",
      logoClass: "bg-compliance-logo",
      logoIcon: "fa-solid fa-shield-halved",
      description: "Production-deployed, multi-tenant AI regulatory compliance workspace for agrochemical and specialty chemical Regulatory Affairs teams. Automates bilingual cross-checking across LoA/MoC certificates, 16-section GHS MSDSs, 3-page statutory labels, and live Taiwan government registries (MOA EIR027, APHIA, ACRI) with interactive [doc_id, page, box_2d] visual provenance and a zero-login public demo (農藥進99001).",
      skillSections: [
        {
          heading: "Agentic AI, Multimodal Parsing & Evals",
          items: [
            "Architected a two-phase agent loop separating 4 deterministic SQL/Python function-calling tools (on-call Taiwan MOA EIR027 lookup across 5 endpoints in **<1s**, APHIA/ACRI regulatory checks, cascade diff, crop-usage gap detection) from constrained ComplianceAuditReport JSON synthesis — achieving **100% clause recall** over PostgreSQL 16 JSONB without dual-store vector-RAG sync bugs.",
            "Built an in-RAM PyMuPDF + Pillow WebP pipeline with digital-text fast path and Google Gemini constrained decoding (GroundedField ordering verbatim text → value → page → box_2d), official APHIA GHS01–GHS09 reference legend attachment, and automatic timeout/503 multi-model failover.",
            "Built a two-tier evaluation harness: Tier-1 offline CI gates (**7/7 scenarios passing**, **1.00** precision/recall/F1 and citation grounding at **$0 / <5s**) plus Tier-2 live VLM benchmark (**91.7%** field accuracy, **1.00** GHS/H-code F1, **75/75** valid 0–1000 bounding boxes, **100%** E2E recall at **$0.0056/run**).",
          ],
        },
        {
          heading: "Frontend Visual Provenance UI",
          items: [
            "Engineered an Angular 19 + Material M3 framed-sheet Light/Dark side-by-side diff viewer overlaying inline SVG (viewBox 0 0 1000 1000) bounding boxes directly onto rendered pages (**CLS = 0**, zero JS pixel math), with zoom/magnifier, low-priority image preloading, batch upload, and bilingual entity alias management.",
            "Built a Material billing and quota workspace displaying shared company wallet balance, HTTP 402 paywall flow, and Cloudflare Access session-expiry auto-reauth.",
          ],
        },
        {
          heading: "Multi-Tenant Cloud, Edge Security & SaaS Billing",
          items: [
            "Deployed on Cloudflare Workers, Containers, R2, and Neon PostgreSQL 16 with GitHub Actions CI/CD + Alembic migrations, Worker observability, edge RS256 Cloudflare Access JWT verification (with JWKS cooldown), anti-spoofing header sanitization, tenant-namespaced R2 storage, and per-email Gemini rate limiting (**10 req / 60s**).",
            "Engineered a shared company billing wallet and usage ledger metering per-call Gemini token costs in USD microdollars (**5-free-call** grant + HTTP 402 cutoff) integrated with NewebPay MPG hosted checkout (AES-256-CBC / SHA-256 signing, idempotent notify/return crediting, and path-scoped Access bypass).",
          ],
        },
      ],
      demoUrl: COMPLIANCE_AGENT_DEMO_URL,
      githubUrl: COMPLIANCE_AGENT_GITHUB_URL,
    },
    {
      name: "Camera 3A Data Transfer & Telemetry Platform (Supporting Google)",
      isFeatured: true,
      category: "Hardware-to-Cloud Ingestion Platform",
      type: "Enterprise Platform",
      duration: "Nov 2024 – Present",
      logoClass: "bg-camera3a-logo",
      logoIcon: "fa-solid fa-camera",
      description: "High-throughput browser-to-cloud device capture and distributed storage transfer platform. Replaced a 4-step manual command-line process with a streamlined single-click web pipeline, reducing data transfer latency by **76%–81%** (from 43–59s down to **10–11s per image**).",
      skillSections: [
        {
          heading: "Frontend & Hardware Integration",
          items: [
            "Engineered session-scoped WebUSB and WebADB hardware communication for direct device access in the browser.",
            "Designed a three-tier transfer scheduler (sequential USB transfer, parallel chunked uploads, and a 15-file in-flight queue), limiting client memory usage to **under 105 MB** during multi-gigabyte uploads.",
            "Implemented Protocol Buffers binary decoding, client-side image metadata extraction, and immediate memory deallocation.",
          ],
        },
        {
          heading: "Backend RPC & Storage Infrastructure",
          items: [
            "Architected Python gRPC services with multi-threaded concurrent pipelines for distributed cross-cluster storage transfers.",
            "Implemented secure OAuth 2.0 and capability-based credential delegation for authorized cloud file transfers.",
            "Prevented duplicate transfers during network retries through per-file checkpoint tracking and strict transactional status validation.",
          ],
        },
      ],
      isInternal: true,
      internalNote: "Google Internal Platform (Proprietary)",
    },
    {
      name: "Visual Comparison & 3A Telemetry Engine (Supporting Google)",
      isFeatured: false,
      category: "Tuning & Analysis Tooling",
      type: "Enterprise Web Application",
      duration: "Nov 2024 – Present",
      logoClass: "bg-diffing-logo",
      logoIcon: "fa-solid fa-sliders",
      description: "Reactive visual comparison and analysis tool for Camera 3A image tuning and algorithm evaluation. Resolved a critical tuning bottleneck by introducing deterministic pair-ID tracking from the capture database, ensuring camera tuners no longer suffer from misaligned image comparisons across algorithm versions.",
      skillSections: [
        {
          heading: "Frontend Reactive Architecture & Telemetry Analysis",
          items: [
            "Eliminated image comparison misalignment by introducing and indexing deterministic pair-ID metadata from the capture database, enabling camera tuners to inspect side-by-side differences with guaranteed 1:1 image alignment.",
            "Architected fine-grained state management using Angular Signals with custom equality comparison to eliminate redundant recalculations.",
            "Integrated a **24-hour local IndexedDB client cache** to eliminate redundant backend server requests during image and telemetry comparison.",
            "Built a **19-metric debug log parser** and multi-attribute sorting engine analyzing camera tuning parameters (including Auto White Balance gains, color temperature, and exposure metrics).",
            "Implemented dynamic forms with reactive validation for complex dataset extraction workflows.",
          ],
        },
      ],
      isInternal: true,
      internalNote: "Google Internal Platform (Proprietary)",
    },
  ]);

  // ============================================================================
  // Traditional Chinese Dataset (繁體中文 - 台灣資訊專業語境)
  // ============================================================================

  /** @type {UIText} */
  const ZH_UI_TEXT = Object.freeze({
    profileSubtitle: "全端與應用 AI 工程師 (Python / TypeScript / Agentic Systems)",
    summary: "具備 2 年以上正式線上 Web 與分散式系統工程實戰經驗之全端與應用 AI 工程師，曾支援 Google Camera 3A 影像平台開發（Angular、TypeScript、Python gRPC、WebUSB），並擁有逾 5 年跨國法規合規與工業數據分析歷練。獨立架構並上線多租戶 AI 法規合規平台 **Compliance Agent**（Google Gemini、FastAPI、PostgreSQL 16 JSONB、Angular 19、Cloudflare Workers/Containers/R2），建置離線回歸與線上多模態 VLM 評測基準（**100% 條文召回率**、**1.00 GHS F1**）；於相機影像平台將端到端傳輸延遲降低 **76%–81%**，並持有 **Google TypeScript Readability (可讀性認證)**。",
    downloadCv: "下載 PDF 履歷",
    skillSet: "專業技能",
    information: "基本資訊",
    resumeTab: "個人履歷",
    projectTab: "精選專案",
    education: "學歷背景",
    experience: "工作經歷",
    projects: "專案成果",
    viewGithub: "前往 GitHub 原始碼存放庫",
  });

  /** @type {readonly SkillColumn[]} */
  const ZH_SKILLS_DATA = Object.freeze([
    {
      category: "AI 與代理系統 (Agentic AI)",
      items: [
        "Google Gemini (多模態)",
        "Agentic Tool Calling",
        "Constrained JSON (Pydantic)",
        "視覺座標定位 (box_2d)",
        "LLM 容錯切換與評測 (Evals)",
        "決定性差異比對 (Diffing)",
      ],
    },
    {
      category: "後端與資料庫 (Backend)",
      items: [
        "Python 3 (FastAPI, gRPC)",
        "PostgreSQL 16 (JSONB)",
        "SQLAlchemy 2.0 / Alembic",
        "Protocol Buffers (v3)",
        "MySQL / Redis",
        "OAuth 2.0 / JWT",
      ],
    },
    {
      category: "前端與 Web 系統 (Frontend)",
      items: [
        "TypeScript (Readability)",
        "Angular 19 (Signals, M3)",
        "RxJS / Angular CDK",
        "WebUSB / WebADB API",
        "Inline SVG 向量標註",
        "IndexedDB / HTML5 / CSS3",
      ],
    },
    {
      category: "雲端與維運 (Cloud & DevOps)",
      items: [
        "Cloudflare Workers / R2",
        "Cloudflare Access (RS256)",
        "Neon Postgres / AWS",
        "Docker / Nginx / Linux",
        "GitHub Actions / Bazel",
        "Pytest / Git / Gerrit",
      ],
    },
  ]);

  /** @type {readonly InfoItem[]} */
  const ZH_INFO_DATA = Object.freeze([
    { label: "軟體工程經驗", value: "2+ 年" },
    { label: "跨國法規專案管理", value: "4+ 年" },
    { label: "工業機台數據分析", value: "1+ 年" },
    { label: "所在地區", value: "台灣台北" },
    { label: "語言能力", value: "英文 (多益金色 910 分) / 中文 (母語)" },
    { label: "專業認證", value: "Google TypeScript 可讀性認證 (Readability)" },
  ]);

  /** @type {readonly EducationItem[]} */
  const ZH_EDUCATION_DATA = Object.freeze([
    {
      degree: "園藝暨景觀學系 碩士 (M.S.)",
      badge: "碩士",
      school: "國立臺灣大學 (NTU)",
      duration: "2016 年 9 月 – 2018 年 7 月",
      logoClass: "bg-ntu-logo",
      highlights: [
        "學業成績 GPA：**3.98 / 4.00** (49 學分) | 研究領域：植物生理 / 作物分子育種",
        "榮譽獲獎：**財團法人農友社會福利基金會獎學金**",
        "創業經歷：共同創辦人，Cross Melon (**臺大創創車庫 NTU Garage 孵化器**，2016–2017) — 研發基於感測器之水耕生長環境自動化控制系統。",
        "學術論文：Chen, H. and H. S. Lo (2017). 養液溫度對水耕網紋洋香瓜生長與發育之影響 (臺灣園藝 64: 276–277)。",
      ],
    },
    {
      degree: "園藝學系 學士 (B.S.)",
      badge: "學士",
      school: "國立中興大學 (NCHU)",
      duration: "2012 年 9 月 – 2016 年 7 月",
      logoClass: "bg-nchu-logo",
      highlights: [
        "學業成績 GPA：**3.85 / 4.00** (154 學分)",
        "研究實習：中央研究院 分子生物研究所 余淑美院士實驗室",
        "學生組織領導：國立中興大學 國際農業服務團 副團長",
      ],
    },
  ]);

  /** @type {readonly ExperienceItem[]} */
  const ZH_EXPERIENCE_DATA = Object.freeze([
    {
      role: "全端軟體工程師 (Full-Stack Software Engineer)",
      badge: "正職",
      company: "精英人力資源股份有限公司 (支援 Google — Camera 3A 相機演算法與影像平台團隊)",
      duration: "2024 年 11 月 – 至今",
      logoClass: "bg-imc-logo",
      bullets: [
        "設計並開發全新 Angular 與 Python gRPC Web 平台，將原本繁瑣的 4 道手動命令列與伺服器搬運流程精簡為**一鍵式瀏覽器至雲端自動化管線**，將相機影像端到端傳輸延遲降低 **76%–81%** (由每張 43–59 秒大幅降至 **10–11 秒**)。",
        "設計三層式 WebUSB 至 HTTP 傳輸佇列架構，搭配即時物件記憶體釋放機制，徹底解決多 GB 大容量上傳時的瀏覽器記憶體崩潰問題，將客戶端記憶體佔用嚴密限制於 **105 MB 以內**。",
        "實作 Python gRPC 高並行資料處理管線，整合批次 URL 檢索與安全 OAuth 2.0 憑證授權機制，加速雲端儲存與跨叢集分散式檔案系統間**數千筆檔案**的索引與遷移作業。",
        "建立單檔 Checkpoint 斷點續傳追蹤、指數退避重試機制與嚴格 gRPC 狀態檢驗，避免不穩定網路環境下的資料損毀與重複上傳，**確保重試過程零重複傳輸**。",
        "採用 Angular Signals 響應式狀態架構搭配決定性配對 ID 對齊、自訂物件比對與 **24 小時本機 IndexedDB 快取**，消除多版本遙測數據與影像比對時對後端伺服器的冗餘請求。",
        "為全系統**超過 150 個全端模組**建構高可靠度自動化測試與回歸防護網，並獲取 **Google TypeScript Readability (可讀性認證)**；打造可重用依賴注入測試套件、Angular CDK 元件測試 Harness 及獨立 Bazel 單元測試。",
      ],
    },
    {
      role: "軟體工程培訓生 (後端與雲端系統專攻 — 第五屆)",
      badge: "培訓",
      company: "WeHelp 軟體工程培訓營 (彭彭科技有限公司 Padax Ltd.)",
      duration: "2024 年 4 月 – 2024 年 9 月",
      logoClass: "bg-wehelp-logo bg-no-repeat bg-center",
      logoStyle: "background-size: 70%; background-color: white; mix-blend-mode: normal;",
      bullets: [
        "完成為期 24 週的高強度軟體工程實戰訓練，專攻後端架構設計、關聯式資料庫規劃與雲端基礎設施部署。",
        "以 Python FastAPI、MySQL 空間索引（地理空間查詢效能提升**高達 6 倍**）、Redis 快取、JWT 角色權限控管 (RBAC)、OpenCV.js (WebAssembly) / Tesseract.js OCR 與 TapPay SDK 打造全端 Web 服務，並透過 Docker、Nginx 與 AWS (EC2, RDS, ELB, S3, CloudFront, Route53) 完成部署。",
      ],
    },
    {
      role: "法規專案與進口容許量專員 (Regulatory & Import Tolerance Specialist)",
      badge: "正職",
      company: "ActiveHire 捷招 (派駐服務 Corteva Agriscience 科迪華農業科技 與 BASF 台灣巴斯夫)",
      duration: "2020 年 2 月 – 2024 年 4 月",
      logoClass: "bg-activehire-logo",
      bullets: [
        "主導植保產品（包含 Adavelt™）端到端法規專案執行、新產品登記、標示與作物範圍延伸、全球安全資料表 (SDS) 合規更新及多試驗點田間數據管線，跨國協同 Corteva Agriscience 全球法規科學與工程團隊推進專案生命週期。",
        "統籌主管機關溝通、法規數據呈審及營運合規程序，確保 BASF 農業解決方案產品順利通過審查並符合官方登記標準。",
      ],
    },
    {
      role: "數據與研發分析師 (機台數據與製程分析)",
      badge: "正職",
      company: "特克斯科技股份有限公司 (TECHS TECH Co., Ltd.)",
      duration: "2018 年 10 月 – 2020 年 1 月",
      logoClass: "bg-techs-logo",
      bullets: [
        "透過 USB 介面採集工業發酵機台之感測器記錄，並開發 R 語言資料清洗、統計建模與可視化程式，分析關鍵溫度數據與生產日誌異常。",
        "運用多變量統計分析與製程參數最佳化，在**超過 15 組實驗試驗**中驗證配方效能，顯著提升產品品質穩定性與量產效率。",
      ],
    },
  ]);

  /** @type {readonly ProjectItem[]} */
  const ZH_PROJECTS_DATA = Object.freeze([
    {
      name: "Compliance Agent — 可驗證視覺佐證 AI 法規合規審查平台",
      isFeatured: true,
      category: "應用 AI 與多租戶 SaaS 平台",
      type: "獨立全端 AI 系統專案",
      duration: "2026 年（正式上線運行）",
      logoClass: "bg-compliance-logo",
      logoIcon: "fa-solid fa-shield-halved",
      description: "專為農藥與特用化學品法規事務（RA）團隊打造並正式上線之多租戶 AI 合規審查平台。自動比對雙語原廠授權/變更證明 (LoA / MoC)、16 章節 GHS MSDS、法定三頁式標示與台灣政府即時資料庫（農業部 EIR027、防檢署 APHIA、農藥所 ACRI），提供可點擊跳轉至 [doc_id, page, box_2d] 原圖標註的視覺佐證與免登入公開展示（農藥進99001）。",
      skillSections: [
        {
          heading: "代理式 AI、多模態解析與評測基準",
          items: [
            "設計雙階段代理迴圈（Two-Phase Agent Loop），將 4 項決定性 SQL/Python 工具呼叫（農業部 EIR027 五端點 **1 秒內**即時檢索、APHIA/ACRI 法規核對、級聯差異比對、未登載使用範圍比對）與受限結構化 JSON 合成（ComplianceAuditReport）分離，於 PostgreSQL 16 JSONB 上達成 **100% 條文召回率**且無雙資料庫向量同步誤差。",
            "建置記憶體內 PyMuPDF + Pillow WebP 處理管線與純文字快速通道，結合 Google Gemini 受限解碼（GroundedField 依序輸出原文 → 數值 → 頁次 → box_2d 座標）、防檢署 GHS01–GHS09 標準圖示對照，以及逾時/503 多模型自動容錯切換。",
            "建立雙層自動化評測機制：Tier-1 離線 CI 回歸門檻（**7/7 情境全數通過**，精確率/召回率/F1 與引用佐證皆達 **1.00**，**$0 / <5 秒**）及 Tier-2 線上多模態 VLM 基準測試（欄位準確率 **91.7%**、GHS/H-Code F1 **1.00**、**75/75** 合法 0–1000 邊界框、端到端召回率 **100%**，單次成本 **$0.0056**）。",
          ],
        },
        {
          heading: "前端視覺佐證介面",
          items: [
            "以 Angular 19 + Material M3 打造淺色/深色主題並排差異檢視器，將行內 SVG（viewBox 0 0 1000 1000）座標框直接疊加於渲染頁面（**CLS = 0**，零 JS 像素換算），支援局部放大鏡檢視、低優先序影像預載、批次多檔上傳與雙語公司別名管理。",
            "開發 Material 計費與額度管理介面，即時呈現企業共享錢包餘額、HTTP 402 付費牆引導及 Cloudflare Access 工作階段逾時自動重新驗證。",
          ],
        },
        {
          heading: "多租戶雲端架構、邊緣安全與 SaaS 金流",
          items: [
            "部署於 Cloudflare Workers、Containers、R2 與 Neon PostgreSQL 16，串接 GitHub Actions CI/CD 與 Alembic 自動遷移、Worker 可觀測性、邊緣 RS256 Cloudflare Access JWT 驗證（含 JWKS 冷卻防護）、防偽造標頭清洗、租戶隔離 R2 儲存路徑，以及每信箱 Gemini API 速率限制（**10 次 / 60 秒**）。",
            "建置企業共享計費錢包與用量帳本（Usage Ledger），以美金微元（microdollars）精準計量每次 Gemini Token 成本（提供 **5 次免費額度**與 HTTP 402 截止保護），並整合藍新金流 NewebPay MPG 託管結帳（AES-256-CBC / SHA-256 簽章、冪等 Notify/Return 入帳與限定路徑 Access 豁免）。",
          ],
        },
      ],
      demoUrl: COMPLIANCE_AGENT_DEMO_URL,
      githubUrl: COMPLIANCE_AGENT_GITHUB_URL,
    },
    {
      name: "Camera 3A 資料傳輸與遙測平台 (支援 Google)",
      isFeatured: true,
      category: "硬體至雲端資料傳輸平台",
      type: "企業級內部平台",
      duration: "2024 年 11 月 – 至今",
      logoClass: "bg-camera3a-logo",
      logoIcon: "fa-solid fa-camera",
      description: "高輸送量之瀏覽器端硬體擷取與分散式雲端儲存傳輸平台。將原本需 4 道繁瑣手動指令的命令列流程，重構為流暢的一鍵式 Web 自動化傳輸管線，使資料傳輸延遲大幅降低 **76%–81%** (由每張 43–59 秒降至 **10–11 秒**)。",
      skillSections: [
        {
          heading: "前端與硬體整合架構",
          items: [
            "實作會話級別之 WebUSB 與 WebADB 協定通訊，實現瀏覽器端對硬體裝置的無縫直連存取。",
            "設計三層式傳輸排程器 (循序 USB 擷取、平行分塊上傳與 15 檔案 In-Flight 佇列)，在數 GB 大檔案傳輸時將記憶體佔用嚴格限制在 **105 MB 以內**。",
            "實現 Protocol Buffers 二進位解碼、客戶端影像 Metadata 提取及即時記憶體回收釋放機制。",
          ],
        },
        {
          heading: "後端 RPC 與儲存基礎架構",
          items: [
            "以 Python gRPC 架構多執行緒並行服務管線，支援跨叢集分散式儲存傳輸。",
            "導入安全 OAuth 2.0 與權限型憑證委派機制，確保雲端檔案傳輸授權與鑑別安全性。",
            "透過單檔 Checkpoint 斷點追蹤與嚴密交易狀態驗證，防範網路中斷重試時的重複傳輸與資料毀損。",
          ],
        },
      ],
      isInternal: true,
      internalNote: "Google 內部機密系統 (Proprietary)",
    },
    {
      name: "視覺比對與 3A 遙測分析引擎 (支援 Google)",
      isFeatured: false,
      category: "調校與演算法評估工具",
      type: "企業級 Web 應用系統",
      duration: "2024 年 11 月 – 至今",
      logoClass: "bg-diffing-logo",
      logoIcon: "fa-solid fa-sliders",
      description: "專為相機 3A 影像調校與演算法評估打造的響應式視覺比對與數據分析工具。透過導入擷取資料庫之決定性配對 ID (Pair-ID) 追蹤與索引，徹底解決不同演算法版本間影像錯位的長年調校瓶頸，確保影像比較 100% 精準對齊。",
      skillSections: [
        {
          heading: "前端響應式架構與遙測分析",
          items: [
            "導入擷取資料庫之決定性配對 ID (Pair-ID) 追蹤機制，徹底消除影像比對錯位，使相機調校工程師能在絕對保證 1:1 對齊基準下檢視演算法差異。",
            "基於 Angular Signals 架構細粒度狀態管理，結合自訂相等性比對機制，徹底消除不必要的重複計算。",
            "整合 **24 小時本機 IndexedDB 快取**，大幅減少影像比對與遙測資料重複抓取時的後端伺服器負載。",
            "打造支援 **19 項指標的除錯日誌解析器**與多屬性排序引擎，深入分析自動白平衡增益 (AWB Gains)、色溫與曝光等關鍵相機調校參數。",
            "設計具備響應式即時驗證之動態表單，滿足複雜相機資料集的檢索與篩選工作流。",
          ],
        },
      ],
      isInternal: true,
      internalNote: "Google 內部機密系統 (Proprietary)",
    },
  ]);

  // ============================================================================
  // Public Namespace Export
  // ============================================================================

  const enBundle = Object.freeze({
    UI_TEXT: EN_UI_TEXT,
    SKILLS_DATA: EN_SKILLS_DATA,
    INFO_DATA: EN_INFO_DATA,
    EDUCATION_DATA: EN_EDUCATION_DATA,
    EXPERIENCE_DATA: EN_EXPERIENCE_DATA,
    PROJECTS_DATA: EN_PROJECTS_DATA,
  });

  const zhBundle = Object.freeze({
    UI_TEXT: ZH_UI_TEXT,
    SKILLS_DATA: ZH_SKILLS_DATA,
    INFO_DATA: ZH_INFO_DATA,
    EDUCATION_DATA: ZH_EDUCATION_DATA,
    EXPERIENCE_DATA: ZH_EXPERIENCE_DATA,
    PROJECTS_DATA: ZH_PROJECTS_DATA,
  });

  /** @type {ResumeData} */
  const ResumeData = Object.freeze({
    en: enBundle,
    zh: zhBundle,
    // Top-level backward compatibility
    SKILLS_DATA: EN_SKILLS_DATA,
    INFO_DATA: EN_INFO_DATA,
    EDUCATION_DATA: EN_EDUCATION_DATA,
    EXPERIENCE_DATA: EN_EXPERIENCE_DATA,
    PROJECTS_DATA: EN_PROJECTS_DATA,
    UI_TEXT: EN_UI_TEXT,
  });

  root.ResumeData = ResumeData;
})();
