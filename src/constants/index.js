import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,

  reactjs,
  angular,
  php,
  python,
  mysql,
 
  nodejs,
  mongodb,
  git,
  docker,
  willsj,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  threejs,
} from "../assets";
import project01Main from "../assets/projects/project 01/project_01_1.png";
import project01Image2 from "../assets/projects/project 01/project_01_2.png";
import project01Image3 from "../assets/projects/project 01/project_01_3.png";
import project01Image4 from "../assets/projects/project 01/project_01_4.png";

import project02 from "../assets/projects/project_02.png";

import project03 from "../assets/projects/project_03.png";

import project04 from "../assets/projects/project_04.png";

import project05Main from "../assets/projects/project 05/project_05_1.png";
import project05Image2 from "../assets/projects/project 05/project_05_2.png";
import project05Image3 from "../assets/projects/project 05/project_05_3.png";
import project05Image4 from "../assets/projects/project 05/project_05_4.png";

import project06Main from "../assets/projects/project 06/project_06_1.png";
import project06Image2 from "../assets/projects/project 06/project_06_2.png";
import project06Image3 from "../assets/projects/project 06/project_06_3.png";
import project06Image4 from "../assets/projects/project 06/project_06_4.png";

import project07Main from "../assets/projects/project 07/project_07_1.png";
import project07Image2 from "../assets/projects/project 07/project_07_2.png";
import project07Image3 from "../assets/projects/project 07/project_07_3.png";
import project07Image4 from "../assets/projects/project 07/project_07_4.png";

import project08Main from "../assets/projects/project 08/project_08_1.png";
import project08Image2 from "../assets/projects/project 08/project_08_2.png";
import project08Image3 from "../assets/projects/project 08/project_08_3.png";
import project08Image4 from "../assets/projects/project 08/project_08_4.png";

import project09Main from "../assets/projects/project 09/project_09_1.png";
import project09Image2 from "../assets/projects/project 09/project_09_2.png";
import project09Image3 from "../assets/projects/project 09/project_09_3.png";
import project09Image4 from "../assets/projects/project 09/project_09_4.png";

import project10Main from "../assets/projects/project 10/project_10_1.png";
import project10Image2 from "../assets/projects/project 10/project_10_2.png";
import project10Image3 from "../assets/projects/project 10/project_10_3.png";
import project10Image4 from "../assets/projects/project 10/project_10_4.png";

import project11Main from "../assets/projects/project 11/project_11_1.png";
import project11Image2 from "../assets/projects/project 11/project_11_2.png";
import project11Image3 from "../assets/projects/project 11/project_11_3.png";
import project11Image4 from "../assets/projects/project 11/project_11_4.png";

import project12Main from "../assets/projects/project 12/project_12_1.png";
import project12Image2 from "../assets/projects/project 12/project_12_2.png";
import project12Image3 from "../assets/projects/project 12/project_12_3.png";
import project12Image4 from "../assets/projects/project 12/project_12_4.png";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "security", title: "Security" },
  { id: "certs", title: "Certs" },
  { id: "work", title: "Journey" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

// ── What I do (About / introduction capabilities) ────────────────────────────
// Two primary career tracks + supporting engineering and Purple Team strengths.
const services = [
  {
    type: "primary",
    tag: "FULL-STACK",
    title: "Full-Stack Engineering",
    icon: web,
    desc: "Building production-ready web applications from responsive interfaces to APIs, databases, authentication and deployment.",
    items: ["React / Angular", "Laravel / Node.js", "REST APIs", "SQL / NoSQL"],
    accent: "#22d3ee",
  },
  {
    type: "primary",
    tag: "SECURITY",
    title: "Security Engineering",
    icon: backend,
    desc: "Designing, testing and improving secure systems with practical experience across monitoring, detection, network analysis and secure development.",
    items: ["Detection Engineering", "Network Security", "Threat Analysis", "Secure Architecture"],
    accent: "#22e39a",
  },
  {
    type: "support",
    tag: "BUILD",
    title: "Secure Backend & API Engineering",
    icon: creator,
    desc: "Authentication, RBAC, API hardening, validation, database design and security-conscious backend development.",
    items: ["JWT / RBAC", "API Security", "Docker", "Cloud"],
    accent: "#f5b731",
  },
  {
    type: "support",
    tag: "DETECT",
    title: "Detection & Response Engineering",
    icon: mobile,
    desc: "Turning logs and telemetry into useful detections, investigation context and repeatable response workflows.",
    items: ["SIEM", "Log Analysis", "ATT&CK", "Incident Response"],
    accent: "#a78bfa",
  },
  {
    type: "purple",
    tag: "PURPLE / OFFENSE",
    title: "Adversary Validation",
    icon: web,
    desc: "Using controlled offensive techniques to validate attack paths, security controls and observable evidence without losing defensive context.",
    items: ["Recon", "Web Testing", "Attack Paths", "Control Validation"],
    accent: "#f43f5e",
  },
  {
    type: "purple",
    tag: "PURPLE / DEFENSE",
    title: "Detection Validation",
    icon: backend,
    desc: "Mapping simulated attacker behavior to telemetry, detections and response improvements so offensive findings strengthen defensive coverage.",
    items: ["Telemetry", "Detection Gaps", "Triage", "Coverage Improvement"],
    accent: "#38bdf8",
  },
];

// ── Tech bubbles ─────────────────────────────────────────────────────────────
const technologies = [
  { name: "HTML 5", icon: html },
  
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  {name: "Angular", icon: angular},
  { name: "PHP", icon: php },
  { name: "Python", icon: python },
  { name: "MySQL", icon: mysql },
  
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "git", icon: git },
  { name: "docker", icon: docker },
];

// ── SECURITY / SOC focus areas (new section) ─────────────────────────────────
// Blue-team capabilities you're building toward a SOC Analyst role.
const securityFocus = [
  {
    tag: "detect",
    title: "Threat Detection",
    desc: "Reading logs and telemetry to spot anomalies, IOCs and suspicious patterns before they escalate.",
    items: ["Log analysis", "IOC hunting", "Alert triage", "MITRE ATT&CK"],
    color: "#22d3ee",
  },
  {
    tag: "respond",
    title: "Incident Response",
    desc: "Working an alert end-to-end: scope, contain, investigate and document the timeline of an event.",
    items: ["Triage playbooks", "Containment", "Root-cause", "Reporting"],
    color: "#22e39a",
  },
  {
    tag: "monitor",
    title: "SIEM & Log Analysis",
    desc: "Centralising events, writing queries and building dashboards to keep systems continuously observed.",
    items: ["Splunk basics", "Wazuh", "Query building", "Dashboards"],
    color: "#f5b731",
  },
  {
    tag: "network",
    title: "Network Security",
    desc: "Understanding traffic, protocols and packet captures to trace how an attacker moves.",
    items: ["Wireshark", "Nmap", "TCP/IP", "Firewalls"],
    color: "#f43f5e",
  },
];

// Learning path — honest status tags. Edit as you progress.
// status: "active" (currently doing) | "target" (planned / studying toward)
const learningPath = [
  { name: "TryHackMe — SOC Level 1", status: "active" },
  { name: "Blue Team Labs Online", status: "active" },
  { name: "Linux & Bash", status: "active" },
  { name: "CompTIA Security+", status: "target" },
  { name: "Splunk Fundamentals", status: "target" },
  { name: "Hack The Box — Defensive", status: "target" },
];

// ── Journey / roadmap (Experience timeline) ──────────────────────────────────
// Honest, editable milestones — replace with your real dates & details.
const experiences = [
  {
    title: "Started Building for the Web",
    company_name: "Self-Study · Web Development Foundations",
    icon: html,
    iconBg: "#0d1626",
    date: "Foundation",
    points: [
      "Built a strong base in HTML, CSS and JavaScript by creating practical web interfaces and small applications.",
      "Progressed from front-end fundamentals into APIs, databases and end-to-end application development.",
    ],
  },
  {
    title: "Full-Stack Developer (Intern)",
    company_name: "Willsj Technologies LLC · Bur Dubai, UAE (Remote)",
    icon: willsj,
    iconBg: "#ffffff",
    date: "Mar 2025 - Nov 2025",
    points: [
      "Built back-end services for production products using PHP Laravel and MySQL, including JWT-based authentication and access control.",
      "Worked with REST APIs, Postman, Git/GitHub and CI/CD practices while applying secure development principles.",
      "Integrated and deployed application services on Google Cloud, gaining practical experience across full-stack and cloud workflows.",
    ],
  },
  {
    title: "Independent Project Development",
    company_name: "Self-Study · Hands-On Portfolio Projects",
    icon: reactjs,
    iconBg: "#0d1626",
    date: "Ongoing",
    points: [
      "Build end-to-end projects independently to strengthen React/Angular, Node.js, Laravel, FastAPI, databases, APIs and deployment skills.",
      "Use project-based learning to explore secure application design, automation, AI-assisted workflows and real-world engineering patterns.",
      "Continuously document, test and improve projects as part of structured self-study and portfolio development.",
    ],
  },
  {
    title: "Cybersecurity Hands-On Learning",
    company_name: "Home Lab · TryHackMe · Security Engineering",
    icon: backend,
    iconBg: "#0d1626",
    date: "Ongoing",
    points: [
      "Practise network analysis, vulnerability assessment, detection engineering, incident investigation and defensive security in hands-on labs.",
      "Use Windows, Linux and Kali lab systems with tools such as Wireshark, Nmap and Metasploit to understand attacks from both sides.",
      "Apply security concepts directly in self-built platforms instead of learning them only as theory.",
    ],
  },
  {
    title: "Purple Team Focus",
    company_name: "Offensive Validation ↔ Defensive Improvement",
    icon: creator,
    iconBg: "#0d1626",
    date: "Current Focus",
    points: [
      "Simulate realistic attack paths in controlled labs and use the resulting evidence to validate detections and defensive controls.",
      "Focus on MITRE ATT&CK mapping, detection coverage, attack-path analysis, threat hunting and evidence-driven response improvement.",
      "Build security engineering projects that connect red-team techniques with blue-team visibility and measurable defensive outcomes.",
    ],
  },
  {
    title: "Career Direction",
    company_name: "Security Engineering + Full-Stack Development",
    icon: creator,
    iconBg: "#0d1626",
    date: "Next Step",
    points: [
      "Targeting roles where I can engineer secure systems while continuing to build strong full-stack products and platforms.",
      "Developing toward security engineering and Purple Team responsibilities with a developer-first understanding of applications, APIs and cloud systems.",
      "Continuing hands-on study, certifications and practical projects to deepen both software engineering and cybersecurity capability.",
    ],
  },
];

// ── Projects ─────────────────────────────────────────────────────────────────
// Each project drives BOTH the card (Works section) and its own case-study page
// at /project/<slug>. Fill the case-study fields with your real content.
// Any optional field left empty/removed simply hides that section on the page:
//   overview, industry, deliverables[], context, problem, solution,
//   designSystem { colors[], typography[] }, gallery[], live_link
const projects = [
  {
    // ── card ──
    slug: "purpleforge-ai-purple-team-detection-investigation-soar",
    name: "🛡️ PurpleForge AI — Purple Team Detection, Investigation & SOAR Platform",
    tagline: "Bridging offensive security validation and defensive detection through an integrated Purple Team platform",
    description:
      "A full-stack Purple Team security engineering platform developed across 20 implementation milestones. PurpleForge AI integrates Windows and Linux security telemetry collection, network monitoring, threat detection, event correlation, threat hunting, MITRE ATT&CK mapping, AI-assisted anomaly analysis, investigation workflows and human-approved SOAR simulations. It connects controlled attack activity in an isolated VMware environment with defensive monitoring and evidence-driven response.",
    tags: [
      { name: "Python / FastAPI", color: "blue-text-gradient" },
      { name: "Angular / TypeScript", color: "pink-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "MITRE ATT&CK", color: "orange-text-gradient" },
      { name: "SOAR", color: "blue-text-gradient" },
    ],
    image: project09Main,
    source_code_link: "https://github.com/GihanShavinda/PurpleLoop",
    live_link: "",

    // ── case study ──
    overview:
      "PurpleForge AI is a Purple Team security engineering platform designed to connect adversary simulation, security telemetry, detection engineering and incident response in one integrated environment. It collects endpoint and network security events from Windows and Linux lab systems, processes and correlates security evidence, supports threat hunting and MITRE ATT&CK-aligned investigations, and provides AI-assisted anomaly analysis. Its response workflows emphasize controlled execution, human approval, traceability and measurable detection validation. The platform is developed and tested using an isolated VMware-based cybersecurity lab.",
    industry: "Cybersecurity · Security Engineering · Purple Team · SOC Operations",
    deliverables: [
      "Full-stack Purple Team security operations platform",
      "Windows and Linux security telemetry collection",
      "Sysmon and Linux event monitoring integration",
      "Network security monitoring and event ingestion",
      "Centralized security event normalization and processing",
      "Threat detection and event correlation workflows",
      "MITRE ATT&CK-aligned detection and investigation context",
      "Threat hunting and security investigation workspace",
      "AI-assisted anomaly analysis and detection insights",
      "Incident management and evidence-based investigation",
      "Detection validation and coverage evaluation workflows",
      "Human-approved SOAR and response simulations",
      "VMware-based isolated cyber range integration",
      "Security monitoring dashboards and operational reporting",
    ],
    technologies: [
      "Python 3.12",
      "FastAPI",
      "Angular",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Scikit-learn",
      "Suricata",
      "Sysmon",
      "Linux",
      "Windows",
      "VMware Workstation",
      "MITRE ATT&CK",
      "pytest",
      "REST APIs",
    ],
    role: "Security Engineering · Purple Team Development · Detection Engineering · Full-Stack Development",
    projectType: "Purple Team Detection, Investigation & SOAR Platform",
    status: "Implemented · VMware-based lab integration",
    highlights: [
      "Connects controlled offensive activity with defensive telemetry and detection workflows",
      "Combines endpoint and network monitoring in a centralized security platform",
      "Supports threat hunting, event correlation and MITRE ATT&CK-aligned investigations",
      "Integrates AI-assisted anomaly analysis into security investigation workflows",
      "Emphasizes human-approved response, auditability and controlled SOAR simulations",
      "Provides a VMware-based environment for practical security validation",
    ],

    context:
      "Security teams often operate offensive testing, endpoint monitoring, threat detection, investigation and incident response through separate tools. This separation makes it difficult to connect simulated attacker behavior with the telemetry generated by affected systems and determine whether defensive controls can detect and investigate the activity. PurpleForge AI was developed to bring these workflows together in a reproducible Purple Team environment.",
    problem:
      "A security platform needs more than isolated alerts or attack simulations. It must collect meaningful telemetry, identify suspicious behavior, correlate related events, provide investigation context and help validate whether defensive controls can recognize simulated adversary activity. Response workflows must also prevent unsafe automated actions and preserve analyst oversight.",
    solution:
      "PurpleForge AI provides an integrated workflow connecting VMware-based lab systems, Windows and Linux telemetry collectors, network monitoring, event processing, detection and correlation services, threat hunting, AI-assisted analysis and incident investigation. It incorporates MITRE ATT&CK context and detection validation while using controlled, human-approved SOAR workflows to support safe response simulation and operational traceability.",

    architecture: [
      {
        title: "Cyber Range & Attack Simulation",
        detail: "An isolated VMware environment provides Windows, Linux and Kali systems for controlled offensive testing and defensive validation.",
      },
      {
        title: "Telemetry Collection",
        detail: "Windows and Linux collectors gather endpoint and security events, while network monitoring tools provide additional security evidence.",
      },
      {
        title: "Ingestion & Normalization",
        detail: "FastAPI services receive, validate and normalize collected telemetry into structured security events.",
      },
      {
        title: "Detection & Correlation",
        detail: "Detection logic analyzes security events, identifies suspicious activity and correlates related observations into investigation context.",
      },
      {
        title: "Threat Intelligence & Hunting",
        detail: "Analyst workflows support threat hunting, MITRE ATT&CK mapping and investigation of suspicious behavior.",
      },
      {
        title: "AI-Assisted Analysis",
        detail: "Machine-learning-assisted anomaly analysis helps identify unusual activity and provides additional investigation insights.",
      },
      {
        title: "SOAR & Response",
        detail: "Controlled response workflows support simulations, approval requirements and auditable security operations.",
      },
      {
        title: "Analyst Dashboard & Evaluation",
        detail: "The Angular interface presents security monitoring, investigation and detection-validation information.",
      },
    ],

    features: [
      {
        title: "Integrated security telemetry",
        detail: "Collects endpoint and network security observations from connected Windows and Linux lab systems.",
        meta: "TELEMETRY",
      },
      {
        title: "Detection engineering",
        detail: "Processes normalized events through security detection workflows to identify suspicious activity.",
        meta: "DETECTION",
      },
      {
        title: "Event correlation",
        detail: "Connects related security observations to support incident investigation and provide broader activity context.",
        meta: "CORRELATION",
      },
      {
        title: "MITRE ATT&CK mapping",
        detail: "Associates relevant observed behaviors with adversary tactics and techniques for structured investigation.",
        meta: "ATT&CK",
      },
      {
        title: "Threat hunting",
        detail: "Provides workflows for searching and investigating security telemetry to identify suspicious patterns.",
        meta: "HUNTING",
      },
      {
        title: "AI-assisted anomaly analysis",
        detail: "Uses machine-learning-assisted analysis to help identify unusual activity within collected security events.",
        meta: "AI / ML",
      },
      {
        title: "Detection validation",
        detail: "Connects controlled lab activity with defensive monitoring to evaluate detection visibility and coverage.",
        meta: "VALIDATION",
      },
      {
        title: "Human-approved SOAR",
        detail: "Supports controlled response simulations with analyst approval and traceable security operations.",
        meta: "SOAR",
      },
    ],

    implementation: [
      "Developed a FastAPI backend for security telemetry ingestion and platform services",
      "Built an Angular and TypeScript interface for security monitoring and investigation workflows",
      "Integrated PostgreSQL for persistent platform and security operations data",
      "Implemented Windows and Linux telemetry collection workflows",
      "Integrated Sysmon-based Windows monitoring and Linux security event collection",
      "Connected network monitoring and detection components to the security event pipeline",
      "Implemented security event processing, detection and correlation workflows",
      "Integrated MITRE ATT&CK context into security investigation workflows",
      "Developed threat hunting and incident investigation capabilities",
      "Integrated AI-assisted anomaly analysis into security operations",
      "Implemented controlled SOAR and human-approved response simulations",
      "Connected the platform to an isolated VMware-based cybersecurity lab",
      "Developed evaluation workflows for detection and security validation",
    ],

    security: [
      {
        title: "Isolated cyber range",
        detail: "Uses a controlled VMware environment to conduct practical security testing without intentionally exposing production systems.",
        category: "Lab Security",
      },
      {
        title: "Telemetry-based investigations",
        detail: "Uses collected security evidence to support investigation rather than relying only on isolated alert descriptions.",
        category: "Forensics",
      },
      {
        title: "MITRE ATT&CK alignment",
        detail: "Uses a recognized adversary behavior framework to organize detection and investigation context.",
        category: "Threat Mapping",
      },
      {
        title: "Human-approved response",
        detail: "Keeps response workflows controlled through approval-oriented processes instead of unrestricted automated execution.",
        category: "SOAR Safety",
      },
      {
        title: "Evidence traceability",
        detail: "Supports investigation workflows with structured security event information and operational context.",
        category: "Auditability",
      },
    ],

    engineering: [
      {
        title: "Full-stack platform architecture",
        detail: "Separates the Angular presentation layer from FastAPI backend services and persistent PostgreSQL data.",
        category: "Architecture",
      },
      {
        title: "Multi-platform telemetry",
        detail: "Integrates Windows and Linux security monitoring into a centralized event-processing workflow.",
        category: "Integration",
      },
      {
        title: "Modular security workflows",
        detail: "Organizes telemetry, detection, investigation, AI-assisted analysis and response into distinct platform capabilities.",
        category: "Maintainability",
      },
      {
        title: "Purple Team validation",
        detail: "Connects controlled offensive activity with defensive monitoring to examine detection visibility and response workflows.",
        category: "Validation",
      },
      {
        title: "Controlled response design",
        detail: "Emphasizes approval, traceability and controlled simulations when handling response operations.",
        category: "Security Engineering",
      },
    ],

    outcomes: [
      {
        value: "20",
        label: "Implementation milestones across the platform development",
      },
      {
        value: "2 OS",
        label: "Windows and Linux security telemetry integration",
      },
      {
        value: "Purple",
        label: "Integrated offensive validation and defensive security workflows",
      },
      {
        value: "HITL",
        label: "Human-approved response and SOAR simulation approach",
      },
    ],

    designSystem: {
      colors: [
        { name: "Cyber Cyan", hex: "#22D3EE" },
        { name: "Purple Team Violet", hex: "#8B5CF6" },
        { name: "Threat Red", hex: "#F43F5E" },
        { name: "Secure Green", hex: "#22E39A" },
        { name: "Deep Navy", hex: "#08111F" },
      ],
      typography: [
        "Interface sans — analyst dashboards and investigation workflows",
        "Monospace — telemetry, security events and technical evidence",
      ],
    },

    gallery: [
      {
        src: project09Image2,
        caption: "PurpleForge AI security monitoring dashboard and operational overview",
      },
      {
        src: project09Image3,
        caption: "Threat detection, investigation and security analytics interface",
      },
      {
        src: project09Image4,
        caption: "Purple Team response workflows and security operations interface",
      },
    ],
  },
  {
  // ── card ──
  slug: "cricintel-ai-intelligent-cricket-team-management-match-analytics-platform",
  name: "🏏 CricIntel AI — Intelligent Cricket Team Management & Match Analytics Platform",

  tagline:
    "An AI-powered cricket management and analytics platform that combines team operations, match intelligence, player performance analysis and tactical decision support.",

  description:
    "A full-stack cricket team management and analytics platform developed using Laravel 12, React, TypeScript, PostgreSQL, Redis and Python-based AI services. CricIntel AI brings together organization management, player administration, ball-by-ball scoring, squad selection, training, scouting, opponent intelligence and tactical planning. It integrates machine learning-based predictive analytics, a grounded AI Strategy Assistant, natural-language analytics, real-time notifications and professional reporting to support data-driven cricket operations.",

  tags: [
    { name: "Laravel 12", color: "red-text-gradient" },
    { name: "React / TypeScript", color: "blue-text-gradient" },
    { name: "PostgreSQL", color: "green-text-gradient" },
    { name: "Python / FastAPI", color: "orange-text-gradient" },
    { name: "Machine Learning", color: "pink-text-gradient" },
    { name: "Artificial Intelligence", color: "blue-text-gradient" },
    { name: "Redis / Reverb", color: "green-text-gradient" },
  ],

  image: project11Main,
  source_code_link: "https://github.com/GihanShavinda/CricIntel",
  live_link: "",

  // ── case study ──
  overview:
    "CricIntel AI is an intelligent cricket team management, match analytics and tactical decision-support platform designed to bring cricket operations and data-driven insights into one integrated environment. It provides comprehensive workflows for administrators, coaches, analysts, selectors, team managers and players. The platform combines structured cricket management features with statistical analysis, machine learning predictions and AI-assisted tactical recommendations to support informed decisions across team preparation and match operations.",

  industry:
    "Artificial Intelligence · Full-Stack Development · Sports Technology · Cricket Analytics",

  deliverables: [
    "Full-stack cricket team management platform",
    "Role-based authentication and access management",
    "Organization, club, team and season management",
    "Player profiles, memberships and availability management",
    "Venue, tournament and fixture management",
    "Ball-by-ball match scoring and innings management",
    "Player and team performance statistics",
    "Interactive match and performance analytics dashboards",
    "Real-time match updates and communication",
    "Squad selection and Playing XI management",
    "Batting order and bowling role planning",
    "Player training and development management",
    "Scouting and recruitment workflows",
    "Opponent intelligence and tactical analysis",
    "Collaborative tactical planning",
    "Machine learning-based predictive analytics",
    "Grounded AI Strategy Assistant",
    "Natural-language cricket analytics",
    "Real-time notification management",
    "Professional PDF, Excel and CSV report generation",
  ],

  technologies: [
    "PHP 8.3",
    "Laravel 12",
    "React",
    "TypeScript",
    "Vite",
    "PostgreSQL 18",
    "Redis",
    "Python",
    "FastAPI",
    "Scikit-learn",
    "Laravel Sanctum",
    "Laravel Reverb",
    "REST APIs",
    "Machine Learning",
    "AI Integration",
    "PDF / Excel / CSV Export",
  ],

  role:
    "Full-Stack Development · Backend Engineering · AI/ML Integration · Database Design · System Architecture",

  projectType:
    "Intelligent Cricket Team Management & Analytics Platform",

  status: "Completed · 18 Implementation Phases",

  highlights: [
    "Integrates cricket team operations and match analytics in one platform",
    "Implements structured ball-by-ball scoring and statistical analysis",
    "Provides role-based workflows for six different user roles",
    "Combines player performance analysis with opponent intelligence",
    "Integrates machine learning-based predictive analytics",
    "Provides grounded AI-assisted tactical recommendations",
    "Supports natural-language analytics through controlled query services",
    "Implements real-time communication and notification workflows",
    "Generates professional cricket reports in PDF, Excel and CSV formats",
  ],

  context:
    "Cricket teams generate large amounts of information through player performances, match statistics, training activities, squad decisions and opponent analysis. However, these activities are often managed using separate tools and disconnected records, making it difficult to maintain a complete operational picture. CricIntel AI was developed to bring these workflows together while making cricket-related information more accessible through analytics and intelligent decision-support capabilities.",

  problem:
    "Managing a cricket team involves coordinating players, squads, fixtures, training sessions, match scoring, performance statistics and tactical preparation. Traditional approaches often rely on disconnected spreadsheets and manual processes, limiting the ability to analyze performance consistently and make data-driven decisions. Coaches, analysts and selectors also need efficient ways to interpret historical match information, evaluate player performance and understand opponent strengths and weaknesses.",

  solution:
    "CricIntel AI provides an integrated cricket management platform with dedicated workflows for team administration, player management, match operations, squad selection, training and scouting. Its analytics services process match and player performance data to generate meaningful insights. Machine learning capabilities support predictive analysis, while the grounded AI Strategy Assistant and controlled natural-language analytics provide additional decision-support capabilities. Real-time notifications, collaborative workflows and professional report exports complete the platform.",

  architecture: [
    {
      title: "Frontend Application",
      detail:
        "React and TypeScript provide the interactive user interface for team administration, player management, match scoring, analytics dashboards, tactical planning and reporting.",
    },
    {
      title: "Backend Application",
      detail:
        "Laravel 12 provides REST APIs, business logic, authentication, authorization and application services for the platform's cricket management workflows.",
    },
    {
      title: "Database & Cache Layer",
      detail:
        "PostgreSQL stores structured organization, team, player, match and analytics information, while Redis supports caching and background application processing.",
    },
    {
      title: "Match Scoring & Analytics",
      detail:
        "A structured Match–Innings–Over–Delivery scoring model supports ball-by-ball match recording, statistical calculations and player performance analysis.",
    },
    {
      title: "AI & Machine Learning Services",
      detail:
        "Python, FastAPI and Scikit-learn provide machine learning-based predictive analytics and integration with the main Laravel application.",
    },
    {
      title: "AI Strategy & Natural-Language Analytics",
      detail:
        "Grounded AI services support tactical recommendations and natural-language analytics through controlled application services and validated data access.",
    },
    {
      title: "Real-Time Communication",
      detail:
        "Laravel Reverb supports real-time match updates, private communication channels and notification delivery across relevant application workflows.",
    },
    {
      title: "Background Processing & Reporting",
      detail:
        "Laravel queue workers handle background jobs, notifications and report generation, supporting PDF, Excel and CSV exports.",
    },
  ],

  features: [
    {
      title: "Team & organization management",
      detail:
        "Manages organizations, clubs, teams, seasons and user access through structured administrative workflows.",
      meta: "TEAM MANAGEMENT",
    },
    {
      title: "Player management",
      detail:
        "Maintains player profiles, team memberships, playing positions, availability and supporting player information.",
      meta: "PLAYER MANAGEMENT",
    },
    {
      title: "Ball-by-ball match scoring",
      detail:
        "Records match events through a structured Match–Innings–Over–Delivery model and supports detailed match statistics.",
      meta: "MATCH OPERATIONS",
    },
    {
      title: "Performance analytics",
      detail:
        "Provides player and team performance statistics through interactive analytics dashboards and structured statistical analysis.",
      meta: "ANALYTICS",
    },
    {
      title: "Squad selection",
      detail:
        "Supports squad management, Playing XI selection, batting order configuration and bowling role planning.",
      meta: "TEAM SELECTION",
    },
    {
      title: "Training & player development",
      detail:
        "Organizes training activities and supports player development workflows within the team management environment.",
      meta: "PLAYER DEVELOPMENT",
    },
    {
      title: "Scouting & recruitment",
      detail:
        "Provides scouting and recruitment workflows to organize player evaluation and talent identification activities.",
      meta: "SCOUTING",
    },
    {
      title: "Opponent intelligence",
      detail:
        "Analyzes opponent performance patterns, phase-based scoring trends and tactical matchups to support preparation.",
      meta: "OPPONENT ANALYSIS",
    },
    {
      title: "Predictive analytics",
      detail:
        "Integrates Python-based machine learning services to support predictive analysis using cricket performance data.",
      meta: "MACHINE LEARNING",
    },
    {
      title: "AI Strategy Assistant",
      detail:
        "Provides grounded AI-assisted tactical insights and recommendations using relevant platform information and evidence.",
      meta: "AI ASSISTANT",
    },
    {
      title: "Natural-language analytics",
      detail:
        "Allows users to request supported cricket analytics using natural-language questions processed through controlled query services.",
      meta: "INTELLIGENT ANALYTICS",
    },
    {
      title: "Real-time notifications",
      detail:
        "Delivers application notifications for relevant team, squad, training, fixture and tactical collaboration events.",
      meta: "REAL-TIME",
    },
    {
      title: "Professional reporting",
      detail:
        "Generates structured cricket reports covering player performance, matches, teams, opponents, training, scouting, tournaments and tactical preparation.",
      meta: "REPORTING",
    },
  ],

  implementation: [
    "Designed and developed a full-stack application using Laravel 12, React and TypeScript",
    "Implemented authentication and role-based access control using Laravel Sanctum",
    "Developed organization, club, team and season management workflows",
    "Implemented player profiles, memberships, positions and availability management",
    "Developed venue, tournament and fixture management capabilities",
    "Implemented deterministic ball-by-ball match scoring and innings management",
    "Developed player and team performance statistics and analytics services",
    "Built interactive analytics dashboards using React and TypeScript",
    "Integrated Laravel Reverb for real-time match communication",
    "Developed squad selection, Playing XI and batting and bowling role management",
    "Implemented training, player development and scouting workflows",
    "Developed opponent intelligence and phase-based tactical analysis",
    "Implemented collaborative tactical planning and preparation workflows",
    "Integrated Python and FastAPI-based machine learning services",
    "Developed a grounded AI Strategy Assistant with evidence-oriented validation",
    "Implemented controlled natural-language analytics using supported query intents",
    "Developed database, email and real-time notification workflows",
    "Implemented background processing using Laravel queue workers and Redis",
    "Developed professional PDF, Excel and CSV report generation",
    "Organized the platform into 18 implementation phases covering core operations, analytics, AI and reporting",
  ],

  security: [
    {
      title: "Authentication",
      detail:
        "Uses Laravel Sanctum to provide authenticated application access and protect API resources.",
      category: "Authentication",
    },
    {
      title: "Role-based access control",
      detail:
        "Implements separate roles and permission-aware workflows for administrators, coaches, analysts, selectors, team managers and players.",
      category: "Access Control",
    },
    {
      title: "Controlled analytics access",
      detail:
        "Processes natural-language analytics through supported intent handling and controlled query services rather than unrestricted SQL execution.",
      category: "Data Access",
    },
    {
      title: "Grounded AI responses",
      detail:
        "Uses relevant platform evidence and validation mechanisms to support grounded AI-generated tactical insights.",
      category: "AI Reliability",
    },
    {
      title: "Private real-time channels",
      detail:
        "Uses private communication channels for relevant user-specific real-time notification workflows.",
      category: "Communication Security",
    },
  ],

  engineering: [
    {
      title: "Modular full-stack architecture",
      detail:
        "Separates the React and TypeScript frontend from Laravel backend services and supporting Python-based AI components.",
      category: "Architecture",
    },
    {
      title: "Structured cricket data model",
      detail:
        "Uses relational data structures to organize teams, players, seasons, fixtures, matches, innings, overs and deliveries.",
      category: "Database Engineering",
    },
    {
      title: "Deterministic scoring engine",
      detail:
        "Uses structured match events and deterministic scoring logic to maintain consistent ball-by-ball match records and statistics.",
      category: "Backend Engineering",
    },
    {
      title: "Machine learning integration",
      detail:
        "Connects Python and Scikit-learn-based predictive analytics with the main Laravel application through FastAPI services.",
      category: "AI Integration",
    },
    {
      title: "Grounded AI decision support",
      detail:
        "Combines platform evidence, controlled analytics services and validation mechanisms to support tactical AI assistance.",
      category: "AI Engineering",
    },
    {
      title: "Real-time application workflows",
      detail:
        "Uses Laravel Reverb and background processing to support real-time communication and notification delivery.",
      category: "Real-Time Engineering",
    },
    {
      title: "Asynchronous report generation",
      detail:
        "Uses queued background processing to handle report generation and export management.",
      category: "Performance & Scalability",
    },
  ],

  outcomes: [
    {
      value: "18",
      label: "Implementation phases completed",
    },
    {
      value: "6",
      label: "Dedicated application user roles",
    },
    {
      value: "AI/ML",
      label: "Predictive analytics and grounded AI decision support",
    },
    {
      value: "8",
      label: "Professional cricket report types",
    },
  ],

  gallery: [
    {
      src: project11Image2,
      caption: "CricIntel AI cricket management and analytics dashboard",
    },
    {
      src: project11Image3,
      caption: "Match analytics and cricket performance insights",
    },
    {
      src: project11Image4,
      caption: "CricIntel AI team operations and intelligent decision-support interface",
    },
  ],

  },
  {
  // ── card ──
  slug: "vulnforge-ai-evidence-driven-vulnerability-management-and-security-engineering-platform",
  name: "🛡️ VulnForge AI — AI-Powered Vulnerability Management & Security Engineering Platform",
  tagline:
    "An evidence-driven AI-powered security engineering platform that transforms vulnerability discovery, security assessment, threat intelligence and remediation into an integrated defensive security workflow.",

  description:
    "A modular vulnerability management and security engineering platform developed using Python, FastAPI, React, TypeScript, PostgreSQL and Neo4j. VulnForge AI integrates network asset discovery, service and operating system fingerprinting, authenticated security assessments, SBOM analysis, vulnerability intelligence, configuration assessment, web and TLS security assessment, secret exposure detection, lifecycle analysis, exploitability evidence classification and attack graph visualization. Its explainable, evidence-grounded AI analyst supports security investigations, while environmental risk prioritization and remediation verification help security teams make informed defensive decisions. Developed and tested using a native VMware-based security lab without requiring Docker or container runtimes.",

  tags: [
    { name: "Python / FastAPI", color: "blue-text-gradient" },
    { name: "React / TypeScript", color: "green-text-gradient" },
    { name: "Cybersecurity", color: "red-text-gradient" },
    { name: "AI Security Analysis", color: "orange-text-gradient" },
    { name: "PostgreSQL", color: "blue-text-gradient" },
    { name: "Neo4j", color: "pink-text-gradient" },
    { name: "Threat Intelligence", color: "green-text-gradient" },
    { name: "VMware Security Lab", color: "orange-text-gradient" },
  ],

  image: project12Main,
  source_code_link: "https://github.com/GihanShavinda/VulnForge-AI",
  live_link: "",

  // ── case study ──
  overview:
    "VulnForge AI 2.0 is an evidence-driven vulnerability management and defensive security engineering platform designed to provide a structured understanding of an organization's attack surface and security exposure. It brings together network discovery, vulnerability assessment, threat intelligence, configuration analysis, security evidence correlation, attack graph generation, risk prioritization and remediation workflows. The platform combines conventional security assessment tools with grounded AI assistance to help analysts understand findings, investigate potential attack paths and prioritize remediation based on available evidence.",

  industry:
    "Cybersecurity · Security Engineering · Vulnerability Management · AI Security · Threat Intelligence",

  deliverables: [
    "Modular vulnerability management platform",
    "Network asset discovery and asset reconciliation",
    "Network service and exposure assessment",
    "Operating system and technology fingerprinting",
    "Authenticated security assessment workflows",
    "Evidence comparison and assessment history",
    "Software Bill of Materials (SBOM) analysis",
    "Vulnerability intelligence integration",
    "NVD and OSV vulnerability intelligence",
    "CISA Known Exploited Vulnerabilities (KEV) integration",
    "FIRST EPSS threat intelligence integration",
    "CWE, CAPEC and MITRE ATT&CK context mapping",
    "CVSS v3.1 and CVSS v4 severity analysis",
    "Environmental risk prioritization",
    "Security configuration assessment",
    "Web security assessment evidence ingestion",
    "TLS security assessment",
    "Secret exposure detection",
    "Operating system and software lifecycle analysis",
    "Exploitability evidence classification",
    "Neo4j-powered attack graph generation",
    "Security control awareness and assessment context",
    "Grounded AI security analyst",
    "Remediation planning and verification workflows",
    "Security reassessment and evaluation capabilities",
    "Security dashboards and reporting capabilities",
    "Native VMware-based security testing environment",
  ],

  technologies: [
    "Python",
    "FastAPI",
    "React",
    "TypeScript",
    "Vite",
    "PostgreSQL 18",
    "Neo4j Community 5",
    "Pydantic",
    "SQLAlchemy",
    "Alembic",
    "Nmap",
    "XML Security Scan Parsing",
    "SBOM",
    "NVD API",
    "OSV API",
    "CISA KEV",
    "FIRST EPSS",
    "CVSS v3.1",
    "CVSS v4",
    "CWE",
    "CAPEC",
    "MITRE ATT&CK",
    "VMware Workstation",
    "REST APIs",
  ],

  role:
    "Security Engineering · Full-Stack Development · Backend Engineering · Vulnerability Research · AI Integration · System Architecture",

  projectType:
    "AI-Powered Vulnerability Management & Defensive Security Engineering Platform",

  status:
    "V1–V20 Backend Capabilities Implemented · Frontend Integration and End-to-End Validation in Progress",

  highlights: [
    "Combines multiple security assessment capabilities within one modular platform",
    "Correlates asset discovery, service exposure and vulnerability intelligence",
    "Supports authenticated assessment and structured security evidence comparison",
    "Integrates NVD, OSV, CISA KEV and FIRST EPSS vulnerability intelligence",
    "Uses CVSS severity and environmental context for risk prioritization",
    "Builds attack relationship graphs using Neo4j",
    "Provides grounded AI-assisted security analysis using structured evidence",
    "Supports remediation planning, reassessment and verification workflows",
    "Uses a native VMware-based security lab without Docker dependencies",
    "Applies explicit network scope validation and evidence-first assessment principles",
  ],

  context:
    "Modern IT environments contain interconnected assets, services, software components and security configurations. Security teams often rely on multiple disconnected tools to discover assets, identify vulnerabilities, assess exposure, correlate threat intelligence and track remediation. This fragmentation makes it difficult to maintain a consistent understanding of security posture and identify relationships between individual weaknesses. VulnForge AI was developed to bring these activities into a unified evidence-driven security engineering platform.",

  problem:
    "Traditional vulnerability management workflows frequently separate asset discovery, vulnerability scanning, threat intelligence, configuration assessment and remediation tracking. Individual findings may not provide enough context to understand their environmental significance, relationships with other weaknesses or potential attack paths. Security analysts also need reliable evidence to distinguish confirmed findings from assumptions, prioritize remediation and verify whether corrective actions have actually reduced exposure. A unified platform is required to correlate these security activities while maintaining scope control, evidence traceability and responsible assessment practices.",

  solution:
    "VulnForge AI provides a modular security engineering platform that combines network discovery, authenticated assessment, SBOM analysis, vulnerability intelligence, configuration assessment, web and TLS security analysis, secret detection and lifecycle evaluation. It correlates structured findings with security frameworks and vulnerability intelligence sources, applies CVSS-based severity and environmental risk prioritization, and represents asset relationships through Neo4j attack graphs. A grounded AI analyst uses available security evidence to support investigations and explain findings. Remediation and reassessment workflows provide a structured approach to tracking and verifying defensive improvements.",

  architecture: [
    {
      title: "Frontend Application",
      detail:
        "React, TypeScript and Vite provide the user interface for asset management, security assessments, vulnerability intelligence, risk analysis, attack graph exploration and remediation workflows.",
    },
    {
      title: "Backend API Layer",
      detail:
        "Python and FastAPI provide modular REST APIs, application services, assessment orchestration, data validation and integration between security engineering components.",
    },
    {
      title: "Relational Data Layer",
      detail:
        "PostgreSQL stores structured application data, assets, assessment records, vulnerability findings, evidence, remediation information and related security management records.",
    },
    {
      title: "Security Assessment Engine",
      detail:
        "Integrates network discovery, service fingerprinting, authenticated assessment, SBOM analysis, configuration checks, web assessment evidence, TLS evaluation and secret detection workflows.",
    },
    {
      title: "Threat Intelligence Layer",
      detail:
        "Integrates NVD, OSV, CISA KEV and FIRST EPSS information to enrich vulnerability findings with external intelligence and exploitation context.",
    },
    {
      title: "Security Knowledge Layer",
      detail:
        "Maps security weaknesses and adversary context using CWE, CAPEC and MITRE ATT&CK to provide additional context for vulnerability investigations.",
    },
    {
      title: "Attack Graph Engine",
      detail:
        "Neo4j represents relationships between assets, exposures, vulnerabilities and security findings to support attack-path and relationship analysis.",
    },
    {
      title: "AI Analyst Layer",
      detail:
        "Grounded AI analysis uses structured security evidence to generate contextual explanations and analyst-oriented insights without treating unsupported assumptions as confirmed findings.",
    },
    {
      title: "Remediation & Evaluation Layer",
      detail:
        "Supports remediation planning, reassessment, verification, evaluation metrics and security reporting workflows.",
    },
    {
      title: "VMware Security Lab",
      detail:
        "A native VMware Workstation environment provides isolated security testing infrastructure using Kali Linux, Metasploitable 2, Ubuntu and Windows virtual machines.",
    },
  ],

  features: [
    {
      title: "Network Asset Discovery",
      detail:
        "Discovers network assets within explicitly authorized network scopes and supports asset reconciliation and identification of changes across discovery runs.",
      meta: "ASSET DISCOVERY",
    },
    {
      title: "Service & Exposure Assessment",
      detail:
        "Analyzes discovered network services, open ports, service versions and exposure changes to build a structured understanding of the attack surface.",
      meta: "ATTACK SURFACE",
    },
    {
      title: "Authenticated Security Assessment",
      detail:
        "Supports authenticated assessment workflows and structured evidence comparison for authorized target systems.",
      meta: "AUTHENTICATED SCANNING",
    },
    {
      title: "SBOM & Vulnerability Intelligence",
      detail:
        "Analyzes software component information and enriches vulnerability findings using NVD, OSV, CISA KEV and FIRST EPSS.",
      meta: "VULNERABILITY INTELLIGENCE",
    },
    {
      title: "Security Configuration Assessment",
      detail:
        "Evaluates security configuration evidence and provides additional context for identifying configuration weaknesses.",
      meta: "CONFIGURATION SECURITY",
    },
    {
      title: "Web & TLS Security Assessment",
      detail:
        "Processes web security assessment evidence and evaluates TLS-related security information to identify relevant weaknesses.",
      meta: "WEB SECURITY",
    },
    {
      title: "Secret Exposure Detection",
      detail:
        "Identifies potential exposed secrets through structured detection patterns and security evidence analysis.",
      meta: "SECRET DETECTION",
    },
    {
      title: "Lifecycle & Exploitability Analysis",
      detail:
        "Considers operating system and software lifecycle information alongside exploitability evidence classification.",
      meta: "EXPOSURE ANALYSIS",
    },
    {
      title: "Attack Graph Visualization",
      detail:
        "Uses Neo4j to represent relationships between assets, vulnerabilities and security findings for attack-path analysis.",
      meta: "ATTACK GRAPH",
    },
    {
      title: "Environmental Risk Prioritization",
      detail:
        "Combines vulnerability severity with environmental context to support more meaningful remediation prioritization.",
      meta: "RISK MANAGEMENT",
    },
    {
      title: "Grounded AI Security Analyst",
      detail:
        "Uses structured assessment evidence to support security investigations, explanations and analyst decision-making.",
      meta: "AI SECURITY",
    },
    {
      title: "Remediation & Verification",
      detail:
        "Supports remediation planning, security reassessment and verification workflows to help track defensive improvements.",
      meta: "REMEDIATION",
    },
  ],

  implementation: [
    "Designed a modular security engineering architecture using Python and FastAPI",
    "Implemented relational data management using PostgreSQL and database migrations",
    "Developed network asset discovery and reconciliation capabilities",
    "Implemented network service discovery and exposure change analysis",
    "Integrated operating system and technology fingerprinting",
    "Developed authenticated assessment and evidence comparison workflows",
    "Implemented SBOM-based software vulnerability analysis",
    "Integrated NVD and OSV vulnerability intelligence sources",
    "Integrated CISA KEV and FIRST EPSS threat intelligence context",
    "Mapped vulnerability information to CWE, CAPEC and MITRE ATT&CK",
    "Implemented CVSS v3.1 and CVSS v4 severity analysis",
    "Developed environmental risk prioritization capabilities",
    "Implemented security configuration assessment workflows",
    "Integrated web security assessment evidence processing",
    "Developed TLS security assessment and secret exposure detection",
    "Implemented software lifecycle and exploitability evidence classification",
    "Integrated Neo4j for attack relationship graph generation",
    "Developed security control awareness and assessment context",
    "Implemented grounded AI analyst and evidence-oriented analysis workflows",
    "Developed remediation, reassessment and verification capabilities",
    "Implemented evaluation, dashboard and reporting components",
    "Established a native VMware-based security testing environment",
  ],

  security: [
    {
      title: "Explicit assessment scope",
      detail:
        "Restricts active discovery and assessment workflows to explicitly authorized network scopes, supporting controlled security testing.",
      category: "Scope Control",
    },
    {
      title: "Evidence-first assessment",
      detail:
        "Uses structured assessment evidence to support findings and avoids treating missing scan information as proof that a service or vulnerability is absent.",
      category: "Evidence Integrity",
    },
    {
      title: "Authenticated assessment",
      detail:
        "Supports authorized credential-based assessment workflows with encrypted credential profile handling.",
      category: "Authentication",
    },
    {
      title: "Responsible exploitability classification",
      detail:
        "Classifies exploitability evidence without automatically exploiting discovered vulnerabilities.",
      category: "Defensive Security",
    },
    {
      title: "Threat intelligence enrichment",
      detail:
        "Uses established vulnerability intelligence sources and security frameworks to provide additional context for security findings.",
      category: "Threat Intelligence",
    },
    {
      title: "Grounded AI analysis",
      detail:
        "Uses available structured security evidence to support AI-generated explanations and analyst insights.",
      category: "AI Security",
    },
    {
      title: "Remediation verification",
      detail:
        "Supports reassessment and verification workflows to evaluate whether reported security weaknesses have been addressed.",
      category: "Security Validation",
    },
    {
      title: "Isolated testing environment",
      detail:
        "Uses a dedicated VMware Host-Only lab network for controlled testing instead of requiring exposure to unrelated networks.",
      category: "Lab Isolation",
    },
  ],

  engineering: [
    {
      title: "Modular security architecture",
      detail:
        "Separates asset discovery, vulnerability analysis, threat intelligence, risk assessment, AI analysis and remediation into dedicated functional components.",
      category: "Architecture",
    },
    {
      title: "Evidence correlation",
      detail:
        "Connects structured findings from different assessment stages to support more complete security analysis.",
      category: "Data Engineering",
    },
    {
      title: "Graph-based security analysis",
      detail:
        "Uses Neo4j to represent relationships between assets, vulnerabilities and exposure information.",
      category: "Graph Engineering",
    },
    {
      title: "Grounded AI integration",
      detail:
        "Connects AI-assisted analysis with structured security evidence to support traceable analyst-oriented insights.",
      category: "AI Engineering",
    },
    {
      title: "Security framework integration",
      detail:
        "Uses CVSS, CWE, CAPEC and MITRE ATT&CK context to enrich security findings and support consistent analysis.",
      category: "Security Engineering",
    },
    {
      title: "Native VMware infrastructure",
      detail:
        "Uses Windows and Linux virtual machines with VMware Workstation to build and validate a dedicated security testing environment without Docker.",
      category: "Infrastructure Engineering",
    },
    {
      title: "Risk-based remediation",
      detail:
        "Separates technical vulnerability severity from environmental prioritization to support more context-aware remediation decisions.",
      category: "Risk Engineering",
    },
  ],

  outcomes: [
    {
      value: "20",
      label: "Backend implementation milestones",
    },
    {
      value: "10+",
      label: "Integrated security assessment and analysis areas",
    },
    {
      value: "4",
      label: "Core VMware security lab virtual machines",
    },
    {
      value: "Graph AI",
      label: "Neo4j attack relationships and grounded AI analysis",
    },
  ],

  designSystem: {
    colors: [
      { name: "Forge Navy", hex: "#0B1120" },
      { name: "Cyber Blue", hex: "#2563EB" },
      { name: "Security Green", hex: "#22C55E" },
      { name: "Alert Red", hex: "#EF4444" },
      { name: "Intelligence Violet", hex: "#8B5CF6" },
      { name: "Slate Gray", hex: "#64748B" },
    ],
    typography: [
      "Modern sans-serif — security dashboards and analyst interfaces",
      "Monospace — IP addresses, scan evidence, technical findings and security data",
    ],
  },

  gallery: [
    {
      src: project12Image2,
      caption: "VulnForge AI vulnerability management and security assessment interface",
    },
    {
      src: project12Image3,
      caption: "Security intelligence, risk analysis and attack relationship visualization",
    },
    {
      src: project12Image4,
      caption: "VulnForge AI security analyst and remediation management interface",
    },
  ],
  },
  {
  // ── card ──
  slug: "lifepilot-ai-personal-life-operations-automation-platform",
  name: "🤖 LifePilot AI — Personal Life Operations & AI Automation Platform",
  tagline:
    "An AI-powered personal life management platform that brings everyday responsibilities, information and workflows into one intelligent workspace.",
  description:
    "A full-stack personal life operations platform developed using Laravel 12, React, TypeScript, PostgreSQL and Redis. LifePilot AI integrates household collaboration, document management, task and obligation tracking, financial records, subscriptions, assets, warranties, calendar management, notifications and intelligent search. Its grounded AI assistant provides evidence-based insights and recommendations, while approval-controlled workflows ensure that important actions remain under user control.",
  tags: [
    { name: "Laravel 12", color: "red-text-gradient" },
    { name: "React / TypeScript", color: "blue-text-gradient" },
    { name: "PostgreSQL", color: "green-text-gradient" },
    { name: "Redis", color: "pink-text-gradient" },
    { name: "FastAPI / AI", color: "orange-text-gradient" },
    { name: "AI Automation", color: "blue-text-gradient" },
  ],
  image: project10Main,
  source_code_link: "https://github.com/GihanShavinda/LifePilot_Platform",
  live_link: "",

  // ── case study ──
  overview:
    "LifePilot AI is a personal life operations and automation platform designed to centralize household information, responsibilities, documents and everyday workflows. It combines structured life-management features with a grounded AI assistant that uses authorized household evidence to generate relevant answers, insights and recommendations. The platform includes approval-controlled actions, authorization checks and audit trails to maintain user oversight and accountability.",
  industry: "Artificial Intelligence · Full-Stack Development · Productivity · Life Management",
  deliverables: [
    "Full-stack personal life operations platform",
    "Household collaboration and shared workspace",
    "Document vault and document version management",
    "Document extraction and information intelligence",
    "Tasks, obligations and reminder management",
    "Personal finance and expense tracking",
    "Subscription management and renewal tracking",
    "Asset and warranty management",
    "Calendar and notification management",
    "Life graph and intelligent search",
    "Grounded AI assistant with evidence-based responses",
    "Explainable analytics and recommendations",
    "Approval-controlled AI action workflows",
    "Authorization checks and audit trails",
    "Analytics and reporting capabilities",
  ],

  technologies: [
    "PHP 8.3",
    "Laravel 12",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Python",
    "FastAPI",
    "Scikit-learn",
    "Laravel Sanctum",
    "Laravel Reverb",
    "REST APIs",
    "Vite",
  ],

  role: "Full-Stack Development · AI Integration · Backend Engineering · System Architecture",
  projectType: "Personal Life Operations & AI Automation Platform",
  status: "Implemented · Local development environment",

  highlights: [
    "Centralizes personal and household management workflows in one platform",
    "Integrates document intelligence with everyday life administration",
    "Provides grounded AI assistance using authorized household information",
    "Supports evidence-based recommendations and explainable insights",
    "Uses approval-controlled workflows for important actions",
    "Implements authorization checks and auditability",
  ],

  context:
    "Personal and household responsibilities are often distributed across separate applications, documents, calendars and financial records. This fragmentation makes it difficult to maintain a complete understanding of obligations, important information, upcoming events and recurring responsibilities. LifePilot AI was developed to bring these activities together in a centralized and intelligent environment.",

  problem:
    "Managing everyday life requires people to coordinate documents, finances, subscriptions, assets, tasks, deadlines and household responsibilities across multiple systems. Traditional productivity tools often manage these activities separately and provide limited context-aware assistance. AI-powered automation also requires safeguards to ensure that recommendations and proposed actions remain grounded in authorized information and under user control.",

  solution:
    "LifePilot AI provides an integrated personal life operations platform combining document management, household collaboration, task tracking, financial management, subscriptions, assets, calendar services and intelligent search. Its AI assistant generates grounded responses and evidence-based recommendations using authorized household data. Approval-controlled workflows, authorization checks and audit trails help maintain accountability when handling important actions.",

  architecture: [
    {
      title: "Frontend Application",
      detail:
        "A React and TypeScript application provides the user interface for household management, documents, tasks, finances and AI-assisted workflows.",
    },
    {
      title: "Backend Application",
      detail:
        "Laravel 12 provides application services, REST APIs, business logic, authentication and authorization.",
    },
    {
      title: "Data & Cache Layer",
      detail:
        "PostgreSQL stores structured application information, while Redis supports caching and background processing.",
    },
    {
      title: "Document Intelligence",
      detail:
        "Document management and extraction workflows organize important household information and make it available for relevant platform services.",
    },
    {
      title: "AI Service",
      detail:
        "FastAPI and Python-based AI services support intelligent analysis, grounded assistance and evidence-based recommendations.",
    },
    {
      title: "Real-Time Communication",
      detail:
        "Laravel Reverb supports real-time application communication and notification workflows.",
    },
    {
      title: "Approval & Audit Layer",
      detail:
        "Approval-controlled workflows, authorization checks and audit trails help ensure that important actions remain traceable and user-approved.",
    },
  ],

  features: [
    {
      title: "Household collaboration",
      detail:
        "Provides a shared environment for organizing household information and coordinating responsibilities.",
      meta: "COLLABORATION",
    },
    {
      title: "Document intelligence",
      detail:
        "Centralizes important documents with document management, versioning and information extraction capabilities.",
      meta: "DOCUMENTS",
    },
    {
      title: "Task & obligation management",
      detail:
        "Helps organize responsibilities, deadlines, recurring obligations and reminders.",
      meta: "PRODUCTIVITY",
    },
    {
      title: "Financial management",
      detail:
        "Supports personal finance records and expense management within the platform.",
      meta: "FINANCE",
    },
    {
      title: "Subscription tracking",
      detail:
        "Organizes subscription information and helps track recurring payments and renewals.",
      meta: "SUBSCRIPTIONS",
    },
    {
      title: "Asset & warranty management",
      detail:
        "Maintains information about personal assets, ownership records and warranty details.",
      meta: "ASSETS",
    },
    {
      title: "Grounded AI assistant",
      detail:
        "Provides AI assistance using authorized household information with evidence-based responses.",
      meta: "AI ASSISTANT",
    },
    {
      title: "Approval-controlled workflows",
      detail:
        "Keeps important AI-assisted actions subject to user approval, authorization checks and audit trails.",
      meta: "AUTOMATION",
    },
  ],

  implementation: [
    "Developed the frontend application using React and TypeScript",
    "Implemented backend application services using Laravel 12",
    "Integrated PostgreSQL for persistent application data",
    "Integrated Redis for caching and supporting application workflows",
    "Implemented authentication and authorization using Laravel Sanctum",
    "Integrated Laravel Reverb for real-time communication",
    "Developed document management and versioning capabilities",
    "Implemented document extraction and intelligence workflows",
    "Developed household, task and obligation management features",
    "Implemented finance, subscription and asset management capabilities",
    "Integrated calendar, notification and intelligent search functionality",
    "Developed Python and FastAPI-based AI service integration",
    "Implemented grounded AI assistance and evidence-based recommendations",
    "Designed approval-controlled workflows with authorization checks and audit trails",
    "Developed analytics and reporting capabilities",
  ],

  security: [
    {
      title: "Authentication & authorization",
      detail:
        "Uses authentication and authorization controls to protect application resources and restrict access to permitted information.",
      category: "Access Control",
    },
    {
      title: "Household data isolation",
      detail:
        "AI assistance and application workflows are designed around authorized household information.",
      category: "Data Protection",
    },
    {
      title: "Grounded AI responses",
      detail:
        "Uses available evidence and citation-oriented validation to support reliable AI-generated responses.",
      category: "AI Security",
    },
    {
      title: "Human-approved actions",
      detail:
        "Important proposed actions require user approval rather than being executed automatically by the AI assistant.",
      category: "Human Oversight",
    },
    {
      title: "Auditability",
      detail:
        "Uses audit trails to support traceability and accountability across important workflows.",
      category: "Auditability",
    },
  ],

  engineering: [
    {
      title: "Full-stack architecture",
      detail:
        "Separates the React and TypeScript frontend from Laravel backend services and supporting AI components.",
      category: "Architecture",
    },
    {
      title: "Modular application services",
      detail:
        "Organizes document, household, finance, productivity and AI capabilities into distinct functional areas.",
      category: "Maintainability",
    },
    {
      title: "AI service integration",
      detail:
        "Connects Python and FastAPI-based AI capabilities with the main application backend.",
      category: "AI Integration",
    },
    {
      title: "Evidence-based AI",
      detail:
        "Uses authorized application information to support grounded responses and relevant recommendations.",
      category: "AI Engineering",
    },
    {
      title: "Approval-oriented automation",
      detail:
        "Combines automation workflows with user approval, authorization checks and traceable actions.",
      category: "Workflow Safety",
    },
  ],

  outcomes: [
    {
      value: "12+",
      label: "Integrated personal and household management capabilities",
    },
    {
      value: "AI",
      label: "Grounded AI assistance and evidence-based recommendations",
    },
    {
      value: "HITL",
      label: "Human-approved workflows for important actions",
    },
    {
      value: "Full-Stack",
      label: "Integrated Laravel, React and Python-based architecture",
    },
  ],

  designSystem: {
    colors: [
      { name: "LifePilot Blue", hex: "#3B82F6" },
      { name: "Intelligence Violet", hex: "#8B5CF6" },
      { name: "Success Green", hex: "#22C55E" },
      { name: "Warm Amber", hex: "#F59E0B" },
      { name: "Deep Navy", hex: "#0F172A" },
    ],
    typography: [
      "Modern sans-serif — personal productivity and management interfaces",
      "Monospace — technical data and system information",
    ],
  },

  gallery: [
    {
      src: project10Image2,
      caption: "LifePilot AI personal life operations dashboard",
    },
    {
      src: project10Image3,
      caption: "Document management and household information interface",
    },
    {
      src: project10Image4,
      caption: "AI assistant and intelligent life-management workflows",
    },
  ],
  },
  {
    // ── card ──
    slug: "cloudhunt-aws-cloud-threat-detection-response",
    name: "☁️ CloudHunt — Agentless AWS Cloud Threat Detection & Response",
    tagline: "Identity-graph-driven cloud detection, attack-path reasoning and safe response",
    description:
      "An agentless AWS cloud security engineering platform that ingests CloudTrail-style telemetry, detects suspicious identity and control-plane behavior, correlates multi-stage activity into cloud cases, models IAM relationships in Neo4j, discovers privilege-escalation paths, reconstructs AssumeRole attack chains, and ranks incidents by blast radius. CloudHunt adds MITRE ATT&CK mapping, human-approved reversible response, reporting, and an evaluation harness while remaining fully demonstrable offline through LocalStack and deterministic replay scenarios.",
    tags: [
      { name: "FastAPI", color: "blue-text-gradient" },
      { name: "Angular", color: "pink-text-gradient" },
      { name: "Neo4j", color: "green-text-gradient" },
      { name: "AWS Security", color: "orange-text-gradient" },
      { name: "Cloud Detection", color: "blue-text-gradient" },
    ],
    image: project08Main,
    source_code_link: "https://github.com/GihanShavinda/CloudHunt", // Add the exact CloudHunt GitHub repository URL when ready
    live_link: "",

    // ── case study ──
    overview:
      "CloudHunt is an agentless cloud threat detection and response platform designed around a simple idea: cloud incidents should be investigated as identity attack paths, not isolated API calls. It combines cloud telemetry processing, deterministic signature and behavioral detection, IAM graph reasoning, offline privilege-escalation analysis, attack-chain reconstruction, blast-radius prioritization, MITRE ATT&CK context, guarded response actions, reporting and evaluation in one end-to-end workflow. The platform is deliberately lab-friendly and can be demonstrated without production AWS credentials by using LocalStack, sample datasets and deterministic replay scenarios.",
    industry: "Cloud Security · Security Engineering · SOC / Detection & Response",
    deliverables: [
      "Agentless CloudTrail-style telemetry ingestion and normalization",
      "Signature + behavioral cloud detection engines",
      "IAM identity graph with AssumeRole and permission relationships",
      "Offline effective-permission and privilege-escalation analysis",
      "Multi-stage cloud attack-chain reconstruction",
      "Blast-radius-first incident prioritization",
      "MITRE ATT&CK cloud-technique mapping",
      "Risk-classified reversible response with approval guardrails",
      "Case workspace with evidence timeline, graph and audit history",
      "JSON / CSV / PDF reporting",
      "Evaluation harness for detection, correlation, privesc and safety metrics",
      "Angular + FastAPI + PostgreSQL + Neo4j + Redis platform",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "FastAPI",
      "Python 3.11",
      "PostgreSQL",
      "Neo4j",
      "Redis",
      "LocalStack",
      "Cytoscape.js",
      "Docker Compose",
      "pytest",
      "MITRE ATT&CK",
      "ReportLab",
    ],
    role: "Cloud Security Engineering · Detection Engineering · Full-Stack Development",
    projectType: "Agentless Cloud Threat Detection & Response Platform",
    status: "Working lab-first implementation · evaluation-ready",
    highlights: [
      "Investigates cloud identity paths instead of treating API calls as isolated alerts",
      "Combines signature, behavioral, IAM graph and privilege-escalation reasoning",
      "Prioritizes cases by reachable blast radius and administrator-equivalent access",
      "Keeps response explainable, reversible and human-approved for high-impact actions",
    ],

    context:
      "Cloud security workflows are often fragmented across SIEM alerts, native cloud findings, IAM posture tools and separate response systems. This creates a gap between detecting a suspicious API call and understanding how an identity could traverse roles, escalate privilege, reach sensitive resources and affect business-critical assets. CloudHunt was built to unify those steps into one reproducible engineering workflow.",
    problem:
      "Existing tools frequently separate telemetry detection from identity-relationship analysis, privilege-escalation reasoning and incident response. Static IAM tools can show risky permissions but not connect them to current attack evidence, while severity-first alerting may under-prioritize incidents that expose a much larger reachable blast radius. Automated response can also become unsafe when actions are opaque or irreversible.",
    solution:
      "CloudHunt normalizes cloud telemetry, runs deterministic signature and behavioral detections, correlates related activity into a cloud case, then enriches the case with IAM graph relationships and offline privilege-escalation paths. It reconstructs the attack chain across discovery, AssumeRole, escalation, sensitive-resource access and defense evasion, maps the sequence to MITRE ATT&CK, computes reachable blast radius, and routes response through an approved action catalogue. Low-risk reversible actions can be automated while higher-impact actions require explicit human approval and are fully audited.",

    architecture: [
      {
        title: "Telemetry Ingestion",
        detail: "CloudTrail-style events, GuardDuty-style findings and IAM/Config snapshots enter an agentless normalization pipeline.",
      },
      {
        title: "Detection & Correlation",
        detail: "Signature rules and per-principal behavioral analytics detect suspicious activity and group related events into one cloud case.",
      },
      {
        title: "IAM Graph Reasoning",
        detail: "Neo4j models users, roles, policies, permissions, resources and AssumeRole relationships for identity-path analysis.",
      },
      {
        title: "Privesc & Attack Chain",
        detail: "Offline effective-permission logic identifies escalation paths and reconstructs multi-stage identity movement across the incident.",
      },
      {
        title: "Blast Radius & ATT&CK",
        detail: "Reachable sensitive resources and admin-equivalent privilege are scored, prioritized and mapped to ATT&CK cloud techniques.",
      },
      {
        title: "Response, Audit & Evaluation",
        detail: "Risk-aware actions, approvals, audit history, reports and evaluation metrics complete the investigation-to-response workflow.",
      },
    ],

    features: [
      {
        title: "Agentless cloud telemetry processing",
        detail: "Normalizes CloudTrail and related AWS-style telemetry into a consistent event model without endpoint agents.",
        meta: "TELEMETRY",
      },
      {
        title: "Signature + behavioral detection",
        detail: "Combines deterministic control-plane rules with per-principal signals such as new geography, unusual APIs and enumeration bursts.",
        meta: "DETECTION",
      },
      {
        title: "IAM identity graph",
        detail: "Represents users, roles, policies, permission edges, resources and AssumeRole relationships for reachability analysis.",
        meta: "GRAPH",
      },
      {
        title: "Offline privilege-escalation analysis",
        detail: "Evaluates escalation primitives such as CreatePolicyVersion, AttachUserPolicy, PassRole and AssumeRole without issuing dangerous live writes.",
        meta: "PRIVESC",
      },
      {
        title: "Attack-chain reconstruction",
        detail: "Stitches discovery, role assumption, escalation, sensitive-resource access and defense-evasion activity into a single analyst-readable case.",
        meta: "CORRELATION",
      },
      {
        title: "Blast-radius-first triage",
        detail: "Prioritizes incidents by reachable sensitive assets and administrator-equivalent access rather than severity labels alone.",
        meta: "RISK",
      },
      {
        title: "Human-in-the-loop response",
        detail: "Low-risk reversible actions may automate, while higher-impact operations require explicit approval and token/MFA controls.",
        meta: "HITL",
      },
      {
        title: "Evaluation harness",
        detail: "Measures detection precision/recall, correlation accuracy, privesc-path accuracy, attack-chain accuracy, blast-radius quality and response safety.",
        meta: "VALIDATION",
      },
    ],

    implementation: [
      "Built FastAPI services for authentication, RBAC, account onboarding, telemetry ingestion, cases, reports and guarded response actions",
      "Implemented Angular workspaces for dashboards, detections, IAM graph exploration, case investigation, approvals and administration",
      "Modeled IAM users, roles, policies, resources and AssumeRole relationships in Neo4j",
      "Added deterministic signature rules and behavioral detections over normalized cloud audit telemetry",
      "Implemented offline effective-permission and known privilege-escalation path analysis",
      "Correlated related events into cloud cases and reconstructed multi-stage attack chains",
      "Added blast-radius scoring based on reachable sensitive resources and administrator-equivalent access",
      "Mapped relevant case steps to MITRE ATT&CK cloud techniques",
      "Implemented approved-action guardrails, reversibility, approval requirements and audit logging",
      "Added JSON, CSV and PDF case reporting with ReportLab",
      "Built LocalStack / replay-driven demo workflows so the platform can be evaluated without production AWS credentials",
      "Created pytest-based evaluation covering detection, correlation, path accuracy, ATT&CK coverage and containment safety",
    ],

    security: [
      {
        title: "Least-privilege access model",
        detail: "Viewer, Cloud Analyst and Administrator roles are enforced in the backend, with public signup restricted to Viewer access.",
        category: "Identity",
      },
      {
        title: "Offline escalation analysis",
        detail: "Privilege-escalation paths are reasoned about without performing dangerous live IAM write operations.",
        category: "Cloud Security",
      },
      {
        title: "Human-approved high-impact actions",
        detail: "High-impact response requires explicit approval, while only low-risk reversible actions are eligible for automation.",
        category: "Response Safety",
      },
      {
        title: "Thin optional AI",
        detail: "Core detection, response and evaluation remain deterministic and functional when the assistant is disabled.",
        category: "AI Safety",
      },
      {
        title: "Auditable case workflow",
        detail: "Actions and before/after evidence are recorded for traceability across investigation and response.",
        category: "Audit",
      },
      {
        title: "No production credentials required for demo",
        detail: "LocalStack and deterministic replay scenarios enable reproducible validation without exposing real AWS secrets.",
        category: "Lab Safety",
      },
    ],

    engineering: [
      {
        title: "Graph-first cloud reasoning",
        detail: "Identity relationships and attack reachability are modeled explicitly instead of reducing every event to a flat alert.",
        category: "Architecture",
      },
      {
        title: "Separation of relational and graph data",
        detail: "PostgreSQL stores application state while Neo4j handles identity reachability and attack-path relationships.",
        category: "Data Design",
      },
      {
        title: "Offline-first reproducibility",
        detail: "LocalStack, fixtures and deterministic replay make demonstrations and evaluation repeatable and low-cost.",
        category: "DevSecOps",
      },
      {
        title: "Explainable risk prioritization",
        detail: "Blast-radius ranking is based on concrete reachable impact rather than an opaque severity score alone.",
        category: "Explainability",
      },
      {
        title: "Evaluation as a first-class feature",
        detail: "The system includes a dedicated harness for measuring detection quality, path accuracy, correlation and safety rather than relying on screenshots only.",
        category: "Validation",
      },
    ],

    outcomes: [
      { value: "16-step", label: "End-to-end workflow from telemetry ingestion through response and evaluation" },
      { value: "3 roles", label: "Administrator, Cloud Analyst and Viewer with backend-enforced RBAC" },
      { value: "3 formats", label: "Case reporting available in JSON, CSV and PDF" },
      { value: "0 unsafe", label: "Evaluation target for automatic high-impact response actions" },
    ],

    designSystem: {
      colors: [
        { name: "Cloud Cyan", hex: "#22D3EE" },
        { name: "Graph Violet", hex: "#8B5CF6" },
        { name: "Risk Amber", hex: "#F59E0B" },
        { name: "Critical Red", hex: "#F43F5E" },
      ],
      typography: ["Interface sans — analyst workflows", "Monospace — cloud events, IAM paths and evidence"],
    },

    gallery: [
      { src: project08Image2, caption: "CloudHunt dashboard with correlated cloud cases, sensitive-resource exposure and detection context" },
      { src: project08Image3, caption: "IAM identity graph and AssumeRole / privilege-escalation attack-path investigation" },
      { src: project08Image4, caption: "Case workspace with attack chain, blast radius, ATT&CK mapping, guarded response and audit evidence" },
    ],
  },
  {
    // ── card ──
    slug: "socmind-ai-explainable-security-operations",
    name: "🧠 SOCMind AI — Explainable Security Operations Platform",
    tagline: "Detect, correlate, reconstruct, explain, guide and respond — with humans in control",
    description:
      "An explainable, human-in-the-loop SOC platform that ingests security telemetry, combines Sigma-style rules, anomaly detection and correlation, reconstructs MITRE-tagged attack stories, provides evidence-grounded AI investigation guidance, and routes response through a transparent risk-aware approval engine with append-only auditing.",
    tags: [
      { name: "Angular", color: "blue-text-gradient" },
      { name: "FastAPI", color: "green-text-gradient" },
      { name: "MITRE ATT&CK", color: "orange-text-gradient" },
      { name: "RAG / XAI", color: "pink-text-gradient" },
      { name: "Docker", color: "blue-text-gradient" },
    ],
    image: project07Main,
    source_code_link: "https://github.com/GihanShavinda/SOCMind-AI", // Add the exact SOCMind AI GitHub URL when ready
    live_link: "",

    // ── case study ──
    overview:
      "SOCMind AI is an explainable, human-in-the-loop security operations platform built to move from raw telemetry to an auditable investigation and response workflow. It ingests Windows and Linux security events, applies layered deterministic detection, correlates related behavior into incidents, reconstructs MITRE ATT&CK-tagged attack stories and graphs, and guides analysts using evidence-grounded AI. Response is constrained by an approved command catalog, transparent risk evaluation, human approvals and reversible audited actions. The platform remains operational without an LLM through deterministic fallback logic.",
    industry: "Security Operations · Detection Engineering · Explainable AI · Purple Team",
    deliverables: [
      "Windows and Linux security-event collectors",
      "Sigma-style rule engine, anomaly engine and correlation engine",
      "MITRE ATT&CK mapping and chronological attack-story reconstruction",
      "Interactive attacker → account → host → process → external attack graph",
      "Evidence-grounded AI investigation assistant with deterministic fallback",
      "Approved OS-aware investigation command catalog and safety engine",
      "Risk-aware decision engine for auto-response vs human approval",
      "Structured playbooks, reversible actions and append-only audit trail",
      "UEBA, threat hunting, forensic case packages and model cards",
      "Angular analyst console with FastAPI backend, PostgreSQL and Redis",
      "PDF, CSV and JSON incident reporting",
      "JWT, MFA and RBAC for Administrator / SOC Analyst / Viewer roles",
    ],
    technologies: [
      "Angular 18",
      "TypeScript",
      "FastAPI",
      "Python 3.12",
      "PostgreSQL",
      "Redis",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "TOTP MFA",
      "Sigma-style YAML",
      "Docker Compose",
      "MITRE ATT&CK",
      "RAG",
    ],
    role: "Security Engineering · SOC Engineering · Full-Stack Development · AI Safety",
    projectType: "Security Operations / Explainable AI Platform",
    status: "Working multi-service lab platform",
    highlights: [
      "Layered rule, anomaly and correlation detection without requiring an LLM",
      "Evidence-grounded attack-story reconstruction and MITRE ATT&CK mapping",
      "Risk-aware human-in-the-loop response with transparent approval reasoning",
      "Advanced SOC workflows including UEBA, hunting, forensics, reports and model cards",
    ],

    context:
      "SOC analysts often work across fragmented alerts, raw events, threat-intelligence context and response tools. AI can help summarize that evidence, but unrestricted AI-generated actions introduce reliability and safety risks. SOCMind AI was built to combine explainable investigation support with deterministic detections and constrained, auditable response controls.",
    problem:
      "Traditional SOC workflows suffer from alert fragmentation and manual investigation overhead, while naive AI assistants can hallucinate conclusions or recommend unsafe actions. A useful platform needs to correlate evidence, explain why activity is suspicious, preserve analyst control and keep core detection/response capabilities functional even when an LLM is unavailable.",
    solution:
      "SOCMind separates deterministic security logic from optional generative assistance. Rules, anomaly baselines and correlation create incidents; MITRE mapping and graph reconstruction organize the attack story; RAG grounds AI guidance in incident evidence and known playbooks; approved command catalogs and a safety engine constrain investigation guidance; and a transparent decision engine routes low-risk reversible actions toward automation while escalating higher-impact actions for human approval and auditing.",

    architecture: [
      {
        title: "Collection & Normalization",
        detail: "Linux and Windows collectors ship normalized security telemetry into the event-ingestion pipeline.",
      },
      {
        title: "Detection",
        detail: "Sigma-style rules, per-entity anomaly baselines and correlation logic identify suspicious behavior and escalation patterns.",
      },
      {
        title: "Incident Intelligence",
        detail: "Incidents are enriched with MITRE ATT&CK, threat intelligence, attack graphs, chronology and triage context.",
      },
      {
        title: "Explainable Guidance",
        detail: "The assistant explains what happened, why it is suspicious and what to investigate next using incident evidence and RAG context.",
      },
      {
        title: "Risk-Aware Response",
        detail: "A safety and decision layer evaluates response confidence, asset criticality and action impact before automation or approval.",
      },
      {
        title: "Analyst Console & Audit",
        detail: "Angular surfaces incidents, hunting, approvals, reports, model cards and an append-only record of every decision and action.",
      },
    ],

    features: [
      {
        title: "Layered detection",
        detail: "Rule-based, anomaly and correlation engines combine to create scored incidents with de-duplication and escalation context.",
        meta: "DETECTION",
      },
      {
        title: "Attack-story reconstruction",
        detail: "Events are ordered into a MITRE-tagged narrative and interactive graph connecting attacker, account, host, process and external infrastructure.",
        meta: "INVESTIGATION",
      },
      {
        title: "Evidence-grounded AI assistant",
        detail: "The assistant answers what happened, why it is suspicious and what to do next using the current incident and similar evidence rather than unrestricted generation.",
        meta: "RAG / XAI",
      },
      {
        title: "Approved command catalog",
        detail: "Investigation commands come only from an OS-aware allow-listed catalog and are classified by risk before recommendation.",
        meta: "SAFETY",
      },
      {
        title: "Human-in-the-loop decision engine",
        detail: "Threat confidence, response confidence, business impact and asset criticality determine whether an action can automate or must be approved.",
        meta: "HITL",
      },
      {
        title: "Reversible audited response",
        detail: "Response follows propose → approve/auto → execute → rollback, with every step written to an append-only audit log.",
        meta: "RESPONSE",
      },
      {
        title: "Threat hunting & UEBA",
        detail: "Analysts can hunt across events, analyze entity risk and promote validated hunting logic into reusable detections.",
        meta: "HUNT",
      },
      {
        title: "Forensics & reporting",
        detail: "The platform can package tamper-evident case evidence and export incident reporting in PDF, CSV and JSON formats.",
        meta: "FORENSICS",
      },
    ],

    implementation: [
      "Built FastAPI services and PostgreSQL models for assets, events, incidents, decisions, actions, reports and audit records",
      "Implemented JWT authentication, RBAC, TOTP MFA, account administration and protected security workflows",
      "Added Linux and Windows collectors that normalize endpoint authentication and security telemetry",
      "Created Sigma-style YAML detection-as-code plus anomaly and correlation layers independent of any LLM",
      "Built MITRE ATT&CK mapping, attack-story chronology, attack graphs and triage/SLA prioritization",
      "Implemented an evidence-grounded RAG assistant with deterministic fallback when no LLM provider is configured",
      "Created an approved command catalog, risk classifications, safety checks and playbook-driven response workflows",
      "Implemented a transparent decision engine for auto-response vs approval and append-only auditing",
      "Added UEBA, threat hunting, forensic case packaging, analyst feedback and model-card workflows",
      "Built the Angular analyst console and Docker Compose stack with PostgreSQL and Redis",
      "Validated the platform in an isolated Windows / Ubuntu / Kali virtual lab using repeatable attack scenarios",
    ],

    security: [
      {
        title: "Detection independent of generative AI",
        detail: "Core detection remains deterministic and available even when an LLM is disabled or unavailable.",
        category: "Resilience",
      },
      {
        title: "Prompt-injection boundary",
        detail: "Untrusted log content is treated as data instead of instructions on the optional LLM path.",
        category: "AI Security",
      },
      {
        title: "Constrained action space",
        detail: "AI guidance cannot invent arbitrary shell commands; recommended commands must exist in the approved catalog.",
        category: "AI Safety",
      },
      {
        title: "RBAC + MFA",
        detail: "Sensitive routes and high-impact approvals are protected by role checks, JWT authentication and TOTP multi-factor authentication.",
        category: "Identity",
      },
      {
        title: "Human-approved high-impact response",
        detail: "Only low-impact, reversible, high-confidence actions on opted-in low-criticality assets are eligible for automation; other actions escalate.",
        category: "Response Safety",
      },
      {
        title: "Append-only auditing",
        detail: "Decisions, approvals and actions are preserved as an auditable history for investigation and accountability.",
        category: "Audit",
      },
    ],

    engineering: [
      {
        title: "Detection as code",
        detail: "Sigma-style YAML rules can be added without changing application code, keeping detection logic reviewable and version-controlled.",
        category: "Maintainability",
      },
      {
        title: "Layered service architecture",
        detail: "Collection, detection, intelligence, reasoning, response, reporting and presentation are separated into explicit components.",
        category: "Architecture",
      },
      {
        title: "LLM-optional design",
        detail: "Generative AI enhances narrative guidance but is not a runtime dependency for detection, recommendation safety or core case handling.",
        category: "Reliability",
      },
      {
        title: "Explainable decision logic",
        detail: "Automation decisions expose their inputs and rationale rather than hiding response behavior behind an opaque score.",
        category: "Explainability",
      },
      {
        title: "Virtual-lab validation",
        detail: "Windows and Linux collectors plus Kali attack simulation provide end-to-end evidence that detections and investigation flows work on real lab telemetry.",
        category: "Validation",
      },
    ],

    outcomes: [
      { value: "3 layers", label: "Rule, anomaly and correlation detection working together" },
      { value: "HITL", label: "Risk-aware human approval for higher-impact response actions" },
      { value: "3 formats", label: "Incident reports exportable as PDF, CSV and JSON" },
      { value: "2 OS", label: "Windows and Linux telemetry collectors validated in the lab" },
    ],

    designSystem: {
      colors: [
        { name: "SOC Cyan", hex: "#22D3EE" },
        { name: "Critical Red", hex: "#F43F5E" },
        { name: "Safe Green", hex: "#22E39A" },
        { name: "Analyst Surface", hex: "#08111F" },
      ],
      typography: ["Interface sans — analyst workflows", "Monospace — telemetry, detections and investigation evidence"],
    },

    gallery: [
      { src: project07Image2, caption: "SOCMind AI incident investigation workspace with correlated evidence and attack story" },
      { src: project07Image3, caption: "MITRE ATT&CK, attack-graph and explainable analyst-guidance workflow" },
      { src: project07Image4, caption: "Risk-aware response, approvals, auditing and advanced SOC analytics" },
    ],
  },
  {
    // ── card ──
    slug: "depguard-supply-chain-threat-scanner",
    name: "🛡️ DepGuard — Supply-Chain Dependency Threat Scanner",
    tagline: "Known-CVE scanning plus behavioral package-risk signals across six ecosystems",
    description:
      "A full-stack software supply-chain security scanner that combines live OSV vulnerability intelligence with explainable behavioral heuristics for suspicious packages. DepGuard scans npm, PHP, Python, Ruby, Go and Rust dependency trees, surfaces CVEs with remediation guidance, and adds a 0–100 Trust Score for npm packages using typosquatting, install-script and package-maturity signals. Heavy scans run asynchronously through queued jobs, while an Angular dashboard provides graded, filterable and exportable results.",
    tags: [
      { name: "Angular", color: "blue-text-gradient" },
      { name: "Laravel", color: "pink-text-gradient" },
      { name: "Express", color: "green-text-gradient" },
      { name: "OSV", color: "orange-text-gradient" },
      { name: "Supply Chain Security", color: "blue-text-gradient" },
    ],
    image: project05Main,
    source_code_link: "https://github.com/GihanShavinda/DepGuard", // Add the exact DepGuard GitHub repository URL when ready
    live_link: "",

    // ── case study ──
    overview:
      "DepGuard is a production-shaped dependency threat scanner built at the intersection of full-stack engineering and software supply-chain security. It detects known vulnerabilities by querying OSV.dev and complements that coverage with an explainable Trust Score for npm packages, allowing suspicious packages to be surfaced even when no CVE exists yet. The system supports six ecosystems, resolves exact dependency versions from lockfiles, processes large scans asynchronously, and presents prioritized findings through an Angular security dashboard.",
    industry: "Application Security · Software Supply Chain · Full-Stack Engineering",
    deliverables: [
      "Six-ecosystem dependency and lockfile scanning",
      "OSV.dev known-vulnerability correlation",
      "0–100 explainable npm package Trust Score",
      "Typosquatting, install-hook and package-immaturity heuristics",
      "Direct + transitive dependency analysis",
      "Severity, CVSS and remediation guidance",
      "Queued background scans with polling API",
      "Filterable dashboard, charts, JSON export and upgrade commands",
      "Angular + Laravel + Express polyglot architecture",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "Laravel",
      "PHP",
      "Express",
      "Node.js",
      "OSV.dev API",
      "npm Registry API",
      "SQL Database",
      "Queues / Background Jobs",
      "Docker",
    ],
    role: "Full-Stack Engineering · Application Security · Supply-Chain Security",
    projectType: "Security Engineering / Full-Stack Application",
    status: "Working multi-service implementation",
    highlights: [
      "Combines CVE intelligence with pre-CVE behavioral risk signals",
      "Supports npm, PHP, Python, Ruby, Go and Rust projects",
      "Scans resolved dependency trees instead of direct dependencies only",
      "Uses asynchronous processing for large real-world dependency graphs",
    ],

    context:
      "Modern applications inherit substantial risk from open-source dependencies. Conventional scanners are effective once a vulnerability is known and catalogued, but a newly published malicious or suspicious package may have no CVE at all. DepGuard was built to preserve standard vulnerability scanning while adding a transparent behavioral layer for earlier investigation.",
    problem:
      "CVE-only dependency scanners have an unavoidable blind spot: they cannot identify a newly malicious package before a vulnerability record exists. At the same time, vulnerable code often sits several levels deep in transitive dependencies, and large dependency trees are too expensive to process reliably inside a single synchronous web request.",
    solution:
      "DepGuard uses two complementary detection layers. First, it resolves exact direct and transitive package versions and checks them against OSV.dev for known vulnerabilities. Second, npm packages receive a transparent Trust Score based on suspicious naming, install scripts and package-maturity metadata. Laravel orchestrates scans and persistence, Express handles ecosystem-aware parsing and heuristics, and Angular presents prioritized findings with remediation guidance. Heavy work is moved to queued background jobs and exposed through a polling API.",

    architecture: [
      {
        title: "Angular Dashboard",
        detail: "Accepts project manifests and presents graded, filterable findings, charts, remediation guidance and exports.",
      },
      {
        title: "Laravel API",
        detail: "Owns scan orchestration, persistence, OSV integration, validation, result normalization and API endpoints.",
      },
      {
        title: "Queue Worker",
        detail: "Processes expensive dependency scans asynchronously so large projects do not block request/response cycles.",
      },
      {
        title: "Express Parser",
        detail: "Parses lockfiles across six ecosystems, resolves dependency relationships and executes npm behavioral heuristics.",
      },
      {
        title: "Threat Intelligence",
        detail: "OSV.dev supplies vulnerability data while package-registry metadata supports Trust Score signals.",
      },
      {
        title: "Results & Remediation",
        detail: "Normalized findings are stored and returned with severity, CVSS context, trust signals and concrete upgrade actions.",
      },
    ],

    features: [
      {
        title: "Known-vulnerability scanning",
        detail: "Every resolved package/version is correlated with OSV.dev so known vulnerabilities can be surfaced with severity and remediation context.",
        meta: "CVE / OSV",
      },
      {
        title: "Explainable Trust Score",
        detail: "npm packages start at 100 and lose weighted points for observable risk signals, making the final score auditable rather than opaque.",
        meta: "RISK",
      },
      {
        title: "Typosquatting detection",
        detail: "Flags package names that closely resemble established packages and may be attempting dependency-confusion or typo-based deception.",
        meta: "SUPPLY CHAIN",
      },
      {
        title: "Install-script inspection",
        detail: "Highlights packages that execute install-time scripts, an important malware execution surface in package ecosystems.",
        meta: "BEHAVIOR",
      },
      {
        title: "Package-maturity signals",
        detail: "Uses age, adoption, repository and maintainer metadata as investigation signals for newly created or weakly established packages.",
        meta: "HEURISTICS",
      },
      {
        title: "Six-ecosystem auto-detection",
        detail: "Recognizes npm, Composer/PHP, Python, Ruby, Go and Rust project formats without requiring a different scanner UI for each ecosystem.",
        meta: "MULTI-ECO",
      },
      {
        title: "Async scan execution",
        detail: "Large dependency trees are dispatched to background jobs and tracked through polling rather than forcing users to wait on one HTTP request.",
        meta: "SCALE",
      },
      {
        title: "Actionable dashboard",
        detail: "Findings can be filtered and exported, with severity charts and copy-ready upgrade guidance where remediation data is available.",
        meta: "UX",
      },
    ],

    implementation: [
      "Scaffolded the project as three independently runnable services: Angular web, Laravel API and Express parser",
      "Built lockfile parsers that flatten resolved direct and transitive dependency versions",
      "Connected Laravel to OSV.dev and normalized vulnerability severity, CVSS and remediation information",
      "Added an Angular report workflow with severity grading, filtering and remediation-oriented findings",
      "Implemented npm Trust Score heuristics for typosquatting, install hooks and package maturity",
      "Parallelized registry metadata requests, capped concurrency and chunked OSV calls for predictable performance",
      "Moved expensive scans into queued jobs and exposed scan status through a polling API",
      "Expanded parsing to Composer/PHP, Python, Ruby, Go and Rust with content-based ecosystem detection",
      "Added JSON export, severity visualization and copy-ready ecosystem-specific upgrade commands",
    ],

    security: [
      {
        title: "Software supply-chain threat detection",
        detail: "The project treats third-party dependencies as an application-security attack surface rather than trusted build inputs.",
        category: "AppSec",
      },
      {
        title: "CVE / CVSS intelligence",
        detail: "Known vulnerabilities are correlated through OSV and presented with severity context to support prioritization.",
        category: "Vulnerability Management",
      },
      {
        title: "Pre-CVE behavioral signals",
        detail: "Heuristics surface packages worthy of investigation even when no formal vulnerability record has been published.",
        category: "Threat Detection",
      },
      {
        title: "Responsible risk framing",
        detail: "A low Trust Score is explicitly treated as an investigation signal, not proof that a package is malicious.",
        category: "Security Analysis",
      },
      {
        title: "Transitive dependency visibility",
        detail: "Resolved lockfiles expose vulnerable or suspicious packages hidden below the application's direct dependency list.",
        category: "Exposure",
      },
    ],

    engineering: [
      {
        title: "Polyglot service architecture",
        detail: "Angular, Laravel and Express are separated by responsibility and communicate over HTTP, allowing each service to evolve independently.",
        category: "Architecture",
      },
      {
        title: "Async job processing",
        detail: "Long-running scans are handled outside the synchronous request path using a queue-worker and polling pattern.",
        category: "Backend",
      },
      {
        title: "Performance-conscious integrations",
        detail: "Registry calls are parallelized with bounded concurrency and vulnerability queries are chunked to avoid external-service bottlenecks.",
        category: "Performance",
      },
      {
        title: "Lockfile-first analysis",
        detail: "The scanner prioritizes exact resolved dependency versions rather than only declared version ranges from top-level manifests.",
        category: "Data Accuracy",
      },
      {
        title: "Honest ecosystem scoping",
        detail: "CVE scanning covers all six ecosystems, while behavioral heuristics remain npm-specific where the required metadata source is valid.",
        category: "Engineering Judgment",
      },
    ],

    outcomes: [
      { value: "6", label: "Supported package ecosystems: npm, PHP, Python, Ruby, Go and Rust" },
      { value: "0–100", label: "Explainable package Trust Score for npm behavioral risk" },
      { value: "1,000+", label: "Package dependency trees designed for optimized asynchronous scanning" },
      { value: "2 layers", label: "Known-CVE intelligence plus behavioral supply-chain risk signals" },
    ],

    designSystem: {
      colors: [
        { name: "Cyber Cyan", hex: "#22D3EE" },
        { name: "Threat Magenta", hex: "#D946EF" },
        { name: "Secure Green", hex: "#22E39A" },
        { name: "Deep Surface", hex: "#08111F" },
      ],
      typography: ["Interface sans — dashboard content", "Monospace — technical/security metadata"],
    },

    gallery: [
      { src: project05Image2, caption: "Dependency scan dashboard with vulnerability severity and package-risk findings" },
      { src: project05Image3, caption: "Trust Score and behavioral supply-chain signals for suspicious npm packages" },
      { src: project05Image4, caption: "Detailed vulnerability findings, remediation guidance and scan analytics" },
    ],
  },
  {
    // ── card ──
    slug: "iomt-explainable-intrusion-detection",
    name: "🛡️ Explainable IoMT Intrusion Detection System",
    tagline: "Protocol-gated XAI that detects and explains attacks on medical IoT devices",
    description:
      "A multi-protocol intrusion detection system for IoMT (Internet of Medical Things) devices, combining XGBoost and CNN-BiLSTM classifiers trained on real CICIoMT2024 network traffic across Wi-Fi, MQTT, and Bluetooth. A tiered explainability engine (fast attention-based + precise SHAP-based) routes explanations per-protocol rather than through one global explainer, mapped to CIA-triad security impact and illustrative HIPAA references. Extended with a full security-operations layer — MITRE ATT&CK mapping, CVSS-inspired risk scoring, SIEM export, and unsupervised zero-day detection — achieving 99.65% binary accuracy and 99.85% Bluetooth accuracy across 19 real attack classes.",
    tags: [
      { name: "TensorFlow/Keras", color: "blue-text-gradient" },
      { name: "XGBoost", color: "green-text-gradient" },
      { name: "SHAP", color: "pink-text-gradient" },
      { name: "FastAPI", color: "orange-text-gradient" },
      { name: "React", color: "blue-text-gradient" },
    ],
    image: project01Main,
    source_code_link: "https://github.com/GihanShavinda/Network-Intrusion-Detection-System", // EDIT: add your GitHub repo URL
    live_link: "", // EDIT: add a live demo URL if you have one

    // ── case study ──
    overview:
      "An explainable intrusion detection system purpose-built for IoMT (medical IoT) networks — Wi-Fi, MQTT, and Bluetooth traffic — combining a CNN-BiLSTM deep model and XGBoost across binary, category, and 19-class multiclass detection. A two-tier explanation engine (fast ante-hoc attention at ~71ms, precise post-hoc SHAP at ~675ms) routes each explanation through a protocol-specific background rather than one blended baseline, paired with a natural-language audit engine mapping every detection to its CIA-triad security impact. Extended into a full security-operations layer with MITRE ATT&CK mapping, CVSS-inspired risk scoring, real SIEM-compatible (CEF) logging, attack-campaign correlation, and an unsupervised zero-day detector trained only on normal traffic.",
    industry: "Cybersecurity · Healthcare IoT · Explainable AI",
    deliverables: [
      "XGBoost + CNN-BiLSTM multi-protocol classifiers",
      "Protocol-gated, tiered (attention + SHAP) explanation engine",
      "DiCE prescriptive counterfactual explanations",
      "CIA/HIPAA-mapped NLG audit engine",
      "MITRE ATT&CK + Cyber Kill Chain mapping",
      "CVSS-inspired risk scoring & SIEM (CEF) export",
      "Unsupervised zero-day / anomaly detection layer",
      "Live PCAP-to-alert inference pipeline",
      "FastAPI backend + React operations dashboard",
    ],
    technologies: [
      "Python", "TensorFlow/Keras", "XGBoost", "SHAP", "DiCE", "scikit-learn",
      "FastAPI", "MongoDB", "React", "Vite",
    ],
    role: "Security Engineering · ML/XAI · Full-Stack Integration",
    projectType: "Final-Year Research / Security Engineering",
    status: "Research prototype · evaluated",
    highlights: [
      "Multi-protocol detection for Wi-Fi, MQTT and BLE traffic",
      "Protocol-gated explanations instead of one global explainer",
      "Fast attention-based Tier-1 explanations plus SHAP Tier-2 analysis",
      "Operational security context through CIA, ATT&CK and risk mapping",
    ],
    architecture: [
      { title: "Traffic / PCAP", detail: "Wi-Fi, MQTT and BLE network observations enter the pipeline." },
      { title: "PSFE", detail: "Protocol-sensitive feature extraction builds model-ready traffic windows." },
      { title: "Detection", detail: "CNN-BiLSTM and XGBoost classify benign and malicious behavior." },
      { title: "Explainability", detail: "Attention and protocol-gated SHAP identify the evidence behind a detection." },
      { title: "Security Context", detail: "Findings are mapped to CIA impact, ATT&CK and risk-oriented audit output." },
      { title: "Operations UI", detail: "FastAPI services expose results to the React investigation dashboard." },
    ],
    features: [
      { title: "Multi-protocol intrusion detection", detail: "Handles Wi-Fi, MQTT and BLE rather than assuming one homogeneous IoT traffic source.", meta: "DETECTION" },
      { title: "Tiered explainability", detail: "Uses a low-latency attention path for rapid explanations and a deeper SHAP path when more precise feature attribution is required.", meta: "XAI" },
      { title: "Protocol-gated SHAP", detail: "Explanations are generated against protocol-relevant backgrounds to avoid mixing incompatible network behavior.", meta: "TRUST" },
      { title: "Security-oriented audit output", detail: "Transforms raw model predictions into human-readable security impact and investigation context.", meta: "SOC" },
      { title: "Live inference pipeline", detail: "Supports the path from captured traffic through feature extraction, inference and alert generation.", meta: "PIPELINE" },
      { title: "Zero-day anomaly layer", detail: "Adds unsupervised anomaly detection trained on normal behavior for events outside the supervised class taxonomy.", meta: "ANOMALY" },
    ],
    implementation: [
      "Extract protocol-sensitive packet/window features before model inference",
      "Use separate protocol-aware processing paths where input behavior differs",
      "Run supervised detection before selecting the appropriate explanation tier",
      "Generate security-readable audit output rather than exposing raw model scores only",
      "Expose inference and investigation data through FastAPI endpoints",
      "Present alerts, explanations and risk context through a React dashboard",
    ],
    security: [
      { title: "MITRE ATT&CK mapping", detail: "Alerts are enriched with recognized adversary tactics/techniques to improve investigation context.", category: "Threat Mapping" },
      { title: "CIA impact mapping", detail: "Detected behavior is translated into confidentiality, integrity and availability impact for clearer security interpretation.", category: "Risk" },
      { title: "Adversarial / robustness evaluation", detail: "The model and explanation pipeline are evaluated beyond headline accuracy to test stability and evasion resistance.", category: "Validation" },
      { title: "SIEM-oriented output", detail: "Security events are structured for downstream operational use rather than remaining isolated ML predictions.", category: "Operations" },
    ],
    engineering: [
      { title: "Protocol-aware feature engineering", detail: "Feature extraction is intentionally aligned with protocol semantics instead of applying one generic representation.", category: "ML Engineering" },
      { title: "Human-in-the-loop explainability", detail: "The system keeps analysts in control by showing why a detection occurred and what evidence contributed.", category: "XAI" },
    ],
    outcomes: [
      { value: "99.65%", label: "Reported binary detection accuracy in the project evaluation" },
      { value: "~71 ms", label: "Tier-1 attention explanation latency measured in the project" },
      { value: "19", label: "Attack classes represented in the multiclass evaluation" },
    ],
    context:
      "Built as a final-year cybersecurity project addressing a real gap in IoMT intrusion detection literature: explainability approaches that treat all network traffic identically, regardless of protocol, and evaluation practices that stop at accuracy without testing robustness, stability, or generalization.",
    problem:
      "Existing IoMT intrusion detection research applies one generic explainer across fundamentally different protocols (Wi-Fi, MQTT, Bluetooth), rarely tests whether explanations are stable or attacks are evadable, and almost never validates whether a trained model generalizes beyond its own dataset — leaving security teams with detections they can't trust or act on.",
    solution:
      "Built a protocol-gated, tiered explanation system routing each detection through a background specific to its own protocol, validated with evaluation rigor largely absent from comparable published work — statistical significance testing, cross-validation stability, explanation stability under perturbation, adversarial evasion testing, and zero-shot cross-dataset generalization — then extended it into an operational security layer with risk scoring, MITRE-mapped alerts, and zero-day detection for attack types outside the trained taxonomy.",
    designSystem: {
      colors: [
        { name: "Threat Red", hex: "#FF3358" },
        { name: "Warning Amber", hex: "#FFB020" },
        { name: "Secure Green", hex: "#00FFA3" },
        { name: "Info Blue", hex: "#3AB7FF" },
      ],
      typography: ["JetBrains Mono — data & metrics"],
    },
    gallery: [
      { src: project01Image2, caption: "Security monitoring and detection dashboard" },
      { src: project01Image3, caption: "Explainable AI investigation and threat analysis" },
      { src: project01Image4, caption: "Detection results and operational security insights" },
    ],
  },
  {
    // ── card ──
    slug: "socforge-network-threat-detection-response",
    name: "🛡️ SOCForge — Network Threat Detection & Response Lab",
    tagline: "Evidence-first network detection, correlation, hunting and human-approved response",
    description:
      "A defensive network security engineering lab that converts packet captures, reconnaissance evidence and IDS telemetry into normalized events, alerts and correlated incidents. SOCForge combines behavioral Python detectors with Suricata signatures, optional Zeek metadata, MITRE ATT&CK mapping, risk scoring, evidence traceability, threat hunting and human-approved response guidance inside an isolated lab workflow.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "Suricata", color: "pink-text-gradient" },
      { name: "Nmap", color: "green-text-gradient" },
      { name: "MITRE ATT&CK", color: "orange-text-gradient" },
      { name: "Network Security", color: "blue-text-gradient" },
    ],
    image: project06Main,
    source_code_link: "https://github.com/GihanShavinda/SOC-Forge", // Add the exact SOCForge GitHub URL when ready
    live_link: "",

    // ── case study ──
    overview:
      "SOCForge is a defensive network threat-detection and response lab designed around one question chain: what happened, how it happened, which host was involved, whether the behavior can be reproduced, how serious it is, and what should happen next. It collects packet and reconnaissance evidence, normalizes output from multiple security tools into one event model, combines behavioral and signature-based detection, correlates alerts into incidents, maps activity to MITRE ATT&CK, and keeps response recommendations human-approved rather than automatically executing destructive actions.",
    industry: "Security Engineering · Network Detection & Response · Purple Team",
    deliverables: [
      "Isolated Kali + Metasploitable2 network-security lab",
      "Nmap reconnaissance and service-discovery evidence",
      "tcpdump packet capture and tshark field extraction",
      "Behavioral Python detection plus Suricata signature detection",
      "Optional Zeek connection / protocol metadata enrichment",
      "Normalized NetworkEvent schema across tool outputs",
      "Alert correlation, MITRE ATT&CK mapping and incident risk scoring",
      "Evidence-linked investigation workflow with PCAP / scan references",
      "Overview, Incidents and Hunt dashboard views",
      "Human-approved response recommendations and audited decisions",
    ],
    technologies: [
      "Python",
      "Nmap",
      "tcpdump",
      "tshark",
      "Suricata",
      "Zeek",
      "Metasploit",
      "MITRE ATT&CK",
      "SQLite",
      "PCAP / JSON / XML / TSV",
      "Linux / Kali",
    ],
    role: "Security Engineering · Detection Engineering · Purple Team Validation",
    projectType: "Defensive Security / Network Detection & Response Lab",
    status: "Working isolated-lab implementation",
    highlights: [
      "Runs behavioral and signature detection side by side to reduce blind spots",
      "Normalizes heterogeneous tool output into one machine-readable event model",
      "Preserves traceable evidence from incident conclusions back to raw PCAP and scan artifacts",
      "Keeps risky actions recommendation-only and requires human approval",
    ],

    context:
      "Network-security tooling often produces disconnected evidence: scan XML, packet captures, IDS alerts, protocol metadata and analyst notes. SOCForge was built to turn those separate artifacts into one reproducible investigation pipeline inside a deliberately isolated lab.",
    problem:
      "Using Nmap, packet capture and IDS tools independently leaves the analyst to manually connect activity across formats and timelines. Signature-only detection misses novel behavior, behavioral-only detection can be noisy, and automation becomes dangerous if attacker-controlled tool output can flow directly into command execution.",
    solution:
      "SOCForge places every tool behind a controlled ingestion and execution boundary. Nmap, tcpdump, tshark, Suricata and optional Zeek output are normalized into a common NetworkEvent representation; behavioral detectors and signature rules generate alerts; correlation and ATT&CK context form incidents; evidence references preserve provenance; and the dashboard exposes investigation and hunting workflows while response actions remain human-approved.",

    architecture: [
      {
        title: "Recon & Capture",
        detail: "Nmap discovers services while tcpdump records ground-truth PCAP evidence during controlled lab activity.",
      },
      {
        title: "Structured Extraction",
        detail: "tshark, Suricata and optional Zeek convert packet evidence into structured protocol, alert and connection data.",
      },
      {
        title: "Normalization",
        detail: "Heterogeneous outputs are validated and transformed into one NetworkEvent schema for downstream analysis.",
      },
      {
        title: "Detection",
        detail: "Behavioral Python detectors identify attack shapes while Suricata signatures match known malicious patterns.",
      },
      {
        title: "Correlation & Context",
        detail: "Alerts are correlated into incidents, enriched with MITRE ATT&CK context and assigned investigation risk.",
      },
      {
        title: "Investigation & Response",
        detail: "The dashboard provides overview, incident evidence and hunting while response recommendations require human approval.",
      },
    ],

    features: [
      {
        title: "Dual detection philosophy",
        detail: "Behavioral detectors catch the shape of novel or unknown activity while Suricata provides precise signature matches for known threats.",
        meta: "DETECTION",
      },
      {
        title: "Evidence-first packet workflow",
        detail: "PCAPs remain the ground-truth source and derived events retain references back to the raw evidence used for each conclusion.",
        meta: "FORENSICS",
      },
      {
        title: "Normalized event model",
        detail: "Nmap, tshark, Suricata and Zeek data are converted into structured machine-readable events instead of scraped terminal text.",
        meta: "PIPELINE",
      },
      {
        title: "Incident correlation",
        detail: "Individual alerts and scan observations are joined into a higher-level incident timeline rather than shown as unrelated tool output.",
        meta: "CORRELATION",
      },
      {
        title: "MITRE ATT&CK context",
        detail: "Observed behavior is mapped into recognizable adversary techniques so the investigation communicates in a standard security language.",
        meta: "ATT&CK",
      },
      {
        title: "Threat hunting workspace",
        detail: "Analysts can query raw events by source, destination, port, protocol and time range to pivot beyond generated incidents.",
        meta: "HUNT",
      },
      {
        title: "Safe execution boundary",
        detail: "External tools run through an audited execution choke point with allow-listed binaries, argument lists, timeouts and target validation.",
        meta: "SAFETY",
      },
      {
        title: "Human-approved response",
        detail: "SOCForge recommends actions but does not silently execute destructive responses; approval records the decision and exposes the command for manual use.",
        meta: "HITL",
      },
    ],

    implementation: [
      "Created an isolated host-only lab using Kali as the analyst/attacker workstation and Metasploitable2 as the authorized target",
      "Built reconnaissance and packet-capture workflows around Nmap and tcpdump, preserving XML and PCAP evidence",
      "Used tshark for deterministic structured field extraction from packet captures",
      "Integrated Suricata signature alerts and optional Zeek metadata as independent evidence sources",
      "Normalized every tool output into validated structured events before detection and correlation",
      "Combined behavioral detection with signature matching so each method covers the other's blind spots",
      "Correlated alerts with ATT&CK context, evidence pivots and risk-oriented incident conclusions",
      "Exposed Overview, Incidents and Hunt workflows through the dashboard",
      "Added target guards, safe subprocess execution, traceable evidence references and human-approved response handling",
    ],

    security: [
      {
        title: "Network isolation",
        detail: "The lab is intentionally host-only so attack traffic and validation activity cannot route to the public internet.",
        category: "Lab Safety",
      },
      {
        title: "Authorized-target enforcement",
        detail: "Scanning and validation logic rejects non-private targets unless explicitly overridden, reducing accidental out-of-scope activity.",
        category: "Guardrails",
      },
      {
        title: "Command-injection resistance",
        detail: "External tools are launched with argument arrays rather than shell strings, with allow-listed binaries and execution timeouts.",
        category: "Secure Execution",
      },
      {
        title: "Trust-boundary validation",
        detail: "Tool output is treated as attacker-influenced input and validated before it enters downstream analysis or storage.",
        category: "Input Validation",
      },
      {
        title: "Traceable evidence",
        detail: "Events and incidents retain raw evidence references so conclusions can be reproduced from PCAP, scan and IDS artifacts.",
        category: "Forensics",
      },
      {
        title: "Human-in-the-loop response",
        detail: "Response guidance is recommendation-only; the project records approval decisions instead of automatically executing destructive actions.",
        category: "Response Safety",
      },
    ],

    engineering: [
      {
        title: "Structured tool integration",
        detail: "The pipeline consumes XML, TSV, JSON and PCAP-derived fields rather than brittle terminal scraping.",
        category: "Integration",
      },
      {
        title: "Common event schema",
        detail: "A single normalized representation lets detectors and correlation logic work across multiple security-tool sources.",
        category: "Data Engineering",
      },
      {
        title: "Reproducible validation workflow",
        detail: "Capture, scan, detection and validation steps are intentionally ordered so analysts can reproduce why an incident formed.",
        category: "Testing",
      },
      {
        title: "Persistent campaign context",
        detail: "The SQLite evidence store accumulates across runs so correlation can see activity beyond one capture session.",
        category: "State",
      },
    ],

    outcomes: [
      { value: "2 paths", label: "Behavioral + signature detection working side by side" },
      { value: "3 views", label: "Overview, incident investigation and raw-event hunting workflows" },
      { value: "1 schema", label: "Normalized event model across multiple network-security tools" },
      { value: "HITL", label: "Human-approved response instead of destructive auto-action" },
    ],

    designSystem: {
      colors: [
        { name: "Analyst Cyan", hex: "#22D3EE" },
        { name: "Alert Red", hex: "#F43F5E" },
        { name: "Evidence Green", hex: "#22E39A" },
        { name: "Terminal Surface", hex: "#07111E" },
      ],
      typography: ["Interface sans — investigation UI", "Monospace — evidence, commands and event metadata"],
    },

    gallery: [
      { src: project06Image2, caption: "SOCForge incident and evidence investigation workflow" },
      { src: project06Image3, caption: "Network detection, correlation and MITRE ATT&CK analysis view" },
      { src: project06Image4, caption: "Threat hunting and human-approved response workflow" },
    ],
  },
  {
    // ── card ──
    slug: "cyber-awareness-platform",
    name: "🛡️ Cybersecurity Awareness & Human Firewall Platform",
    tagline: "Adaptive security training that measures and predicts human risk",
    description:
      "A full-stack cybersecurity awareness platform built on a three-service architecture (Angular, Node.js, Python). It trains employees, tests them with safe simulated phishing, and turns their behavior into an explainable Human Risk Score. An XGBoost microservice predicts each user's risk (~82% accuracy) with per-factor explanations, while adaptive phishing difficulty, gamification, background-scheduled campaigns, PDF reporting, and full audit logging round out an enterprise-grade system.",
    tags: [
      { name: "Angular", color: "pink-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "XGBoost", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "orange-text-gradient" },
    ],
    image: project02, // EDIT: import your screenshot at the top of this file
    source_code_link: "https://github.com/GihanShavinda/Cyber-Awareness-Platform", // EDIT: confirm exact repo URL
    live_link: "", // EDIT: add a live demo URL if you deploy one

    // ── case study ──
    overview:
      "An adaptive cybersecurity awareness platform that moves training beyond passive video-and-quiz completion. It measures whether an employee can actually recognize and respond to a real attack, combining a behavior-driven Human Risk Score with a trained, explainable XGBoost model. Built as three cooperating services — an Angular frontend, a Node.js/Express API, and a Python/FastAPI ML microservice — backed by PostgreSQL and Redis, with a BullMQ worker for scheduled background jobs.",
    industry: "Cybersecurity · Machine Learning · EdTech",
    deliverables: [
      "Role-based training platform (courses, lessons, auto-scored quizzes)",
      "Behavior-driven Human Risk Score engine",
      "Safe in-app phishing simulation with adaptive difficulty",
      "Explainable XGBoost risk-prediction microservice",
      "Admin analytics, PDF reports, and full audit logging",
      "Gamification, notifications, and email delivery",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Python",
      "FastAPI",
      "XGBoost",
      "Redis",
      "BullMQ",
      "Docker",
    ],
    role: "Full-Stack Engineering · Security Design · ML Integration",
    projectType: "Security Awareness / Human Risk Platform",
    highlights: [
      "Three-service architecture separating UI, application API and ML inference",
      "Behavior-driven Human Risk Score instead of completion-only training metrics",
      "Adaptive phishing simulations designed for safe learning and measurement",
      "Explainable ML output gives admins visibility into the factors behind user risk",
    ],
    architecture: [
      { title: "Angular Client", detail: "Employees and administrators interact with training, simulations and analytics." },
      { title: "Node / Express API", detail: "Owns authentication, authorization, business rules and application workflows." },
      { title: "PostgreSQL", detail: "Stores users, training activity, campaign behavior, scores and audit records." },
      { title: "ML Service", detail: "FastAPI + XGBoost predicts human risk and returns explainable factors." },
      { title: "Redis / BullMQ", detail: "Handles scheduled campaigns and background work outside the request path." },
      { title: "Admin Analytics", detail: "Dashboards and reports convert behavior into actionable security awareness insight." },
    ],
    features: [
      { title: "Role-based training", detail: "Structured learning flows, lessons and scored quizzes provide measurable training activity.", meta: "LEARNING" },
      { title: "Human Risk Score", detail: "Combines observed behavior into a continuously understandable security-risk signal.", meta: "RISK" },
      { title: "Safe phishing simulation", detail: "Tests recognition behavior without collecting real credentials or creating unsafe campaign behavior.", meta: "SIMULATION" },
      { title: "Adaptive difficulty", detail: "Simulation difficulty can respond to a user's demonstrated behavior and learning progress.", meta: "ADAPTIVE" },
      { title: "Explainable ML", detail: "Risk predictions include factor-level explanations rather than an opaque score only.", meta: "XAI" },
      { title: "Audit and reporting", detail: "Administrative actions and risk results can be traced and exported for review.", meta: "GOVERNANCE" },
    ],
    implementation: [
      "Separate presentation, business logic and ML inference into independent services",
      "Keep security-sensitive validation and authorization on the server side",
      "Use PostgreSQL/Prisma for relational application state and auditability",
      "Use Redis/BullMQ for scheduled or asynchronous campaign processing",
      "Expose ML inference through a dedicated FastAPI service",
      "Containerize supporting services to make the environment reproducible",
    ],
    security: [
      { title: "Server-side RBAC", detail: "Administrative and user capabilities are separated by role and enforced at the API layer.", category: "Access Control" },
      { title: "Safe-by-design simulation", detail: "Phishing exercises avoid real credential capture and are designed for controlled awareness testing.", category: "Safety" },
      { title: "Audit logging", detail: "Security-relevant administrative activity is recorded to support traceability and review.", category: "Governance" },
      { title: "Human risk analytics", detail: "Security awareness is treated as a measurable risk signal rather than a course-completion checkbox.", category: "Risk" },
    ],
    engineering: [
      { title: "Service separation", detail: "Angular, Node/Express and FastAPI responsibilities are separated to keep UI, business logic and ML concerns maintainable.", category: "Architecture" },
      { title: "Background job processing", detail: "Time-consuming and scheduled work is moved to BullMQ rather than blocking user requests.", category: "Reliability" },
    ],
    outcomes: [
      { value: "3", label: "Cooperating application services in the architecture" },
      { value: "~82%", label: "Reported risk-model accuracy in the project evaluation" },
      { value: "1", label: "Unified platform connecting training, simulation, prediction and reporting" },
    ],
    context:
      "Developed as a final-year project exploring the 'Human Firewall' concept — the idea that an organization's true vulnerability is human behavior, and that this behavior can be measured, scored, predicted, and improved.",
    problem:
      "Traditional security training only records whether an employee finished a course. It never answers the question that actually matters: would this person fall for a real phishing attack? Risk stays invisible until an incident happens.",
    solution:
      "Built a platform that continuously measures real behavior — quiz performance and responses to simulated phishing — and converts it into a live risk score. An XGBoost microservice predicts each user's risk with per-factor explanations, phishing difficulty adapts to each user, and admins get org-wide dashboards, analytics, exportable PDF reports, and an audited trail of every action. Security is enforced server-side throughout, and all phishing simulations are safe by design (no real emails, no credential capture).",
    designSystem: {
      colors: [
        { name: "Neon Teal", hex: "#00E5C7" },
        { name: "Deep Space", hex: "#0A0E1A" },
        { name: "Cyber Violet", hex: "#A855F7" },
      ],
      typography: ["Segoe UI — UI", "Inter — headings"],
    },
    gallery: [project02], // EDIT: add more screenshots (import them at the top of this file)
  },
  {
    // ── card ──
    slug: "football-value-predictor",
    name: "⚽ Football Player Market Value Predictor",
    tagline: "Explainable ML that predicts a player's transfer value",
    description:
      "Football Player Transfer Market Value Prediction uses XGBoost to predict a player's market value in euros from FIFA 22 statistics including age, ratings, position, and wage. SHAP explainability reveals key value drivers. A Streamlit web app allows live predictions with per-feature explanations, achieving approximately 85% variance explained (R² ≈ 0.85)",
    tags: [
      { name: "XGBoost", color: "blue-text-gradient" },
      { name: "Scikit-learn", color: "green-text-gradient" },
      { name: "SHAP", color: "pink-text-gradient" },
      { name: "Python", color: "orange-text-gradient" },
    ],
    image: project03,
    source_code_link: "https://github.com/GihanShavinda/Football-Player-Market-Value-Prediction-Model/tree/master",
    live_link: "", // EDIT: add a live demo URL if you have one

    // ── case study ──
    overview:
      "A machine-learning system that estimates a football player's transfer market value in euros from FIFA 22 attributes. An XGBoost regressor is paired with a SHAP explainability layer, so every prediction is broken down attribute-by-attribute and served live through an interactive Streamlit app — reaching roughly 85% explained variance (R² ≈ 0.85).",
    industry: "Sports Analytics · Machine Learning",
    deliverables: [
      "XGBoost regression model",
      "SHAP explainability layer",
      "Streamlit prediction web app",
      "Feature-engineering pipeline",
    ],
    technologies: ["Python", "XGBoost", "Scikit-learn", "SHAP", "Pandas", "Streamlit"],
    role: "Machine Learning · Data Analysis · Explainable AI",
    projectType: "Predictive Analytics Application",
    highlights: [
      "Regression pipeline built from FIFA 22 player attributes",
      "SHAP explanations reveal which player attributes move an individual prediction",
      "Interactive Streamlit interface turns the model into a usable application",
    ],
    architecture: [
      { title: "FIFA 22 Data", detail: "Player attributes provide the raw structured dataset." },
      { title: "Preprocessing", detail: "Cleaning and feature preparation produce consistent model inputs." },
      { title: "XGBoost", detail: "Gradient-boosted regression estimates market value." },
      { title: "SHAP", detail: "Feature attribution explains why a prediction moves higher or lower." },
      { title: "Streamlit", detail: "Users submit player attributes and inspect prediction plus explanation." },
    ],
    features: [
      { title: "Live value prediction", detail: "Users can enter player characteristics and receive an immediate market-value estimate.", meta: "ML" },
      { title: "Per-feature explanation", detail: "SHAP reveals the contribution of attributes such as age, rating and wage to each prediction.", meta: "XAI" },
      { title: "Reusable preprocessing", detail: "Input preparation is kept consistent between training and interactive inference.", meta: "PIPELINE" },
      { title: "Interactive web delivery", detail: "Streamlit makes the model accessible without requiring users to run notebooks or scripts.", meta: "APP" },
    ],
    implementation: [
      "Clean and prepare structured FIFA player data with Pandas",
      "Train and evaluate an XGBoost regression model",
      "Use a consistent inference pipeline for interactive predictions",
      "Generate SHAP explanations for prediction transparency",
      "Deliver the workflow through a Streamlit application",
    ],
    engineering: [
      { title: "Explainable regression", detail: "SHAP is used to pair predictive performance with interpretable feature contributions.", category: "XAI" },
      { title: "Training/inference consistency", detail: "The same feature assumptions are preserved between model development and live use.", category: "ML Engineering" },
    ],
    outcomes: [
      { value: "≈0.85", label: "Reported R² / explained variance for the trained model" },
      { value: "SHAP", label: "Feature-level explanations included with individual predictions" },
      { value: "Live", label: "Interactive prediction workflow delivered through Streamlit" },
    ],
    context:
      "Built as a data-science project to explore how well modern gradient-boosting models can price football talent from public FIFA statistics.",
    problem:
      "Player valuations are opaque and subjective — it is hard to tell which attributes actually move a player's market value, and black-box models don't earn trust.",
    solution:
      "Trained an XGBoost regressor on cleaned FIFA 22 data, then layered SHAP so each euro prediction is explained per feature. Wrapped it in a Streamlit app for live, interpretable predictions.",
    designSystem: {
      colors: [
        { name: "Pitch Green", hex: "#22C55E" },
        { name: "Deep Slate", hex: "#0E1117" },
        { name: "Accent Amber", hex: "#F5B731" },
      ],
      typography: ["Source Sans Pro — UI", "IBM Plex Mono — data"],
    },
    gallery: [project03], // EDIT: add more screenshots (import them at the top of this file)
  },
  {
    slug: "pixel-art",
    name: "🖌️ Pixel Art — Web Application",
    tagline: "Draw, customise and share retro pixel art in the browser",
    description:
      "Pixel Art is a web application that empowers users to create, customize, and share vibrant art designs directly in their browser. With an intuitive grid-based canvas, a rich color palette, and tools like fill, erase, and symmetry drawing, artists of all skill levels can bring retro-inspired creations to life in minutes. Once finished, users can export their artwork and share it with the community.",
    tags: [
      { name: "php laravel", color: "blue-text-gradient" },
      { name: "blade", color: "green-text-gradient" },
      { name: "mysql", color: "pink-text-gradient" },
    ],
    image: project04,
    source_code_link: "https://github.com/GihanShavinda/Pixel_Art/tree/master",
    live_link: "",

    overview:
      "A browser-based pixel-art studio where anyone can create, customise and share designs on an intuitive grid canvas. It ships with a rich colour palette and tools like fill, erase and symmetry drawing, plus export and community sharing — all backed by a Laravel + MySQL server.",
    industry: "Creative Tools · Web Application",
    deliverables: [
      "Grid-based drawing canvas",
      "Fill / erase / symmetry tools",
      "Artwork export & sharing",
      "Laravel + MySQL backend",
    ],
    technologies: ["PHP", "Laravel", "Blade", "MySQL", "JavaScript"],
    role: "Full-Stack Development · UI Interaction · Data Persistence",
    projectType: "Interactive Web Application",
    highlights: [
      "Browser-based grid editor with drawing, erase, fill and symmetry interactions",
      "Server-side persistence lets users save and revisit artwork",
      "Community sharing extends the tool beyond a temporary browser canvas",
    ],
    architecture: [
      { title: "Blade UI", detail: "Renders application views and account/community pages." },
      { title: "Canvas Logic", detail: "JavaScript handles grid drawing interactions and editing tools." },
      { title: "Laravel", detail: "Controllers and application services manage accounts, artwork and sharing workflows." },
      { title: "MySQL", detail: "Persists users, saved artwork and related application data." },
      { title: "Community View", detail: "Saved creations can be revisited and shared from the same application." },
    ],
    features: [
      { title: "Grid drawing canvas", detail: "A pixel-oriented editing surface supports precise browser-based artwork creation.", meta: "EDITOR" },
      { title: "Drawing toolset", detail: "Fill, erase and symmetry tools reduce repetitive work and improve creation speed.", meta: "UX" },
      { title: "Save and revisit", detail: "Artwork persists through the Laravel/MySQL backend instead of disappearing with the browser session.", meta: "DATA" },
      { title: "Community sharing", detail: "Users can move from creating artwork to sharing it through the same web application.", meta: "SOCIAL" },
    ],
    implementation: [
      "Use JavaScript for responsive grid interactions in the browser",
      "Use Laravel for routing, controllers and server-side application logic",
      "Persist accounts and artwork records in MySQL",
      "Render server-backed views with Blade",
      "Separate interactive editing concerns from persistence and account workflows",
    ],
    engineering: [
      { title: "Client/server separation", detail: "Immediate drawing interactions stay in the browser while persistence and user workflows remain server-side.", category: "Architecture" },
      { title: "Persistent domain model", detail: "Artwork becomes stored application data rather than temporary UI state only.", category: "Data" },
    ],
    outcomes: [
      { value: "5", label: "Core technologies used across client interaction, server logic and persistence" },
      { value: "CRUD", label: "Artwork and account workflows supported through a persistent backend" },
      { value: "Web", label: "End-to-end creative workflow available directly in the browser" },
    ],
    context:
      "A full-stack web project focused on delivering a smooth, interactive drawing experience with server-side persistence and sharing.",
    problem:
      "Most quick pixel-art tools are throwaway — they don't let creators save, revisit or share their work in one place.",
    solution:
      "Built a responsive canvas with a full tool set on the front end and a Laravel/MySQL back end for accounts, saved artwork and a shareable community gallery.",
    designSystem: {
      colors: [
        { name: "Canvas Ink", hex: "#111827" },
        { name: "Palette Pink", hex: "#EC4899" },
        { name: "Grid Line", hex: "#334155" },
      ],
      typography: ["Poppins — UI", "JetBrains Mono — code"],
    },
    gallery: [project04],
  },
];

// ── Certifications ───────────────────────────────────────────────────────────
// Completed, verifiable credentials. Add `credentialUrl` to make the "verify"
// button on each card open the official verification page. `grade`, `duration`
// and `credentialId` are optional — leave empty to hide them on the card.
// `accent` is one of: "cyan" | "emerald" | "amber".
const certifications = [
  {
  title: " Pre Security",  // e.g. "Jr Penetration Tester" or the exact name
  issuer: "TryHackMe",
  platform: "",
  date: "Aug 2026",        // your completion month/year
  credentialId: "THM-7SCNTVZA4C",        // THM certificate ID, if any
  accent: "amber",
  credentialUrl: "https://tryhackme.com/certificate/THM-7SCNTVZA4C",       // THM certificate URL
  },
 {
  title: " Cyber Security 101",  // e.g. "Jr Penetration Tester" or the exact name
  issuer: "TryHackMe",
  platform: "",
  date: "Oct 2026",        // your completion month/year
  credentialId: "THM-RQ3X86DGNP",        // THM certificate ID, if any
  accent: "amber",
  credentialUrl: "https://tryhackme.com/certificate/THM-RQ3X86DGNP",       // THM certificate URL
  },

  {
    title: "Security Operations Center (SOC)",
    issuer: "Cisco Learning and Certifications",
    platform: "",
    date: "Jun 2026",
    credentialId: "OZZ8WU6JCWQ5",
    accent: "cyan",
    credentialUrl: "https://www.coursera.org/verify/OZZ8WU6JCWQ5", // EDIT: paste the Cisco verification URL
  },
    {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "GHKOFTFZRLBI",
    accent: "emerald",
    credentialUrl: "https://www.coursera.org/account/accomplishments/specialization/GHKOFTFZRLBI",
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    platform: "Coursera",
    date: "May 2026",
    credentialId: "C7UBQLV2KTUO",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/C7UBQLV2KTUO",
  },
  {
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google",
    platform: "Coursera",
    date: "May 2026",
    credentialId: "VW8BHE4CO29W",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/VW8BHE4CO29W",
  },
  {
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google",
    platform: "Coursera",
    date: "Jun 2026",
    credentialId: "WE4UK4LSSMNP",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/WE4UK4LSSMNP",
  },
    {
    title: "Tools of the Trade: Linux and SQL",
    issuer: "Google",
    platform: "Coursera",
    date: "Oct 2026",
    credentialId: "ID18HL4MSMO2",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/ID18HL4MSMO2",
  },
   {
    title: "Assets, Threats, and Vulnerabilities",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "XYB8EB0BWS6G",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/XYB8EB0BWS6G",
  },
    {
    title: "Sound the Alarm: Detection and Response",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "AJ33CGZX904I",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/AJ33CGZX904I",
  },
     {
    title: "Automate Cybersecurity Tasks with Python",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "F9EG049S5ZC4",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/F9EG049S5ZC4",
  },
    {
    title: "Put It to Work: Prepare for Cybersecurity Jobs",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "23E52RH8UX3W",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/23E52RH8UX3W",
  },
    {
    title: "Accelerate Your Job Search with AI",
    issuer: "Google",
    platform: "Coursera",
    date: "Nov 2026",
    credentialId: "51KAXNK2Z7SO",
    accent: "emerald",
    credentialUrl: "https://coursera.org/verify/51KAXNK2Z7SO",
  },
  {
    title: "Cybersecurity & Ethical Hacking",
    issuer: "Academy of Future Robotics",
    platform: "",
    date: "Nov 2025",
    credentialId: "",
    grade: "A+",
    duration: "4-month course",
    accent: "amber",
    credentialUrl: "",
  },
];

export { services, technologies, securityFocus, learningPath, experiences, projects, certifications };
