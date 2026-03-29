import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Sahir",
  lastName: "Box",
  name: `Sk Sahir Box`,
  role: "Frontend Software Engineer",
  avatar: "/images/avatar.jpeg",
  email: "sksahirbox4@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Bengali", "Hindi"],
};

const newsletter: Newsletter = {
  display: false,
  title: undefined,
  description: undefined
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/sahir999",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/sk-sahir-box-3b611a228",
    essential: true,
  },
  {
    name: "LeetCode",
    icon: "leetcode",
    link: "https://leetcode.com/u/Sahir2003",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:sksahirbox4@gmail.com`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `Sahir's Portfolio`,
  description: `Frontend Software Engineer specializing in React.js, Next.js, and scalable web applications`,
  headline: <>Building scalable and modern web applications</>,
  featured: {
    display: false,
    title: undefined,
    href: ""
  },
  subline: (
    <>
      I'm Sahir, a Frontend Software Engineer with 1+ years of experience building scalable web applications using <strong>React.js</strong>, <strong>Next.js</strong>, and <strong>TypeScript</strong>.
      <br /> I focus on performance, clean architecture, and great user experience.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Frontend Software Engineer with 1+ years of experience developing responsive and scalable web applications.
        Experienced in React.js, Next.js, and modern JavaScript ecosystem with strong focus on performance,
        reusable components, and clean architecture.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Web Spiders (India) Pvt. Ltd.",
        timeframe: "April 2024 – Present",
        role: "Software Engineer",
        achievements: [
          <>Developed 6+ scalable web applications serving 10,000+ users.</>,
          <>Built reusable component architecture reducing development time by 30%.</>,
          <>Integrated REST APIs and optimized state management using Zustand.</>,
          <>Collaborated with cross-functional teams to deliver features on time.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "University Institute of Technology, Burdwan University",
        description: <>B.E. in Electronics & Communication Engineering (CGPA: 8.26)</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Frontend Development",
        description: <>Building responsive and scalable UI using modern frameworks.</>,
        tags: [
          { name: "React.js", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
        ],
        images: [],
      },
      {
        title: "State Management & APIs",
        description: <>Efficient state handling and API integration.</>,
        tags: [
          { name: "Zustand", icon: "zustand" },
          { name: "Redux", icon: "redux" },
          { name: "TanStack Query", icon: "reactquery" },
          { name: "REST APIs", icon: "api" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
