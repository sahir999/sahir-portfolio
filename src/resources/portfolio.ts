/**
 * Portfolio content, sourced from the CV (Sk_Sahir_Box_CV.pdf).
 * Plain data only, so it can be used from both server and client components.
 */

export const profile = {
  name: "Sk Sahir Box",
  shortName: "Sahir Box",
  role: "Application Developer",
  roleDetail: "Android & iOS",
  location: "Kolkata, West Bengal, India",
  email: "sksahirbox4@gmail.com",
  cv: "/Sk_Sahir_Box_CV.pdf",
  calendar: "https://cal.com/sk-sahir-box",
  photo: "/images/sahir.jpg",
  headline: ["Real-time mobile apps", "for events of 100,000 people."],
  summary:
    "React Native developer with 1.9+ years of experience building and maintaining cross-platform Android and iOS apps. I work across React Native, React.js, Next.js, TypeScript, Redux Toolkit, Firebase and REST integrations, with a focus on AI-enabled event features, real-time networking, offline sync and performance.",
  languages: ["English", "Bengali", "Hindi"],
};

export const stats = [
  { value: 1.7, decimals: 1, suffix: "+", label: "Years building mobile apps" },
  { value: 12, decimals: 0, suffix: "", label: "Event apps worked on" },
  { value: 100, decimals: 0, suffix: "K", label: "Attendees at the largest event" },
  { value: 800, decimals: 0, prefix: "~", suffix: " ms", label: "Push-triggered data sync" },
];

export const heroChips = [
  { icon: "react", text: "React Native" },
  { icon: "sparkles", text: "AI event copilot" },
  { icon: "users", text: "100K attendees" },
];

export const techMarquee = [
  { icon: "react", name: "React Native" },
  { icon: "typescript", name: "TypeScript" },
  { icon: "javascript", name: "JavaScript" },
  { icon: "redux", name: "Redux Toolkit" },
  { icon: "firebase", name: "Firebase" },
  { icon: "nextjs", name: "Next.js" },
  { icon: "android", name: "Android" },
  { icon: "ios", name: "iOS" },
  { icon: "axios", name: "Axios" },
  { icon: "androidstudio", name: "Android Studio" },
  { icon: "xcode", name: "Xcode" },
  { icon: "postman", name: "Postman" },
  { icon: "git", name: "Git" },
  { icon: "gitlab", name: "GitLab" },
  { icon: "googleplay", name: "Google Play" },
];

export const experience = [
  {
    company: "Web Spiders (India) Pvt. Ltd.",
    role: "Application Developer",
    location: "Kolkata, India",
    period: "Apr 2025 – Present",
    points: [
      "Develop cross-platform mobile applications with React Native and TypeScript for Android and iOS.",
      "Build reusable components and scalable modules with React Hooks, Redux Toolkit and React Navigation.",
      "Integrate REST APIs through Axios, with authentication interceptors, token refresh and request retries.",
      "Implement Firebase Authentication, Firestore, Cloud Messaging, Analytics and Crashlytics.",
      "Ship real-time features: 1:1 chat, push notifications, social interactions and attendee networking.",
      "Implement offline caching, version-based synchronization and optimized loading for better performance.",
      "Manage Android and iOS builds, signing, keystores, provisioning profiles and store releases.",
    ],
    tags: ["React Native", "TypeScript", "Redux Toolkit", "Firebase", "Axios"],
  },
];

export const skills = [
  {
    title: "Languages",
    icon: "code",
    wide: false,
    items: ["JavaScript (ES6+)", "TypeScript"],
  },
  {
    title: "Frontend & Mobile",
    icon: "mobile",
    wide: true,
    items: ["React Native", "React.js", "Next.js", "Android", "iOS", "React Navigation"],
  },
  {
    title: "State Management",
    icon: "layers",
    wide: false,
    items: ["Redux Toolkit", "Redux Persist", "Context API", "Zustand"],
  },
  {
    title: "API & Networking",
    icon: "api",
    wide: false,
    items: ["REST APIs", "Axios", "JSON", "Request Interceptors"],
  },
  {
    title: "Backend & Cloud",
    icon: "cloud",
    wide: false,
    items: [
      "Firebase Authentication",
      "Firestore",
      "Cloud Messaging (FCM)",
      "Cloud Functions",
      "Cloud Storage",
    ],
  },
  {
    title: "AI Features",
    icon: "sparkles",
    wide: false,
    items: ["AI attendee/speaker matching", "AI event chatbot integration"],
  },
  {
    title: "Storage & Native",
    icon: "database",
    wide: true,
    items: [
      "AsyncStorage",
      "Offline caching",
      "Data synchronization",
      "Vision Camera",
      "Image Picker",
      "WebView",
      "PDF Viewer",
      "Video",
      "Reanimated",
    ],
  },
  {
    title: "Tools & Deployment",
    icon: "tools",
    wide: false,
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Postman",
      "Android Studio",
      "Xcode",
      "Google Play Console",
      "App Store Connect",
    ],
  },
];

export const featuredProject = {
  name: "e2m.live",
  kind: "Enterprise event app platform",
  stack: "React Native · TypeScript · Android & iOS · Firebase · Redux Toolkit",
  summary:
    "Contributed to the React Native frontend across 12 event apps, supporting events averaging 10,000 attendees, including one with 100,000 attendees.",
  link: "https://e2m.live",
  caseStudy: "/work/e2m-live",
  features: [
    {
      icon: "calendar",
      title: "Event essentials",
      text: "Agendas, session details, speaker, sponsor and exhibitor info, attendee directories, search, filters and bookmarks.",
    },
    {
      icon: "chat",
      title: "Real-time networking",
      text: "1:1 chat, meeting requests, social wall, photo wall and Q&A on Firestore and Cloud Functions.",
    },
    {
      icon: "sparkles",
      title: "AI-assisted matching",
      text: "Attendee and speaker discovery that matches people from onboarding answers and shared interests.",
    },
    {
      icon: "bolt",
      title: "Silent-push sync",
      text: "Push-triggered data sync refreshes list and detail screens, typically within 800 ms of receipt.",
    },
    {
      icon: "bell",
      title: "Notifications",
      text: "Firebase Cloud Messaging, push notifications and an in-app inbox with read/unread status.",
    },
    {
      icon: "bot",
      title: "Ask E2M chatbot",
      text: "An AI-powered chatbot that answers attendee questions using the event's own information.",
    },
  ],
};

export const otherProjects = [
  {
    title: "Gecko",
    kind: "AI Recruitment Agent Platform",
    year: "2025",
    summary:
      "AI recruitment platform automating phone interviews for 500+ candidates monthly, reducing screening time by 60%.",
    tags: ["React.js", "Next.js", "TypeScript", "Zustand", "TanStack Query"],
    href: "/work/gecko",
  },
  {
    title: "IPI Singapore",
    kind: "Innovation Partner for Impact",
    year: "2026",
    summary:
      "Dynamic enterprise website built with Next.js and Drupal CMS for scalable content and SEO-first delivery.",
    tags: ["Next.js", "Drupal CMS", "TypeScript", "TanStack Query"],
    href: "/work/ipi-singapore",
  },
];

export const education = [
  {
    icon: "school",
    title: "B.E. in Electronics & Communication Engineering",
    place: "University Institute of Technology, Burdwan University",
    meta: "2020 – 2024 · CGPA 8.26",
  },
  {
    icon: "cert",
    title: "App Development Training",
    place: "EjobIndia",
    meta: "React Native, React, JavaScript, TypeScript, Redux, Context API, Hooks, React Navigation",
  },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/sahir999", icon: "github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/sk-sahir-box-3b611a228", icon: "linkedin" },
  { name: "LeetCode", href: "https://leetcode.com/u/Sahir2003", icon: "leetcode" },
  { name: "Email", href: "mailto:sksahirbox4@gmail.com", icon: "email" },
];

export const navLinks = [
  { href: "/#about", label: "About", id: "about" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#skills", label: "Skills", id: "skills" },
  { href: "/#contact", label: "Contact", id: "contact" },
];
