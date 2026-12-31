/* Updated 2026-12-31. Edit freely — re-running sync_resume.py will reformat this block. */
window.SITE_CONTENT = {
  "name": "Lalit More",
  "initials": "LM",
  "setNumber": "2027",
  "eyebrow": "CS + Data Science · Class of 2027",
  "role": "Data Science Intern at Gordon Food Service",
  "tagline": "building governed data pipelines in SQL, dbt, and BigQuery, plus multi-agent LLM applications on the Claude API and Gemini.",
  "status": "Open to Work",
  "resumeUrl": "resume.pdf",
  "email": "lalitmore.pro@gmail.com",
  "socials": {
    "github": "https://github.com/lalitmore",
    "linkedin": "https://www.linkedin.com/in/lalitmore/"
  },
  "stats": [
    { "val": "05", "lab": "Projects" },
    { "val": "3.67", "lab": "GPA" },
    { "val": "7", "lab": "Languages" },
    { "val": "\u221e", "lab": "Coffee" }
  ],
  "about": {
    "paragraphs": [
      "I'm a senior double-majoring in **Computer Science & Data Science** at the University of Pittsburgh, and a **Data Science Intern at Gordon Food Service**, where I build governed data pipelines in SQL, dbt, and BigQuery over SAP data.",
      "I also build **multi-agent LLM applications** on the Claude API and Gemini, and I'm a teaching assistant for Data Structures & Algorithms. Google Cloud Certified Associate Cloud Engineer.",
      "Outside class I maintain open-source tooling, compete in CTFs and Kaggle, and over-engineer my home lab. Always looking for the next hard problem."
    ],
    "specs": [
      { "key": "LOCATION",   "val": "Chester Springs, PA" },
      { "key": "STATUS",     "val": "Open to Work", "highlight": true },
      { "key": "FOCUS",      "val": "SWE · Data · AI / LLM" },
      { "key": "LANGUAGES",  "val": "Python · SQL · Java · JS" },
      { "key": "GPA",        "val": "3.67 / 4.00" },
      { "key": "GRADUATION", "val": "April 2027" }
    ]
  },
  "experience": [
    {
      "title": "Data Science Intern", "org": "Gordon Food Service", "dates": "Oct 2026 – Present", "color": "red",
      "points": [
        "Built 2 governed inventory datasets covering 6M+ rows, passing all 22 data quality tests, with ELT pipelines in dbt and BigQuery over SAP S/4HANA stock data.",
        "Exposed 33 SAP lane attributes as analysis-ready columns by pivoting key-value characteristic data into a plant-to-plant lane mart guarded by a grain test.",
        "Automated hourly Jira and GitLab triage with a Claude Code agent that drafts code fixes and review replies for approval, covered by 469 automated tests."
      ]
    },
    {
      "title": "SAP Analyst Intern (Procure-to-Pay)", "org": "Gordon Food Service", "dates": "May 2026 – Aug 2026", "color": "blue",
      "points": [
        "Eliminated 414 duplicate plant records by building a Plant Master dimension from 10+ SAP tables.",
        "Restored ~1.6M production data points and cut duplicate key groups from 1,437 to 0 by refactoring SAP characteristics joins validated across 710K+ materials.",
        "Held a 100% test pass rate in CI across a 394-model dbt repository while refactoring 8 legacy models."
      ]
    },
    {
      "title": "Undergraduate Research Assistant", "org": "University of Pittsburgh", "dates": "Sep 2025 – May 2026", "color": "green",
      "points": [
        "Fine-tuned a LLaMA model with LoRA in PyTorch to detect cyberattacks in real time from network packet traces.",
        "Built a LangGraph multi-agent workflow that coordinates specialized agents to analyze packet traces."
      ]
    },
    {
      "title": "Teaching Assistant, Data Structures & Algorithms", "org": "University of Pittsburgh", "dates": "Sep 2025 – Present", "color": "orange",
      "points": [
        "Teach weekly recitations for 30+ students on arrays, stacks, heaps, and algorithm design."
      ]
    }
  ],
  "skills": [
    {
      "label": "Data Engineering", "color": "orange",
      "items": ["ELT pipelines", "dbt", "BigQuery", "Data modeling", "Data quality testing", "Data governance", "CI/CD (GitLab)", "SAP S/4HANA data"]
    },
    {
      "label": "AI / LLM", "color": "green",
      "items": ["Claude API", "Claude Code", "Gemini 2.5", "Google ADK", "LangGraph", "LLaMA / LoRA fine-tuning", "Multi-agent systems", "Tool use", "RAG", "Prompt engineering", "Structured outputs"]
    },
    {
      "label": "Languages", "color": "red",
      "items": ["Python", "SQL", "Java", "JavaScript", "C", "C#", "HTML/CSS"]
    },
    {
      "label": "Frameworks", "color": "gold",
      "items": ["FastAPI", "Flask", "React", "Next.js", "Node.js", "PyTorch", "Pydantic", "Pandas", "NumPy", "Plotly", "JUnit"]
    },
    {
      "label": "Cloud & Tools", "color": "purple",
      "items": ["Google Cloud Run", "Secret Manager", "Cloud Storage", "Docker", "Git", "Jira", "Vercel", "TravisCI"]
    }
  ],
  "projects": [
    {
      "setNum": "SET #001",
      "category": "ds",
      "badge": "AI / ML",
      "color": "blue",
      "title": "Atlas AI \u2014 Multi-Agent Travel Planner",
      "desc": "Live planner where 4 Gemini agents produce grounded, route-optimized itineraries in ~40–60 seconds. Replaced LLM routing with a deterministic 2-opt TSP solver in Python, cutting routing errors and cost to near zero. Curbed hallucinations and held cost to cents per itinerary with Pydantic schemas, model tiering, and a spend cap.",
      "metrics": [
        { "val": "40-60s", "lab": "End-to-end" },
        { "val": "4", "lab": "Agents" },
        { "val": "~$0", "lab": "Cost at rest" }
      ],
      "tags": ["Python", "Google ADK", "Gemini 2.5", "FastAPI", "Docker", "Google Cloud Run", "Next.js", "Vercel"],
      "links": [
        { "label": "View Code", "url": "https://github.com/lalitmore/Atlas-AI", "primary": true }
      ]
    },
    {
      "setNum": "SET #002",
      "category": "ds",
      "badge": "AI / ML",
      "color": "red",
      "title": "AI Competitive Intelligence Agent",
      "desc": "Claude API agent with web search that writes a competitive brief on any public company in under 30 seconds. Deployed on Cloud Run with auto-scaling, Secret Manager, and Cloud Storage for zero infrastructure cost at rest.",
      "metrics": [
        { "val": "<30s", "lab": "Response time" },
        { "val": "$0", "lab": "Cost at rest" }
      ],
      "tags": ["Python", "FastAPI", "Docker", "Google Cloud Run", "Anthropic Claude API", "React"],
      "links": [
        { "label": "View Code", "url": "https://github.com/lalitmore/ai-research-agent", "primary": true }
      ]
    },
    {
      "setNum": "SET #003",
      "category": "ds",
      "badge": "ML / DATA",
      "color": "orange",
      "title": "VO2 — Wearable Analytics Platform",
      "desc": "Full-stack platform ingesting WHOOP, Oura, and Garmin data for time-series analysis and hypothesis testing, with retrieval-augmented generation grounded in PubMed literature to support research-grade self-experiments. Awarded Best AI for Decision Support at Carnegie Mellon University's TartanHacks.",
      "metrics": [
        { "val": "\ud83c\udfc6", "lab": "TartanHacks" }
      ],
      "tags": ["Next.js", "FastAPI", "Plotly", "RAG"],
      "links": []
    },
    {
      "setNum": "SET #004",
      "category": "ds",
      "badge": "ML / DATA",
      "color": "green",
      "title": "Smart Attendance System",
      "desc": "Built a real-time face recognition and attendance system using Python and OpenCV for image processing. Automated attendance logging by storing records in CSV files for structured data management.",
      "metrics": [],
      "tags": ["OpenCV", "Python"],
      "links": []
    },
    {
      "setNum": "SET #005",
      "category": "swe",
      "badge": "SWE",
      "color": "purple",
      "title": "Lost in Time",
      "desc": "Developed a 2D platformer game in Unity using C#, offering an experience that promotes social interaction. Integrated Unity's 2D Physics Engine for gravity, collisions, and platform interactions, improving realism.",
      "metrics": [],
      "tags": ["Unity", "C#"],
      "links": []
    },
    {
      "setNum": "SET #006",
      "category": "swe",
      "badge": "SWE",
      "color": "gold",
      "title": "Certifications",
      "desc": "Google Cloud Certified \u2014 Associate Cloud Engineer, July 2025.",
      "metrics": [],
      "tags": ["Google Cloud"],
      "links": [
        { "label": "View Certificate", "url": "https://www.credly.com/badges/b8e4725a-4dbc-4379-96e2-e7526caeb86e/linked_in_profile", "primary": true }
      ]
    }
  ]
};