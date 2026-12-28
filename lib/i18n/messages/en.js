// English — the source text of the site. fr.js and nl.js have exactly the same keys
// (checked by scripts/check-i18n.mjs). Project texts in English live in lib/projects.js.

const en = {
  meta: {
    title: "Jean-Luc Luzemba — Forward Deployed Engineer",
    description:
      "Forward Deployed Engineer: LLM agents, data and SaaS systems shipped on the client's site, with measured results.",
    pages: { services: "Services", resume: "Resume", work: "Work", contact: "Contact" },
  },

  nav: {
    links: { home: "Home", services: "Services", resume: "Resume", work: "Work", contact: "Contact" },
    hire: "Hire me",
    language: "Language",
    menu: "Menu",
  },

  home: {
    role: "Forward Deployed Engineer",
    hello: "Hello I'm",
    intro:
      "I embed with the client, turn their problem into software and ship it to production: LLM agents, data and SaaS systems. At Hag & Ink, monthly revenue is up 143 % since go-live.",
    downloadCv: "Download CV",
  },

  stats: {
    years: "Years of experience",
    projects: "GitHub projects",
    technologies: "Technologies in production",
    commits: "Code commits",
    live: "Live from GitHub (DearJohnLuke + RobustCode-Incorporated)",
  },

  services: [
    {
      title: "AI Agents & GenAI Engineering",
      description:
        "LLM agents and AI pipelines (speech, video, documents, decisions) built into your systems, RAG on your own data and MCP connectors to your tools, with guardrails, human approval and automated tests.",
    },
    {
      title: "IT Project Management (CIT Projects)",
      description:
        "Planning, coordinating, and delivering IT projects with focus on efficiency, scalability, and stakeholder alignment.",
    },
    {
      title: "Data Analytics & Business Intelligence",
      description:
        "Transforming raw data into actionable insights using SQL, Power BI, and data modeling techniques to support decision-making.",
    },
    {
      title: "Cybersecurity & Risk Analysis",
      description:
        "Identifying vulnerabilities, securing systems, and applying cybersecurity best practices to protect digital infrastructures.",
    },
    {
      title: "Mobile & Web Application Development",
      description:
        "Designing and developing scalable web and mobile applications focused on performance, usability, and modern architectures.",
    },
  ],

  resume: {
    tabs: { experience: "Experience", education: "Education", skills: "Skills", about: "About me" },
    about: {
      title: "About me",
      description:
        "Forward Deployed Engineer: I work on the client's site, map how the business really runs, then design, build and ship the system end to end — LLM agents, TypeScript/Python backends, PostgreSQL, web and mobile, cloud and CI/CD. Every project is specified first, proven with automated tests and judged on measured results.",
      info: [
        { fieldName: "Name", fieldValue: "Jean-Luc Luzemba" },
        { fieldName: "Phone", fieldValue: "(+32) 467 613 480" },
        { fieldName: "Experience", fieldValue: "5+ Years" },
        { fieldName: "Telegram", fieldValue: "John Luke Luzemba" },
        { fieldName: "Nationality", fieldValue: "Congolese" },
        { fieldName: "Email", fieldValue: "jeanlucluzemba@robust-code.com" },
        { fieldName: "Consultant contract", fieldValue: "Available" },
        { fieldName: "Languages", fieldValue: "French, English, Portuguese" },
      ],
    },
    experience: {
      title: "My Experience",
      description:
        "Since Nov 2024 I run Robust Code: 11 client deployments, +143 % monthly revenue at Hag & Ink since go-live, evolving products whose first feature goes live 1 to 2 working days after signature. Before that: ICT, cybersecurity and support roles in international organisations.",
      items: [
        {
          company: "Robust Code SARL — LLM agents, GenAI pipelines, SaaS",
          position: "Founder & Forward Deployed Engineer",
          duration: "2024 - Present",
        },
        {
          company: "United States Agency for International Development",
          position: "Cybersecurity Consultant",
          duration: "2023 - 2024",
        },
        {
          company: "United States Agency for International Development",
          position: "Support Technician Consultant",
          duration: "November 2022 - 2023",
        },
        { company: "National Social Security Fund", position: "Intern", duration: "June 2022" },
        { company: "The-Way International", position: "Support Technician", duration: "2021 - 2022" },
        {
          company: "Freelance & volunteering",
          position: "Web Developer, Social Media Manager",
          duration: "2020 - 2021",
        },
      ],
    },
    education: {
      title: "My education",
      description:
        "I possess multidisciplinary expertise in management, cybersecurity, programming, and web development.",
      viewCertificate: "View certificate",
      items: [
        { institution: "Harvard University", degree: "Python Programming Certification", duration: "2024", url: "https://certificates.cs50.io/85f34b4c-b0df-4581-85f3-b2e08d3b5dc7.pdf?size=letter" },
        { institution: "Google", degree: "Certification in Cybersecurity", duration: "2023", url: "https://www.coursera.org/account/accomplishments/verify/MW4EBWYRQ2XY" },
        { institution: "Leadership Academia University", degree: "Bachelor’s in Strategic Management" },
        { institution: "Federal University of Paraná", degree: "Certification in Portuguese Language" },
        { institution: "Federal University of Paraná", degree: "Computer Science (not completed)" },
        { institution: "Salesian Catholic Contracted", degree: "CESS", duration: "2016" },
      ],
    },
    skills: {
      title: "My skills",
      description:
        "LLM agents and GenAI pipelines (Claude API, Whisper, FFmpeg), RAG on PostgreSQL (pgvector), MCP (Claude Code wired to Neon, Vercel and GitHub in daily delivery), TypeScript and Python backends, web and mobile, Docker, CI/CD and cloud deployment.",
      // Only the skill names that contain words to translate; the others are product names.
      names: {
        llm: "LLM agents (Claude API)",
        rag: "RAG (pgvector + PostgreSQL)",
        mcp: "MCP (Model Context Protocol)",
        ffmpeg: "FFmpeg (video pipelines)",
      },
    },
  },

  contact: {
    labels: { phone: "Phone", email: "Email", address: "Address" },
    address: "1000 Brussels, Belgium",
    title: "Let's work together",
    intro: "Looking forward to hearing about your next big idea.",
    firstname: "First name",
    lastname: "Last name",
    email: "Email address",
    phone: "Phone number",
    selectService: "Select a service",
    options: { ai: "AI agents & GenAI", web: "Web & mobile apps", data: "Data Analytics", it: "IT Project", security: "Cybersecurity" },
    sending: "Sending…",
    sent: "Thank you, your message has been sent. I will reply by e-mail.",
    sendAnother: "Send another message",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid e-mail address.",
      phone: "This phone number doesn't look right.",
      message: "Your message needs at least 10 characters.",
    },
    unavailable: "The message could not be sent from the site.",
    rateLimited: "Too many messages in a short time. Please try again in a few minutes.",
    fallback: "Send it with your e-mail app",
    fallbackHint: "Your message is already filled in.",
    mailSubject: "Contact from jeanlucluzemba.tech",
    message: "Type your message here.",
    send: "Send message",
  },

  work: {
    // English says "AI Agents project"; French and Dutch show the category alone.
    projectSuffix: " project",
    capitalizeCategory: true,
    measured: "Measured results",
    live: "Live project",
    play: "Play demo video",
    github: "GitHub repository",
    privateRepo: "Private repository — code walkthrough on request",
    privateBadge: "Private repo",
    demoBadge: "Demo video",
    screenshot: "screenshot",
    allProjects: "All projects",
    moreProjects: "More projects",
    moreIntro:
      "Other client and internal builds from the Robust Code GitHub organisation. Private repositories are marked with a lock; code walkthrough on request.",
  },

  // English project texts are the originals in lib/projects.js.
  projects: {},
  archive: {},
};

export default en;
