export const profileData: ProfileData = {
  personal: {
    firstName: "Sam",
    lastName: "Garbouz",
    title: "Computer Science Student",
    subtitle: "First-year student at ESISA passionate about programming and technology",
    email: "garbouzsam3@gmail.com",
    phone: "+212 675869659",
    location: "Fes, Morocco",
    avatar: "/avatar.svg"
  },

  stats: [
    { label: "Projects Completed", value: "3+" },
    { label: "Technologies Learned", value: "6+" },
    { label: "Certifications", value: "0" },
    { label: "Year of Study", value: "1" }
  ],

  technicalSkills: [
    {
      category: "Programming",
      skills: [
        { name: "C", icon: "Code" },
        { name: "Python", icon: "Code2" },
        { name: "Java", icon: "Coffee" }
      ]
    },
    {
      category: "Web Development",
      skills: [
        { name: "HTML", icon: "Globe" },
        { name: "CSS", icon: "Palette" },
        { name: "JavaScript", icon: "Code" }
      ]
    },
    {
      category: "Tools",
      skills: [
        { name: "Git", icon: "GitBranch" },
        { name: "GitHub", icon: "Github" },
        { name: "Linux", icon: "Terminal" }
      ]
    }
  ],

  softSkills: [
    {
      name: "Problem Solving",
      description: "Enjoy solving programming challenges and logical problems.",
      icon: "Lightbulb"
    },
    {
      name: "Curiosity",
      description: "Always learning new technologies and programming concepts.",
      icon: "Search"
    },
    {
      name: "Teamwork",
      description: "Able to collaborate with classmates on group projects.",
      icon: "Users"
    }
  ],

  education: [
    {
      period: "2025 - Present",
      degree: "Engineering Program",
      field: "Computer Science",
      institution: "ESISA - École Supérieure d'Ingénierie en Sciences Appliquées",
      institutionLink: "https://www.esisa.ac.ma/",
      description: "First-year engineering student learning programming, algorithms, and computer science fundamentals."
    }
  ],

  projects: [
    {
      title: "Student Portfolio Website",
      description: "Personal website to present my projects and skills.",
      link: "https://github.com/Sam-garbouz/Portfolio",
      tags: ["Astro", "TypeScript", "Vercel"]
    },
    {
      title: "Simple Calculator",
      description: "Basic calculator program created to practice programming logic.",
      link: "https://github.com/Sam-garbouz/calculator",
      tags: ["Python"]
    },
    {
      title: "To-Do List App",
      description: "Simple task manager to practice JavaScript and DOM manipulation.",
      link: "https://github.com/Sam-garbouz/todo-app",
      tags: ["JavaScript", "HTML", "CSS"]
    }
  ],

  socialLinks: [
    {
      platform: "GitHub",
      url: "https://github.com/Sam-garbouz",
      icon: "Github"
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/sam-garbouz",
      icon: "Linkedin"
    },
    {
      platform: "Email",
      url: "mailto:garbouzsam3@gmail.com",
      icon: "Mail"
    }
  ]
};

// Generate nav items based on available data
export const navItems = [
  { name: "About", href: "#about", icon: "User" },
  { name: "Skills", href: "#skills", icon: "Code" },
  { name: "Education", href: "#education", icon: "GraduationCap" },
  ...(profileData.certifications && profileData.certifications.length > 0 ? [{ name: "Certifications", href: "#certifications", icon: "Award" }] : []),
  { name: "Projects", href: "#projects", icon: "FolderOpen" },
  { name: "Contact", href: "#contact", icon: "Mail" }
];