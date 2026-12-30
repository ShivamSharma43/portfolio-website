// All of the site's words live here. Edit this file to change content;
// the components only decide how it moves.

export const person = {
  name: "Shivam Sharma",
  first: "Shivam",
  role: ["Software &", "AI Engineer"],
  location: "Ranchi, India",
  timezone: "Asia/Kolkata",
  email: "shivamsharmaxd43@gmail.com",
  resume: "/Shivam_Sharma_Resume.pdf",
  links: {
    github: "https://github.com/ShivamSharma43",
    linkedin: "https://www.linkedin.com/in/shivam-sharma-1ss/",
    leetcode: "https://leetcode.com/u/shivam_sharma10230/",
    codeforces: "https://codeforces.com/profile/shivam__sharma",
    tracker: "https://shivamsharma43.github.io/oss-contributions/"
  }
};

export const nav = [
  {id: "about", label: "About"},
  {id: "open-source", label: "Open source"},
  {id: "work", label: "Work"},
  {id: "skills", label: "Skills"},
  {id: "journey", label: "Journey"},
  {id: "contact", label: "Contact"}
];

export const hero = {
  kicker: "Hi, I'm Shivam",
  cta: "See my work",
  // {merged} is replaced with the live count of merged pull requests.
  blurb:
    "I work on AI agent security at Isonapse and on backend and observability at CoreWorks AI. {merged} of my pull requests have been merged into open-source projects."
};

export const curtain = {
  kicker: "Why me",
  headline: ["Fixes that", "get merged", "upstream."],
  // {merged}, {repos} are live values.
  note: "{merged} pull requests merged into {repos} projects since October 2026."
};

// The four figures around the arch. `live` pulls its value from the open-source data.
export const stats = [
  {
    id: "cgpa",
    value: 9.1,
    decimals: 1,
    from: 8.2,
    caption: ["CGPA in B.Tech CSE (AI & ML)", "BIT Mesra"]
  },
  {
    id: "prs",
    live: "merged",
    value: 476,
    from: 380,
    caption: ["Pull requests merged", "into open-source projects"]
  },
  {
    id: "leetcode",
    value: 1700,
    from: 1480,
    suffix: "+",
    caption: ["LeetCode rating", "700+ problems solved"]
  },
  {
    id: "amazon",
    prefix: "Top ",
    value: 500,
    from: 620,
    caption: ["Amazon ML Challenge", "SMAPE 55.3"]
  }
];

export const about = {
  // Words wrapped in *asterisks* are set in italic.
  statement:
    "I'm Shivam, a final-year computer science student at BIT Mesra. I work on *AI agent security* and on the backend systems that keep products *observable.*",
  paragraphs: [
    "At Isonapse I own native Windows support for a platform that checks what coding agents such as Claude Code are about to do, and blocks unsafe actions before they run.",
    "At CoreWorks AI I'm moving observability from AWS CloudWatch to an OpenObserve-based stack, and I shipped Deal Room, the buyer portal in the company's AI sales product."
  ],
  facts: [
    {value: "9.1", label: "CGPA out of 10"},
    {value: "2023 – 2027", label: "B.Tech, BIT Mesra"},
    {value: "Isonapse", label: "AI agent security"},
    {value: "CoreWorks AI", label: "Backend & observability"}
  ],
  postcards: {
    kicker: "Off the clock",
    line: "Away from the laptop, I'm usually *in the mountains.*"
  }
};

const search = orgs =>
  "https://github.com/search?q=is%3Apr+author%3AShivamSharma43+is%3Amerged+" +
  orgs.map(o => `org%3A${o}`).join("+") +
  "&type=pullrequests";

// Matched by id to the groups computed in src/lib/oss.js.
export const ossGroups = {
  microsoft: {
    name: "Microsoft",
    avatar: "microsoft",
    host: "github.com/microsoft",
    projects:
      "Agent Governance Toolkit, PyRIT, Agent Framework, Edge AI, TypeSpec, MCP",
    blurb:
      "Closed command-denylist bypasses in the agent hypervisor (sudo, doas, xargs, wrappers, quoted redirections) with fail-closed parsing. In PyRIT, closed detection gaps in the security scorers and completed the identifiers on 20+ converters so red-team runs can be reproduced.",
    url: search(["microsoft"]),
    theme: "ivory"
  },
  google: {
    name: "Google Cloud",
    avatar: "googlecloudplatform",
    host: "github.com/GoogleCloudPlatform",
    projects: "k8s-aibom · top outside contributor",
    blurb:
      "Added detection for 9 model-serving and vector-DB runtimes (TorchServe, KServe, Vespa and others) to an AI-BOM Kubernetes controller written in Go. Fixed digest lookup, config hot-reload, duplicate events and webhook retries.",
    url: search(["GoogleCloudPlatform"]),
    theme: "cobalt"
  },
  elastic: {
    name: "Elastic",
    avatar: "elastic",
    host: "github.com/elastic",
    projects: "Connectors",
    blurb:
      "Fixed data-loss and indexing bugs in 30 connectors, including Jira, Confluence, SharePoint, Salesforce and GitLab: pagination that dropped data, unencoded JQL and CQL queries, and failed listings that silently deleted documents in 8 connectors.",
    url: search(["elastic"]),
    theme: "rose"
  },
  apache: {
    name: "Apache",
    avatar: "apache",
    host: "github.com/apache",
    projects:
      "DevLake, Superset, Arrow Go, Iceberg Go, Iceberg Python, Airflow",
    blurb:
      "Fixed correctness bugs in Arrow and Iceberg (sliced-array casts, silent decimal rounding), time-grain and epoch SQL in 15 Superset database engines, and data bugs in 22 DevLake plugins.",
    url: search(["apache"]),
    theme: "wine"
  },
  others: {
    name: "NVIDIA, A2A & others",
    avatar: "nvidia",
    host: "github.com · 8 organisations",
    projects: "NeMo Agent Toolkit, A2A SDKs, OTel Operator, k8sgpt, Feast",
    blurb:
      "Fixed LLM profiling across 8 agent frameworks (LangChain, CrewAI, LlamaIndex and others) in NeMo Agent Toolkit, A2A protocol cross-version interop and cancellation races, and bugs in k8sgpt, Feast and the OpenTelemetry Operator.",
    url: search([
      "NVIDIA",
      "NVIDIA-NeMo",
      "a2aproject",
      "open-telemetry",
      "livekit",
      "k8sgpt-ai",
      "feast-dev",
      "docling-project"
    ]),
    theme: "noir"
  }
};

export const work = [
  {
    id: "isonapse",
    index: "Isonapse",
    kicker: "Experience · AI agent security",
    title: "Isonapse",
    meta: "Software Development & AI Engineer · Remote, Switzerland",
    tagline:
      "Checks what a coding agent is about to do, and blocks it when policy says no.",
    sections: [
      {
        label: "What I own",
        text: "Native Windows support: a protected Windows service, a one-file installer and a local app for following agent activity live, writing file-blocking rules and activating them with administrator approval."
      },
      {
        label: "How it's tested",
        text: "Closed Windows-specific policy bypasses (junctions, network shares, drive-relative paths, Git Bash path handling), each with regression tests. Acceptance runs on clean Windows 11 VMs, backed by 1,200+ automated tests in GitHub Actions."
      }
    ],
    tags: [
      "Windows service",
      "Installer",
      "Policy enforcement",
      "GitHub Actions",
      "macOS & Linux sandboxing"
    ],
    mock: "policy"
  },
  {
    id: "observability",
    index: "Observability",
    kicker: "Experience · Observability",
    title: "CloudWatch to CtrlB",
    meta: "Software Engineer Intern, CoreWorks AI · Remote, Bangalore",
    tagline:
      "Every metric, log and alarm is written to both systems until the numbers agree.",
    sections: [
      {
        label: "What I own",
        text: "The migration from AWS CloudWatch to CtrlB, an OpenObserve-based stack. Backend metrics, logs and alarms are dual-written, and 240+ CloudWatch alarms are translated into PromQL alert rules that sync on every deploy."
      },
      {
        label: "How I know it works",
        text: "A daily parity report compares 170+ metrics, logs and alerts across both systems. I used it to trace missed and false alerts before retiring the custom metrics that make up about 60% of the CloudWatch bill."
      }
    ],
    tags: ["AWS CloudWatch", "PromQL", "OpenObserve", "CI/CD"],
    mock: "parity"
  },
  {
    id: "dealroom",
    index: "Deal Room",
    kicker: "Experience · Full stack",
    title: "Deal Room",
    meta: "Software Engineer Intern, CoreWorks AI · Remote, Bangalore",
    tagline: "The buyer portal inside Legend, CoreWorks' AI sales platform.",
    sections: [
      {
        label: "What I shipped",
        text: "Took it from release testing through launch in 15 merged PRs across backend and frontend: OTP sign-in for buyers, secure file and video delivery, and a Slack loop that sends sellers' replies back to buyers. Verified with a 20/20 browser end-to-end pass."
      },
      {
        label: "Also at CoreWorks",
        text: "Seven full-stack connectors on Composio behind one shared preview/import API, a fix for over-masking in a GLiNER + LLM PII detector, and a Kinesis analytics pipeline extended to 40+ event types and 5 CRM destinations."
      }
    ],
    tags: ["OTP sign-in", "Slack", "Composio", "AWS Kinesis", "AWS Batch"],
    mock: "dealroom"
  },
  {
    id: "intelliquery",
    index: "IntelliQuery",
    kicker: "Project · Local-first analytics",
    title: "IntelliQuery",
    meta: "FastAPI, React, LangGraph, pandas, MongoDB, Ollama",
    tagline:
      "Ask a CSV, an Excel file or a MongoDB collection a question in plain English.",
    sections: [
      {
        label: "How it works",
        text: "A 7-node LangGraph pipeline handles intent, schema resolution, pandas computation and synthesis. A schema detector infers column roles with nothing hardcoded and feeds a pandas engine of 8 composable operations."
      },
      {
        label: "Why the answers hold",
        text: "Answers are grounded in a MongoDB vector store and carry citations. The local Ollama model (Llama 3) only narrates results that pandas has already computed."
      }
    ],
    tags: ["FastAPI", "React", "LangGraph", "pandas", "MongoDB", "Ollama"],
    link: {
      label: "View on GitHub",
      url: "https://github.com/ShivamSharma43/talk-to-data"
    },
    mock: "query"
  }
];

export const moreBuilds = [
  {
    name: "QuickMart",
    what: "E-commerce platform on the MERN stack with a REST API",
    stack: "MongoDB · Express · React · Node",
    live: "https://quickmart-nine.vercel.app/",
    code: "https://github.com/ShivamSharma43/QuickMart",
    preview: "quickmart"
  },
  {
    name: "NumisNest",
    what: "A catalogue of rare and historical Indian coins",
    stack: "React",
    live: "https://numis-nest.vercel.app",
    code: "https://github.com/ShivamSharma43/NumisNest",
    preview: "numisnest"
  },
  {
    name: "Open-source tracker",
    what: "Every pull request I've had merged, refreshed daily by a GitHub Action",
    stack: "Python · GitHub Actions",
    live: "https://shivamsharma43.github.io/oss-contributions/",
    code: "https://github.com/ShivamSharma43/oss-contributions"
  },
  {
    name: "Club Membership Trends",
    what: "Time-series and regression analysis of student club membership",
    stack: "Python",
    code: "https://github.com/ShivamSharma43/Exploring-Club-Membership-Trends",
    preview: "trends"
  },
  {
    name: "Amazon ML Challenge",
    what: "My entry, which finished in the top 500 with a SMAPE of 55.3",
    stack: "Jupyter · Python",
    code: "https://github.com/ShivamSharma43/Amazon_ML_Project"
  }
];

export const skills = {
  families: [
    {id: "lang", label: "Languages"},
    {id: "backend", label: "Backend"},
    {id: "data", label: "Databases"},
    {id: "frontend", label: "Frontend"},
    {id: "tools", label: "Tools"},
    {id: "cloud", label: "Cloud"},
    {id: "ai", label: "AI & data"},
    {id: "core", label: "Fundamentals"}
  ],
  // sym: the element symbol. logo: key in src/lib/logos.js (full-colour brand mark).
  // icon: key in src/lib/icons.js (single-colour mark). glyph: a drawn symbol, for things with no logo.
  elements: [
    {
      sym: "C++",
      name: "C++",
      family: "lang",
      logo: "cplusplus",
      note: "Codeforces and LeetCode, 700+ problems."
    },
    {
      sym: "Py",
      name: "Python",
      family: "lang",
      logo: "python",
      note: "PyRIT, Elastic connectors, Superset, IntelliQuery."
    },
    {
      sym: "Go",
      name: "Go",
      family: "lang",
      logo: "go",
      note: "k8s-aibom, Arrow Go, Iceberg Go, DevLake, k8sgpt."
    },
    {
      sym: "Js",
      name: "JavaScript",
      family: "lang",
      logo: "javascript",
      note: "React front ends and Node services."
    },
    {sym: "Ts", name: "TypeScript", family: "lang", logo: "typescript"},
    {sym: "Jv", name: "Java", family: "lang", logo: "java"},
    {
      sym: "Sq",
      name: "SQL",
      family: "lang",
      glyph: "sql",
      note: "Time-grain and epoch SQL fixes in 15 Superset engines."
    },

    {
      sym: "Fa",
      name: "FastAPI",
      family: "backend",
      logo: "fastapi",
      note: "IntelliQuery's backend."
    },
    {
      sym: "No",
      name: "Node.js",
      family: "backend",
      logo: "nodejs",
      note: "QuickMart's REST API."
    },
    {
      sym: "Ex",
      name: "Express.js",
      family: "backend",
      logo: "express",
      note: "QuickMart's REST API."
    },

    {sym: "Pg", name: "PostgreSQL", family: "data", logo: "postgresql"},
    {
      sym: "Mg",
      name: "MongoDB",
      family: "data",
      logo: "mongodb",
      note: "Vector store and query memory in IntelliQuery."
    },
    {sym: "Rd", name: "Redis", family: "data", logo: "redis"},

    {
      sym: "Re",
      name: "React",
      family: "frontend",
      logo: "react",
      note: "IntelliQuery and QuickMart."
    },
    {
      sym: "Tw",
      name: "Tailwind CSS",
      family: "frontend",
      logo: "tailwindcss",
      note: "IntelliQuery's front end."
    },

    {sym: "Gt", name: "Git", family: "tools", logo: "git"},
    {
      sym: "Gh",
      name: "GitHub",
      family: "tools",
      logo: "github",
      note: "Where the open-source work lives."
    },
    {sym: "Dk", name: "Docker", family: "tools", logo: "docker"},
    {
      sym: "K8",
      name: "Kubernetes",
      family: "tools",
      logo: "kubernetes",
      note: "AI-BOM controller, OTel Operator, k8sgpt."
    },
    {sym: "Hm", name: "Helm", family: "tools", logo: "helm"},
    {sym: "Pm", name: "Postman", family: "tools", logo: "postman"},
    {sym: "Pt", name: "Pytest", family: "tools", logo: "pytest"},
    {
      sym: "Lx",
      name: "Linux",
      family: "tools",
      logo: "linux",
      note: "Sandboxing and shell mediation work at Isonapse."
    },

    {
      sym: "Aw",
      name: "AWS",
      family: "cloud",
      logo: "aws",
      note: "Batch, Kinesis and CloudWatch at CoreWorks AI."
    },
    {
      sym: "Ba",
      name: "AWS Batch",
      family: "cloud",
      logo: "awsbatch",
      note: "Fan-out job syncing 10K+ users."
    },
    {
      sym: "Kn",
      name: "AWS Kinesis",
      family: "cloud",
      logo: "awskinesis",
      note: "Analytics pipeline extended to 40+ event types."
    },
    {
      sym: "Cw",
      name: "CloudWatch",
      family: "cloud",
      logo: "cloudwatch",
      note: "240+ alarms translated to PromQL rules."
    },
    {
      sym: "Ev",
      name: "Event-driven architecture",
      family: "cloud",
      glyph: "events"
    },
    {
      sym: "Ci",
      name: "CI/CD",
      family: "cloud",
      logo: "githubactions",
      note: "1,200+ automated tests in GitHub Actions."
    },

    {
      sym: "Lg",
      name: "LangGraph",
      family: "ai",
      icon: "langgraph",
      note: "The 7-node pipeline in IntelliQuery."
    },
    {
      sym: "Ol",
      name: "Ollama",
      family: "ai",
      logo: "ollama",
      note: "Local Llama 3 that narrates pandas results."
    },
    {
      sym: "Pd",
      name: "pandas",
      family: "ai",
      logo: "pandas",
      note: "An engine of 8 composable operations."
    },

    {
      sym: "Ds",
      name: "Data structures & algorithms",
      family: "core",
      glyph: "tree",
      note: "1,700+ on LeetCode, 1,200+ on Codeforces."
    },
    {sym: "Sd", name: "System design", family: "core", glyph: "system"},
    {sym: "Os", name: "Operating systems", family: "core", glyph: "os"},
    {
      sym: "Oo",
      name: "Object-oriented programming",
      family: "core",
      glyph: "objects"
    },
    {sym: "Db", name: "DBMS", family: "core", glyph: "dbms"},
    {sym: "Cn", name: "Computer networks", family: "core", glyph: "network"}
  ]
};

export const journey = [
  {
    year: "2019",
    kicker: "School",
    title: "DAV Public School, Bariatu",
    place: "Ranchi · 2019 to 2022",
    text: "Classes 10 and 12. Scored 94.6% in class 10 and 92% in class 12."
  },
  {
    year: "2023",
    kicker: "Education",
    title: "B.Tech in Computer Science (AI & ML)",
    place: "Birla Institute of Technology, Mesra · 2023 to 2027",
    text: "CGPA 9.1 out of 10."
  },
  {
    year: "2024",
    kicker: "Award",
    title: "GP Birla Scholarship",
    place: "BIT Mesra",
    text: "Awarded for academic excellence in 2024, and again in 2025."
  },
  {
    year: "2026",
    kicker: "Experience",
    title: "Software Engineer Intern",
    place: "CoreWorks AI · Remote, Bangalore",
    text: "Own the observability migration from CloudWatch to CtrlB. Shipped Deal Room and seven data connectors.",
    current: true
  },
  {
    year: "2026",
    kicker: "Open source",
    title: "First pull request merged",
    place: "October 2026",
    // {merged}, {repos} are live values.
    text: "{merged} merged in total since then, across {repos} projects from Microsoft, Google Cloud, Apache, Elastic and NVIDIA."
  },
  {
    year: "2026",
    kicker: "Experience",
    title: "Software Development & AI Engineer",
    place: "Isonapse GmbH · Remote, Switzerland",
    text: "Own native Windows support for an AI agent security platform.",
    current: true
  },
  {
    year: "2027",
    kicker: "Education",
    title: "Graduation",
    place: "BIT Mesra",
    text: "The B.Tech finishes in 2027."
  },
  {
    year: "Next",
    kicker: "What's next",
    title: "AI Engineer Intern",
    place: "Amgen",
    text: "I'm joining Amgen next, as an AI Engineer Intern."
  }
];

export const recognition = {
  heading: "Ratings, ranks *and receipts.*",
  items: [
    {
      figure: "1,700+",
      caption: "LeetCode rating, with 700+ problems solved",
      title: "LeetCode",
      meta: "Rating 1,700+",
      url: "https://leetcode.com/u/shivam_sharma10230/"
    },
    {
      figure: "1,200+",
      caption: "Codeforces rating",
      title: "Codeforces",
      meta: "Rating 1,200+",
      url: "https://codeforces.com/profile/shivam__sharma"
    },
    {
      figure: "Top 500",
      caption: "in the Amazon ML Challenge, SMAPE 55.3",
      title: "Amazon ML Challenge",
      meta: "Top 500"
    },
    {
      figure: "2×",
      caption: "semi-finalist: Hack-On with Amazon 2026 and Flipkart Grid 8.0",
      title: "Hack-On with Amazon 2026 · Flipkart Grid 8.0",
      meta: "Semi-finalist"
    },
    {
      figure: "2×",
      caption: "GP Birla Scholarship at BIT Mesra, 2024 and 2025",
      title: "GP Birla Scholarship",
      meta: "2024 · 2025"
    },
    {
      figure: "9.1",
      caption: "CGPA out of 10 at BIT Mesra",
      title: "B.Tech CSE (AI & ML)",
      meta: "CGPA 9.1"
    },
    {
      figure: "ML + DL",
      caption:
        "Machine Learning & Deep Learning Specialization by Andrew Ng on Coursera",
      title: "Machine Learning & Deep Learning Specialization",
      meta: "Andrew Ng · Coursera"
    }
  ]
};

export const contact = {
  heading: ["Building something that", "has to *hold up?*"],
  sub: "I'm graduating in 2027 and open to full-time roles. Email is the fastest way to reach me."
};
