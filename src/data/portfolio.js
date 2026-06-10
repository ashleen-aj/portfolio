export const personalInfo = {
  name: "Ashleen AJ",
  title: "Student / Aspiring Web Developer",
  intro:
    "I craft clean, responsive web experiences and love turning ideas into real-world applications. Currently focused on frontend development and building projects that make an impact.",
  email: "ashleen.aj@email.com",
  github: "https://github.com/ashleenaj",
  linkedin: "https://www.linkedin.com/in/ashleen-a-j-0940a3373",
  workspaceImage: "images/workspace-hero.jpg",
  workspaceImageAlt:
    "Professional developer workspace with laptop, monitor, and clean desk setup",
  demoLinks: {
    portfolio: "https://ashleenaj.github.io/student-portfolio/",
    returnSystem: "https://ashleenaj.github.io/return-refund-management-system/",
  },
  roles: [
    "Student",
    "Aspiring Web Developer",
    "Frontend Enthusiast",
    "Problem Solver",
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const aboutContent = {
  summary:
    "I am a motivated student passionate about web development and modern technologies. I enjoy building user-friendly applications, solving real-world problems, and continuously improving my technical skills through projects and hands-on learning.",
  cards: [
    {
      title: "Who I Am",
      description:
        "A dedicated learner with a strong interest in creating intuitive digital experiences and writing clean, maintainable code.",
    },
    {
      title: "Education",
      description:
        "Pursuing my degree in Computer Science with a focus on software development, web technologies, and database systems.",
    },
    {
      title: "Career Goals",
      description:
        "Seeking internship opportunities to grow as a full-stack developer and contribute to meaningful products in a collaborative team environment.",
    },
    {
      title: "Tech Interests",
      description:
        "Passionate about React, modern JavaScript, responsive UI design, and exploring how technology can solve everyday challenges.",
    },
  ],
};

export const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", icon: "html", level: 90 },
      { name: "CSS", icon: "css", level: 88 },
      { name: "JavaScript", icon: "javascript", level: 85 },
      { name: "React", icon: "react", level: 82 },
    ],
  },
  {
    category: "Programming & Databases",
    skills: [
      { name: "C", icon: "c", level: 75 },
      { name: "Python", icon: "python", level: 78 },
      { name: "DBMS", icon: "database", level: 72 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "GitHub", icon: "github", level: 85 },
      { name: "VS Code", icon: "vscode", level: 90 },
    ],
  },
  {
    category: "Other Skills",
    skills: [
      { name: "Responsive Design", icon: "responsive", level: 88 },
      { name: "Problem Solving", icon: "problem", level: 90 },
      { name: "Problem Analyser", icon: "analyse", level: 85 },
      { name: "Real World Impact", icon: "impact", level: 87 },
    ],
  },
];

export const certifications = [
  {
    title: "Introduction to HTML",
    issuer: "Simplilearn",
    date: "2025",
    description:
      "Enhanced understanding of fundamental web development concepts, including HTML structure, elements, tags, and best practices for building responsive web pages.",
    linkedin:
      "https://www.linkedin.com/posts/ashleen-a-j-0940a3373_certificate-ugcPost-7380625642024800256-wiSA/",
  },
  {
    title: "Introduction to Open Source",
    issuer: "IBM",
    date: "2025",
    description:
      "Gained valuable insights into open source collaboration, community contribution, and problem-solving approaches used in modern software development.",
    linkedin:
      "https://www.linkedin.com/posts/ashleen-a-j-0940a3373_datascience-ibm-certification-share-7377708801514291201-C5Ra/",
  },
  {
    title: "Data Science Tools",
    issuer: "IBM",
    date: "2025",
    description:
      "Learned the practical toolkit of a data scientist, building skills to work more efficiently and become industry-ready with essential data science technologies.",
    linkedin:
      "https://www.linkedin.com/posts/ashleen-a-j-0940a3373_certification-learning-professionalgrowth-share-7377702188061532161-aeDs/",
  },
  {
    title: "Data Science Methodology",
    issuer: "IBM",
    date: "2025",
    description:
      "Strengthened foundation in structured problem-solving and data-driven decision-making through proven data science methodology frameworks.",
    linkedin:
      "https://www.linkedin.com/posts/ashleen-a-j-0940a3373_thrilled-to-have-earned-the-data-science-share-7370506302483222529-UP3e/",
  },
  {
    title: "Data Science 101",
    issuer: "IBM",
    date: "2025",
    description:
      "Completed foundational training in data science concepts, building a strong base for continued learning and growth in the field.",
    linkedin:
      "https://www.linkedin.com/posts/ashleen-a-j-0940a3373_im-pleased-to-announce-that-ive-successfully-share-7359549405902897152-DRKM/",
  },
];

export const projects = [
  {
    id: 1,
    name: "Return and Management System",
    description:
      "A web-based application that streamlines the process of handling product returns and refund requests, enabling customers to track request status in real time.",
    technologies: ["React", "Django", "JavaScript"],
    category: "web-app",
    featured: true,
    github: "https://github.com/ashleenaj/return-refund-management-system",
    liveDemo: "https://ashleenaj.github.io/return-refund-management-system/",
    image: "projects/return-system.svg",
  },
  {
    id: 2,
    name: "Portfolio Website",
    description:
      "A modern and responsive personal portfolio website showcasing my skills, projects, certifications, and contact information with an interactive and professional user interface.",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    category: "portfolio",
    featured: false,
    github: "https://github.com/ashleenaj/student-portfolio",
    liveDemo: "https://ashleenaj.github.io/student-portfolio/",
    image: "projects/portfolio.svg",
  },
];

export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web-app", label: "Web App" },
  { id: "portfolio", label: "Portfolio" },
];

export const footerLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
