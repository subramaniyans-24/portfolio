export const profile = {
  name: "Subramaniyan S",
  initials: "SS",
  title: "Aspiring AI/ML Engineer | Python Developer | CSE (AI & ML) Student",
  location: "Tamil Nadu, India",
  email: "subadhari@gmail.com",
  phone: "+91 9344037822",
  linkedin: "https://www.linkedin.com/in/subramaniyan-s",
  github: "https://github.com/subramaniyans-24",
  resumePath: "/resume.pdf",
  goal:
    "To become an AI/ML Engineer and develop intelligent, practical technology solutions that solve real-world problems.",
};

export const typingRoles = [
  "AI/ML Engineer",
  "Python Developer",
  "Machine Learning Enthusiast",
  "Problem Solver",
];

export const about = {
  intro:
    "I'm a final-year Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Sethu Institute of Technology. I enjoy exploring AI technologies, developing software solutions, and building practical projects that address real-world challenges. My interests include machine learning, computer vision, generative AI, and intelligent applications.",
  facts: [
    { label: "Education", value: "B.E. CSE (AI & ML)" },
    { label: "CGPA", value: "8.165 / 10" },
    { label: "Institution", value: "Sethu Institute of Technology" },
    { label: "Graduation", value: "2027" },
    { label: "Location", value: "Tamil Nadu, India" },
  ],
};

export const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "Java", "SQL"],
  },
  {
    category: "AI / Machine Learning",
    skills: [
      "Machine Learning",
      "Deep Learning Fundamentals",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "OpenCV",
    ],
  },
  {
    category: "Data",
    skills: ["NumPy", "Pandas"],
  },
  {
    category: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Arduino IDE",
      "Tinkercad",
      "Figma",
      "Canva",
    ],
  },
  {
    category: "Other Interests",
    skills: [
      "Computer Vision",
      "Natural Language Processing",
      "Generative AI",
      "Data Analytics",
      "Internet of Things",
    ],
  },
];

export const projects = [
  {
    id: "civicfix",
    featured: true,
    title: "CivicFix",
    subtitle: "Smart Civic Issue Reporting and Management System",
    status: "In Development — Main Final-Year Project",
    description:
      "A software-based civic issue reporting and management platform designed to help citizens report public infrastructure problems and support organized complaint tracking.",
    // NOTE: edit the `done` flags below yourself — only you know which
    // objectives are actually working right now. Everything defaults to
    // "planned" so the site never overstates progress on your behalf.
    objectives: [
      { text: "Citizen complaint reporting", done: false },
      { text: "Civic issue classification", done: false },
      { text: "Duplicate complaint detection", done: false },
      { text: "Priority-based complaint management", done: false },
      { text: "Complaint tracking", done: false },
      { text: "Tamil-English multilingual support", done: false },
      { text: "Image-based issue assessment", done: false },
      { text: "Resolution verification", done: false },
    ],
    tech: ["Python", "Flask", "Machine Learning", "HTML", "CSS", "SQLite"],
    github: "https://github.com/subramaniyans-24",
  },
  {
    id: "credit-scoring",
    title: "Credit Scoring Model",
    description:
      "A machine learning project that predicts creditworthiness using financial data and classification techniques.",
    tech: ["Python", "Pandas", "Scikit-learn"],
    github: "https://github.com/subramaniyans-24",
  },
  {
    id: "emotion-recognition",
    title: "Emotion Recognition Using Machine Learning",
    description:
      "A computer vision project that recognizes human facial emotions using machine learning and deep learning techniques.",
    tech: ["Python", "OpenCV", "TensorFlow", "Keras"],
    github: "https://github.com/subramaniyans-24",
  },
  {
    id: "handwritten-recognition",
    title: "Handwritten Character Recognition",
    description:
      "A machine learning project that identifies and classifies handwritten characters using image-processing and deep-learning concepts.",
    tech: ["Python", "Machine Learning", "Deep Learning"],
    github: "https://github.com/subramaniyans-24",
  },
  {
    id: "iot-pump",
    title: "IoT-Driven Automatic Pump Activation & Leakage Detection",
    description:
      "A smart water-management prototype featuring automatic pump control, leakage detection, and real-time alerts.",
    tech: ["Arduino UNO", "ESP32", "Embedded C", "Water-Level Sensor", "Flow Sensor"],
    github: "https://github.com/subramaniyans-24",
  },
  {
    id: "iot-air-quality",
    title: "IoT-Based Air Quality Monitoring System",
    description:
      "An IoT-based system for environmental monitoring with real-time air-quality tracking and alerts.",
    tech: ["ESP32", "MQ-135", "DHT11", "Arduino IDE", "Embedded C"],
    github: "https://github.com/subramaniyans-24",
  },
];

export const certifications = [
  {
    title: "e-Yantra Lab Setup Initiative (eLSI) — Project-Based Robotic Training (IoT Level)",
    issuer: "IIT Bombay",
  },
  {
    title: "Human Computer Interaction",
    issuer: "NPTEL — Elite + Gold Certification",
  },
  {
    title: "Introduction to Industry 4.0 and Internet of Things",
    issuer: "NPTEL — Elite Certification",
  },
  {
    title: "National-Level Workshop on Automotive AI",
    issuer: "National Institute of Technology (NIT)",
  },
  {
    title: "Agentic AI Accelerator: From Chatbots to Multi-Agent Systems",
    issuer: "College Programme",
  },
];

export const experience = {
  role: "Machine Learning Project Experience",
  org: "CodeAlpha",
  points: [
    "Worked on a Credit Scoring Model, Emotion Recognition, and Handwritten Character Recognition.",
    "Gained practical exposure to machine learning workflows, Python programming, and GitHub-based project management.",
  ],
};

export const activities = [
  "Participated in an inter-college hackathon at Sethu Institute of Technology, Virudhunagar.",
];

export const education = [
  {
    period: "2023 – 2027",
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    institution: "Sethu Institute of Technology",
    detail: "CGPA: 8.165 / 10",
  },
  {
    period: "2022 – 2023",
    degree: "Higher Secondary",
    institution: "Kendriya Vidyalaya",
    detail: "63%",
  },
  {
    period: "2020 – 2021",
    degree: "Secondary School",
    institution: "Kendriya Vidyalaya",
    detail: "79%",
  },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
