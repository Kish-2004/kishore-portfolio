// ============================================================
// config.ts — ALL YOUR PERSONAL DETAILS HERE
// Update this file to change anything on the portfolio
// ============================================================

export const config = {
  // ── Developer Identity ───────────────────────────────────
  developer: {
    name: "Kishore",
    fullName: "Kishore Kumar R",
    title: "Software Engineer",
    tagline:
      "Building scalable applications, intelligent automation systems, and modern cloud-native software solutions.",
  },

  // ── Contact & Social Links ───────────────────────────────
  contact: {
    email: "kishorekumar02122004@gmail.com",
    phone: "+91 6374407172",
    github: "https://github.com/Kish-2004",
    linkedin: "https://www.linkedin.com/in/kishore521/",
    twitter: "https://x.com/", // Add your Twitter/X handle if you have one
    facebook: "https://facebook.com/", // Add if you have one
    instagram: "https://instagram.com/", // Add if you have one
    portfolio: "https://your-portfolio-url.vercel.app", // Update after deploy
  },

  social: {
    location: "Cuddalore, Tamil Nadu, India",
  },

  // ── About Section ────────────────────────────────────────
  about: {
    title: "About Me",
    description:
      "I am a Software Engineer Intern at ACT Global India specializing in Java, Spring Boot, React, Angular, and Microservices. I build scalable full-stack applications, cloud-native solutions, and AI-powered systems using Generative AI, RAG, Gemini AI, and Computer Vision. Passionate about solving real-world problems through software engineering, I am actively seeking opportunities as a Software Engineer, Backend Developer, or Java Full-Stack Developer.",
  },

  // ── What I Do (Skills Sections) ──────────────────────────
  skills: {
    develop: {
      title: "BACKEND & FULL-STACK",
      description: "Scalable backend services & full-stack applications",
      details:
        "Building production-ready backend services and REST APIs using Java, Spring Boot, and Microservices. Implementing full-stack features with React, Angular, MySQL, PostgreSQL, Docker, and Azure — improving performance and user workflows by 30%.",
      tools: [
        "Java",
        "Spring Boot",
        "Microservices",
        "React",
        "Angular",
        "REST APIs",
        "Hibernate",
        "Docker",
        "Azure",
        "CI/CD",
      ],
    },
    design: {
      title: "AI & INTELLIGENT SYSTEMS",
      description: "AI-powered automation & intelligent software solutions",
      details:
        "Integrating Generative AI, OCR, Gemini AI, and YOLO for intelligent automation and vehicle damage analysis achieving 95% detection accuracy. Building RAG pipelines, LLM-powered chatbots, and vector-search-based systems for semantic query processing.",
      tools: [
        "Generative AI",
        "LLMs",
        "RAG",
        "Gemini AI",
        "YOLO",
        "Python",
        "ChromaDB",
        "Ollama",
        "OCR",
        "JWT",
      ],
    },
  },

  // ── Career / Experience Timeline ─────────────────────────
  experiences: [
    {
      position: "Software Engineer Intern",
      company: "ACT Global India",
      period: "06/2025 - Present",
      description:
        "Developing enterprise applications, backend services, REST APIs, and AI-powered solutions using Java, Spring Boot, Microservices, Generative AI, Gemini AI, OCR, and Computer Vision technologies.",
    },
    {
      position: "Full-Stack Development",
      company: "Learning & Project Development",
      period: "2024 - 2025",
      description:
        "Built multiple full-stack applications using React, Angular, Spring Boot, MySQL, PostgreSQL, Docker, and Azure while gaining hands-on experience in modern software architecture.",
    },
    {
      position: "B.E. Computer Science & Engineering",
      company: "University College of Engineering, Villupuram",
      period: "2022 - 2026",
      description:
        "Pursuing Computer Science Engineering with a CGPA of 8.22. Focused on Software Development, Cloud Computing, Databases, and Artificial Intelligence while building real-world applications.",
    },
    {
      position: "Started Programming Journey",
      company: "Self-Learning",
      period: "2021",
      description:
        "Started learning Java, Python, Data Structures, Algorithms, and Web Development fundamentals, building a strong foundation in software engineering.",
    },
  ],
  // ── Projects ─────────────────────────────────────────────
  projects: [
    {
      id: 1,
      title: "AI-Powered Vehicle Damage Estimator",
      category: "AI / Full Stack",
      description:
        "An AI-powered vehicle damage estimation platform for insurance claim automation. Integrated YOLO-based damage detection, OCR, Generative AI, JWT authentication, analytics dashboard, and cloud deployment.",
      technologies:
        "Spring Boot, React, YOLO, Docker, Azure, Generative AI, OCR, JWT",
      image: "/projectimages/project1.png",
      link: "https://github.com/Kish-2004/College-Ai-Project",
    },
    {
      id: 2,
      title: "Government Scheme AI Assistant",
      category: "AI / Chatbot",
      description:
        "An intelligent AI assistant that helps users discover government schemes using semantic search, RAG pipelines, vector databases, and voice-enabled interactions.",
      technologies: "React, Python, ChromaDB, Ollama, Vector Search, RAG",
      image: "/projectimages/project2.png",
      link: "https://github.com/Kish-2004/Gov-Scheme-AI-Assistant",
    },
    {
      id: 3,
      title: "Document AI Chatbot",
      category: "AI / Backend",
      description:
        "An AI-powered document chatbot supporting PDF and TXT question answering using Gemini AI, Apache Tika, Spring Boot, and Angular.",
      technologies: "Spring Boot, Angular, Gemini AI, Apache Tika, REST APIs",
      image: "/projectimages/project3.png",
      link: "https://github.com/Kish-2004/Document-Chatbot",
    },
    {
      id: 4,
      title: "Course Registration System",
      category: "Full Stack / Microservices",
      description:
        "A complete microservices-based course registration platform supporting student management, course assignment, service discovery, API Gateway routing, React frontend, and MySQL integration.",
      technologies:
        "Spring Boot, React, Eureka, API Gateway, MySQL, JUnit, Mockito",
      image: "/projectimages/project4.png",
      link: "https://github.com/Kish-2004/FullstackProject",
    },
    {
      id: 5,
      title: "E-Commerce Application",
      category: "Java / JDBC",
      description:
        "A console-based e-commerce application with user authentication, product management, shopping cart operations, and order processing using JDBC and MySQL.",
      technologies: "Java, JDBC, MySQL, OOP, Collections",
      image: "/projectimages/project5.png",
      link: "https://github.com/Kish-2004/Ecommerce-application",
    },
    {
      id: 6,
      title: "Student Management System",
      category: "Full Stack",
      description:
        "A student management system supporting CRUD operations, REST APIs, database integration, and responsive frontend design for managing academic records.",
      technologies: "Spring Boot, React, MySQL, REST APIs",
      image: "/projectimages/project6.png",
      link: "https://github.com/Kish-2004/Student-Management-System",
    },
  ],

  // ── Resume Link ──────────────────────────────────────────
  resumeLink: "/resume/Kishore_Kumar_R.pdf",
};
