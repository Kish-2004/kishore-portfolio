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
      "Building scalable backend systems, production-ready applications, and AI-powered solutions that solve real-world problems.",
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
      "Software Engineer with 1+ year of experience developing production-ready applications using Java, Spring Boot, React, Angular, and SQL. Currently working at Technoviax Technology Pvt. Ltd., building enterprise applications, backend services, and AI-powered solutions while coordinating 4–5 interns. Previously completed a 13-month internship at ACT Global India, contributing to microservices, OCR automation, and cloud deployments."
  },

  // ── What I Do (Skills Sections) ──────────────────────────
  skills: {
    develop: {
      title: "BACKEND & FULL-STACK DEVELOPMENT",
      description:
        "Building scalable backend services and production-ready applications",
      details:
        "Developing production-ready REST APIs, backend business logic, and microservices using Java, Spring Boot, and Hibernate/JPA. Building responsive full-stack applications using React.js and Angular, integrating MySQL and PostgreSQL databases, and supporting deployment workflows using Docker, Azure, and CI/CD pipelines.",
      tools: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "Microservices",
        "Hibernate/JPA",
        "React.js",
        "Angular",
        "JavaScript",
        "Python",
        "SQL",
        "MySQL",
        "PostgreSQL",
        "Docker",
        "Azure",
        "Git",
        "GitHub",
        "CI/CD",
      ],
    },

    design: {
      title: "AI & INTELLIGENT SYSTEMS",
      description:
        "Integrating AI, OCR, computer vision, and intelligent automation",
      details:
        "Building AI-powered applications using Gemini AI, Large Language Models, Retrieval-Augmented Generation (RAG), and vector databases. Integrating OCR-based document processing and YOLO-based object detection and image segmentation into real-world applications for insurance automation and intelligent document workflows.",
      tools: [
        "Generative AI",
        "LLMs",
        "RAG Pipelines",
        "Gemini AI",
        "YOLO",
        "Computer Vision",
        "OCR",
        "Apache Tika",
        "Python",
        "ChromaDB",
        "Ollama",
        "Prompt Engineering",
        "Vector Search",
      ],
    },

    fundamentals: {
      title: "CORE COMPUTER SCIENCE",
      description: "Strong engineering fundamentals and problem-solving skills",
      details:
        "Applying software engineering fundamentals, object-oriented programming, data structures and algorithms, database management, operating systems, computer networks, and low-level system design to build maintainable applications.",
      tools: [
        "OOP",
        "Data Structures & Algorithms",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "System Design (LLD)",
        "Unit Testing",
        "Debugging",
        "Code Reviews",
        "Agile / Scrum",
      ],
    },
  },

  // ── Career / Experience Timeline ─────────────────────────
  experiences: [
    {
      position: "Software Engineer",
      company: "Technoviax Technology Pvt. Ltd.",
      period: "Jul 2026 - Present",
      location: "Delhi, India (Remote)",
      description:
        "Developing Spring Boot APIs and microservices for SurveyMaster, an insurance platform serving 50+ clients. Building OCR workflows, React/Angular modules, and database integrations. Coordinating 4–5 interns and supporting production debugging, testing, and deployments.",
    },

    {
      position: "Software Engineering Intern",
      company: "ACT Global India Pvt. Ltd.",
      period: "Jun 2025 - 30 Jun 2026",
      location: "Delhi, India",
      description:
        "Completed a 13-month internship developing Java/Spring Boot APIs, microservices, and React/Angular modules. Built 25+ application pages, implemented OCR document processing, and contributed to enterprise, government, and insurance projects.",
    },

    {
      position: "B.E. Computer Science & Engineering",
      company: "University College of Engineering, Villupuram",
      period: "2022 - 2026",
      location: "Villupuram, Tamil Nadu, India",
      description:
        "Graduated with a Bachelor of Engineering in Computer Science and Engineering from Anna University with a CGPA of 8.2/10 and no backlogs. Focused on software development, data structures and algorithms, databases, cloud computing, and artificial intelligence while developing real-world applications.",
    },

    {
      position: "Started Programming Journey",
      company: "Self-Learning",
      period: "2021 - Present",
      description:
        "Started learning programming with Java and Python, building a foundation in object-oriented programming, data structures, algorithms, and web development. Continued developing practical full-stack applications and exploring backend engineering, microservices, cloud technologies, and AI-powered solutions.",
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
