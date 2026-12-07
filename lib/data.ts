export type SectionId =
  | "home"
  | "about"
  | "services"
  | "skills"
  | "projects"
  | "why"
  | "contact";

export const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "why", label: "Why Me" },
  { id: "contact", label: "Contact" },
];

export const EMAIL = "mushrifa09999@gmail.com";
export const GITHUB_URL = "https://github.com/Mushrifa99";
export const LINKEDIN_URL = "https://www.linkedin.com/in/fathima-mushrifa99";
export const FIVERR_URL = "https://www.fiverr.com/users/mushrifa99";

export const ABOUT_INFO = [
  { label: "Education", value: "HND in Computer Science (current)" },
  { label: "Qualification", value: "Diploma in Software Engineering" },
  { label: "Focus", value: "Web & App Development" },
  { label: "Location", value: "Sri Lanka" },
];

export const SERVICES = [
  {
    icon: "fas fa-code",
    title: "Web Development",
    text: "Responsive and modern websites using HTML, CSS, JavaScript and modern frameworks.",
  },
  {
    icon: "fas fa-layer-group",
    title: "Full Stack Development",
    text: "Frontend and backend applications with databases, APIs and server-side functionality.",
  },
  {
    icon: "fas fa-mobile-screen-button",
    title: "App Development",
    text: "Application interfaces and software solutions designed for practical user experiences.",
  },
  {
    icon: "fas fa-pen-ruler",
    title: "UI/UX Design",
    text: "Clean interfaces, wireframes and modern user-focused digital experiences.",
  },
];

export const PROCESS = ["Plan", "Design", "Develop", "Test"];

export const SKILLS = [
  { icon: "fa-brands fa-html5", name: "HTML5", level: 90, note: "Semantic structure & accessible markup" },
  { icon: "fa-brands fa-css3-alt", name: "CSS3", level: 88, note: "Responsive layouts, animation & UI styling" },
  { icon: "fa-brands fa-js", name: "JavaScript", level: 82, note: "DOM, interactions, logic & APIs" },
  { icon: "fa-brands fa-java", name: "Java", level: 75, note: "Object-oriented programming & application logic" },
  { icon: "fa-solid fa-code", name: "C Programming", level: 72, note: "Programming fundamentals & problem solving" },
  { icon: "fa-brands fa-python", name: "Python", level: 76, note: "Programming, data handling & scripting" },
];

export const TECH_CLOUD = [
  "Node.js",
  "Next.js",
  "React.js",
  "Tailwind CSS",
  "MySQL",
  "MongoDB",
  "REST API",
  "Git",
  "GitHub",
  "Jira",
  "Figma",
  "Canva",
  "ER Diagram",
  "Flowchart",
  "UI/UX",
  "AI / ML",
];

export const PROJECTS = [
  {
    image: "/images/calculator.ui.png",
    alt: "Modern calculator UI project",
    badge: "UI / UX",
    title: "Modern Calculator UI",
    text: "A modern authentication interface concept with glowing fields, responsive cards and clean visual hierarchy.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    image: "/images/login-ui.jpg",
    alt: "Login and signup interface project",
    badge: "FRONTEND",
    title: "Login and signup interface project",
    text: "A polished profile component demonstrating responsive card layout, social actions and visual effects.",
    tags: ["HTML", "CSS", "Responsive"],
  },
  {
    image: "/images/ui-ux-showcase.png",
    alt: "Modern UI and UX showcase",
    badge: "SHOWCASE",
    title: "UI Design Showcase",
    text: "A visual study of forms, profile cards, spacing and modern interface presentation for web projects.",
    tags: ["UI Design", "CSS", "UX"],
  },
  {
    image: "/images/ai-ml-project.png",
    alt: "Artificial intelligence and machine learning project",
    badge: "AI / ML",
    title: "AI / ML Concept",
    text: "An academic concept demonstrating the relationship between software applications, data and intelligent systems.",
    tags: ["Python", "AI", "ML"],
  },
  {
    image: "/images/database-project.png",
    alt: "Database management project",
    badge: "DATABASE",
    title: "Database System",
    text: "A database-focused academic project covering data organization, relationships and structured database design.",
    tags: ["MySQL", "ER Diagram", "Database"],
  },
  {
    image: "/images/fullstack-project.png",
    alt: "Full stack development project",
    badge: "FULL STACK",
    title: "Full Stack Application",
    text: "A full-stack application concept combining frontend interface, backend logic, APIs and database functionality.",
    tags: ["React", "Node.js", "MongoDB"],
  },
];

export const WHY_CARDS = [
  {
    icon: "fa-solid fa-code",
    title: "Clean Code",
    text: "I focus on readable, structured and maintainable code using logical project organization.",
  },
  {
    icon: "fa-solid fa-mobile-screen",
    title: "Responsive Design",
    text: "Interfaces are designed to work across desktop, tablet and mobile screen sizes.",
  },
  {
    icon: "fa-solid fa-palette",
    title: "UI / UX Focus",
    text: "I pay attention to spacing, visual hierarchy, usability, forms and interactive elements.",
  },
  {
    icon: "fa-solid fa-database",
    title: "Database Knowledge",
    text: "I understand relational and NoSQL database concepts and their role in applications.",
  },
  {
    icon: "fa-solid fa-diagram-project",
    title: "Software Engineering",
    text: "I use structured development practices, diagrams and SDLC concepts when planning software.",
  },
  {
    icon: "fa-solid fa-graduation-cap",
    title: "Continuous Learning",
    text: "I continuously practise new technologies and improve my development and problem-solving skills.",
  },
];

export const PERFORMANCE = [
  { title: "Frontend", text: "HTML • CSS • JS • React" },
  { title: "Backend", text: "Node.js • Java • Python • APIs" },
  { title: "Database", text: "MySQL • MongoDB" },
  { title: "Tools", text: "Git • GitHub • Jira • Figma" },
];

export const PROJECT_TYPES = [
  { value: "Web Development", label: "Web Development" },
  { value: "Full Stack Development", label: "Full Stack Development" },
  { value: "App Development", label: "App Development" },
  { value: "UI/UX Design", label: "UI / UX Design" },
  { value: "Academic Project", label: "Academic Project" },
  { value: "Software Engineering", label: "Software Engineering" },
  { value: "Other", label: "Other" },
];
