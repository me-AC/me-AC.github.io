export const profile = {
  name: "Abhinav Chaudhary",
  role: "Java Backend Engineer",
  email: "abhinavchaudhary2014@gmail.com",
  github: "https://github.com/me-AC",
  linkedin: "https://linkedin.com/in/abhinavcha2003",
  resume: "/Abhinav_Chaudhary_Resume.pdf",
  summary:
    "I build event-driven Spring Boot microservices. My work covers REST API design, asynchronous messaging, distributed caching and query optimization.",
};

export const results = [
  { what: "Critical API response", before: "30 s", after: "15 ms", how: "Added an index and moved filtering from Java to MongoDB" },
  { what: "Report generation", before: "90 s", after: "~5 s", how: "Multithreading, query batching and caching" },
];

/* Each entry has an intro and a list of [method-style name, description]. */
export const experience = [
  {
    title: "Software Engineer",
    org: "TO THE NEW",
    dates: "Jun 2025 – Present",
    intro: "I work across 7 Spring Boot microservices, where I have built or extended around 30 REST APIs and owned several features from design to production.",
    work: [
      ["processBulkUpload()", "Takes in files of 200K records. S3, RabbitMQ and MongoDB connect a Python ingestion step to validation and transformation stages in Java."],
      ["generateReports()", "Improved the RabbitMQ-based processing so reports run asynchronously and in parallel."],
      ["removeNPlusOne()", "Bulk uploads queried the database record by record. Batch reads and in-memory lookups took that load away."],
    ],
  },
  {
    title: "Software Developer Intern",
    org: "KnotHastags",
    dates: "Dec 2023 – Feb 2024",
    intro: "A three-month internship on a React Native app, working closely with the backend engineers.",
    work: [
      ["reduceRenders()", "Optimized components and cut unnecessary re-renders, making the app 35% faster."],
      ["redesignUi()", "Reworked the core UI components from user feedback, for a 20% gain in responsiveness."],
      ["integrateApis()", "Connected the app to backend APIs and made its data flow more reliable."],
    ],
  },
];

export const projects = [
  {
    title: "E-Commerce Backend",
    link: { label: "Source on GitHub", href: "https://github.com/me-AC/spring-e-commerce" },
    stack: "Java 21, Spring Boot, Spring Security, JPA, MySQL",
    dates: "Aug 2025 – Sep 2025",
    intro: "The server side of an online store: 55 REST endpoints for admins, sellers and customers, covering accounts, categories and products.",
    work: [
      ["authenticate()", "JWT login with role-based access. Access tokens last 15 minutes, refresh tokens rotate, logout blacklists them, and 3 failed logins lock the account."],
      ["searchProducts()", "Paginated search with filters built at runtime using JPA Specifications, including filters on MySQL JSON attributes."],
      ["runInBackground()", "Emails go out asynchronously and a scheduled job clears old tokens."],
      ["localize()", "API messages come back in any of 4 languages."],
    ],
  },
  {
    title: "Chatty",
    link: { label: "Open live app", href: "https://chatty-application-nz1w.onrender.com/" },
    stack: "MongoDB, Express, React, Node.js, Socket.io, Zustand, Cloudinary, DaisyUI",
    dates: "Dec 2024 – Jan 2025",
    intro: "A full-stack chat app where messages arrive instantly and you can see who is online.",
    work: [
      ["sendMessage()", "Socket.io carries messages and online status in real time."],
      ["protectRoute()", "JWT authentication and session management guard the backend and user data."],
      ["useChatStore()", "Zustand keeps the active chats and the chosen theme in sync across the UI."],
    ],
  },
];

export const skills = [
  ["Languages", "Java, JavaScript, SQL"],
  ["Backend", "Spring Boot, Spring MVC, Spring Security, Spring Data JPA, Hibernate, REST APIs, Microservices"],
  ["Databases", "PostgreSQL, MongoDB, MySQL"],
  ["Messaging and caching", "RabbitMQ, Hazelcast"],
  ["Cloud and tools", "AWS S3, Docker, Azure DevOps, Git, GitHub, Maven, IntelliJ IDEA"],
  ["Concepts", "Event-driven architecture, asynchronous processing, multithreading, distributed caching, query optimization, JWT, RBAC"],
  ["Frontend", "React, React Native"],
];

export const education = {
  title: "B.Tech, Computer Science & Engineering",
  org: "Amity University, Lucknow",
  dates: "Sep 2021 – Jun 2025",
};

export const awards = [
  { title: "Star Performer Award", detail: "India BU Meet, Dec 2026" },
  { title: "Introduction to MongoDB", detail: "MongoDB Inc. via Coursera, Sep 2026", href: "https://coursera.org/verify/NWACF8PL331S" },
  { title: "Oracle Cloud Infrastructure 2025 Foundations Associate" },
];
