import { User, Briefcase, Coffee, Award, Github, Linkedin, Twitter } from 'lucide-react'

export const navbarData = {
    logo: {
        text: 'BUGRA',
        start: '<',
        end: '/>',
    },
    links: [
        { label: 'About', href: '#about' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Tech', href: '#tech' },
        { label: 'Contact', href: '#contact' },
    ],
    cta: {
        label: "Let's Talk",
        href: '#contact',
    },
}

export const heroData = {
    greeting: "Hello, I'm",
    name: "Bugra Akdemir",
    role: "Mobile & Backend Developer",
    description: "I build mobile and backend systems with a focus on performance, clean structure, and real product logic. Currently developing scalable applications and backend services.",
    actions: {
        primary: { label: "Let's Talk", href: "#contact" },
        secondary: { label: "View Projects", href: "#projects" },
    },
    codeSnippet: `const developer = {
  name: "Bugra Akdemir",
  stack: ["Kotlin", "Flutter",
          "Go", "PHP",
          "C#", "React"],
  focus: "Product Development",
  coffee: Infinity
};`,
}

export const aboutData = {
    title: "Focused on building",
    titleHighlight: "real-world applications",
    description: [
        "I'm a developer actively building mobile and backend systems. I enjoy designing authentication systems, APIs, and scalable application structures.",
        "Most of my work revolves around Kotlin-based Android apps, Flutter for cross-platform development, Go & PHP backend services, and practical system architecture.",
    ],
    stats: [
        { icon: <Briefcase size={20} />, value: '10+', label: 'Completed Projects' },
        { icon: <Coffee size={20} />, value: '∞', label: 'Late Night Coding' },
        { icon: <User size={20} />, value: '1+', label: 'Active Product' },
        { icon: <Award size={20} />, value: 'Ongoing', label: 'Continuous Improvement' },
    ],
}

export const projectsData = [
    {
        title: 'HizmetSepetim',
        description: 'Service marketplace application with JWT authentication, admin panel, notification system, and Go-based statistics API.',
        tags: ['Kotlin', 'Flutter', 'Go', 'PHP', 'MySQL'],
        image: 'linear-gradient(135deg, #0f2027, #203a43)',
        live: '#',
        github: '#',
    },
    {
        title: 'Veresiye Takip Sistemi',
        description: 'Desktop debt tracking system built with C# Windows Forms and SQLite including filtering, calculations, and customer management.',
        tags: ['C#', 'SQLite', 'Windows Forms'],
        image: 'linear-gradient(135deg, #141e30, #243b55)',
        live: '#',
        github: '#',
    },
    {
        title: 'Developer Portfolio',
        description: 'Responsive dark-themed portfolio built with React and TypeScript focused on clean UI and smooth transitions.',
        tags: ['React', 'TypeScript', 'CSS'],
        image: 'linear-gradient(135deg, #000000, #1f1f1f)',
        live: '#',
        github: '#',
    },
    {
        title: 'Automation Scripts',
        description: 'Background automation scripts built with Python for system-level and task-based workflows.',
        tags: ['Python', 'Linux'],
        image: 'linear-gradient(135deg, #0d1117, #161b22)',
        live: '#',
        github: '#',
    },
]

export const experienceData = [
    {
        role: 'Independent Developer',
        company: 'Personal Projects',
        period: '2026 — Present',
        description: 'Developing and maintaining mobile applications, backend APIs, authentication systems, and database structures independently.',
        tags: ['Kotlin', 'Flutter', 'Go', 'PHP', 'MySQL', 'JWT', 'REST APIs', 'Android', 'Linux', 'Git', 'GitHub', 'Python', 'Windows Forms', 'C#', 'React', 'TypeScript', 'CSS'],
    },
    {
        role: 'Backend & Mobile Developer',
        company: 'Self-Driven Development',
        period: '2022 — 2023',
        description: 'Focused on REST API development, database architecture, and mobile app logic using modern frameworks.',
        tags: ['MySQL', 'JWT', 'REST APIs', 'Android'],
    },
    {
        role: 'Frontend & Desktop Developer',
        company: 'Project-Based Work',
        period: '2021 — 2022',
        description: 'Built responsive web interfaces and Windows desktop applications while improving system-level understanding.',
        tags: ['React', 'C#', 'HTML/CSS'],
    },
    {
        role: 'Junior Developer',
        company: 'Learning Phase',
        period: '2020 — 2021',
        description: 'Focused on foundational programming, Linux systems, and full-stack basics through hands-on projects.',
        tags: ['JavaScript', 'PHP', 'Linux'],
    },
]

export const techStackData = [
    {
        name: 'Mobile Development',
        skills: [
            { name: 'Kotlin', level: 85 },
            { name: 'Jetpack Compose', level: 75 },
            { name: 'Flutter', level: 80 },
        ],
    },
    {
        name: 'Backend Development',
        skills: [
            { name: 'Go', level: 75 },
            { name: 'PHP', level: 80 },
            { name: 'MySQL', level: 85 },
            { name: 'REST APIs', level: 90 },
        ],
    },
    {
        name: 'Frontend & Systems',
        skills: [
            { name: 'React', level: 75 },
            { name: 'TypeScript', level: 70 },
            { name: 'C#', level: 80 },
            { name: 'Linux', level: 85 },
            { name: 'Git', level: 85 },
        ],
    },
]

export const contactData = {
    email: 'bugra.akdemir.dev@gmail.com',
    location: 'Turkey',
    socials: [
        { icon: <Github size={20} />, href: '#', label: 'GitHub' },
        { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
        { icon: <Twitter size={20} />, href: '#', label: 'Twitter' },
    ],
}

export const footerData = {
    copyright: `© ${new Date().getFullYear()} Bugra Akdemir.`,
    credit: 'Built with persistence.',
    links: [
        { label: 'About', href: '#about' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' },
    ],
}
