import { About, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Sahir",
  lastName: "Box",
  name: `Sk Sahir Box`,
  role: "Application Developer",
  avatar: "/images/sahir.jpg",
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
  title: `Sk Sahir Box – Application Developer`,
  description: `Application Developer specializing in React Native and cross-platform Android and iOS apps, using TypeScript, Redux Toolkit and Firebase. Experienced in real-time chat, offline sync and AI-powered event features.`,
  headline: <>Real-time mobile apps for events of 100,000 people</>,
  featured: {
    display: false,
    title: undefined,
    href: ""
  },
  subline: (
    <>
      I'm Sahir, a React Native developer with 1.9+ years of experience building cross-platform Android and iOS apps with <strong>TypeScript</strong>, <strong>Redux Toolkit</strong> and <strong>Firebase</strong>.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: false,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com/sk-sahir-box",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        React Native developer with 1.9+ years of experience building and maintaining cross-platform Android and iOS applications.
        Skilled in React Native, React.js, Next.js, TypeScript, Redux Toolkit, Firebase and REST API integration, with experience in
        AI-enabled event features, real-time networking, offline data synchronization and mobile performance optimization.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Web Spiders (India) Pvt. Ltd.",
        timeframe: "Apr 2025 – Present",
        role: "Application Developer",
        achievements: [
          <>Develop cross-platform mobile apps with React Native and TypeScript for Android and iOS.</>,
          <>Build reusable components and scalable modules with React Hooks, Redux Toolkit and React Navigation.</>,
          <>Integrate REST APIs with Axios, including auth interceptors, token refresh and request retries.</>,
          <>Implement Firebase Authentication, Firestore, Cloud Messaging, Analytics and Crashlytics.</>,
          <>Ship real-time features: 1:1 chat, push notifications, social interactions and attendee networking.</>,
          <>Implement offline caching, version-based synchronization and optimized loading.</>,
          <>Manage Android/iOS builds, signing, keystores, provisioning profiles and releases.</>,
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
        title: "Mobile & Frontend",
        description: <>Cross-platform apps for Android and iOS.</>,
        tags: [
          { name: "React Native", icon: "react" },
          { name: "React.js", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "TypeScript", icon: "typescript" },
        ],
        images: [],
      },
      {
        title: "State, APIs & Cloud",
        description: <>State management, networking and Firebase services.</>,
        tags: [
          { name: "Redux Toolkit", icon: "redux" },
          { name: "Zustand", icon: "zustand" },
          { name: "REST APIs", icon: "api" },
          { name: "Firebase", icon: "firebase" },
        ],
        images: [],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Mobile and web projects by ${person.name}`,
};

export { person, social, newsletter, home, about, work };
