import telemetryImage from "@/assets/project-telemetry.jpg";
import labImage from "@/assets/project-lab.jpg";
import boardImage from "@/assets/project-board.jpg";
import philosopherImage from "@/assets/philosopher-ai.webp";
import AbsoluteCinema from "@/assets/AbsoluteCinema.png";
import miyukiImage from "@/assets/miyuki.png";
import profileImage from "@/assets/profile1.jpeg";
import resume from "@/assets/resume.pdf";
import heroBackground from "@/assets/AOT wallpaper.gif";

export interface SocialLink {
  label: string;
  href: string;
  type: "email" | "github" | "linkedin" | "twitter";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  categories: string[];
  href?: string;
  sourceHref?: string;
  featuredOrder?: number;
  width?: "w7" | "w5" | "w12";
  featuredStack?: string;
}

export interface TimelineItem {
  title: string;
  organization: string;
  location: string;
  period?: string;
  type: "Experience" | "Education";
  description: string;
}

export interface OpenSourceContribution {
  title: string;
  repoName: string;
  mergeStatus: string;
  description: string;
  contribution: string;
  technologies: string[];
  href: string;
  isDemo: boolean;
}

export interface BlogPost {
  title: string;
  platform: string;
  description: string;
  date: string;
  tags: string[];
  href: string;
}

export interface Article {
  title: string;
  description: string;
  date: string;
  category: string;
  href?: string;
  isDemo: boolean;
}

export interface PortfolioCopy {
  header: {
    menuButton: string;
    navigationLabel: string;
    links: { label: string; id: string }[];
  };
  hero: {
    resumeLabel: string;
    openSourceLabel: string;
    contactLabel: string;
    sectionLabel: string;
    profileImageAlt: string;
  };
  about: {
    title: string;
    interestsLabel: string;
  };
  timeline: {
    title: string;
    subtitle: string;
  };
  skills: {
    title: string;
    subtitle: string;
    githubActivityLabel: string;
    githubStatsAlt: string;
  };
  projects: {
    title: string;
    titleJapanese: string;
    subtitle: string;
    filterLabel: string;
    filters: { value: string; label: string }[];
    imageAltSuffix: string;
    viewProjectLabel: string;
    sourceLabel: string;
    allProjectsLabel: string;
  };
  openSource: {
    title: string;
    subtitle: string;
    viewAllLabel: string;
    viewPullRequestLabel: string;
    expandDetailsLabel: string;
    collapseDetailsLabel: string;
  };
  blogs: {
    title: string;
  };
  projectCard: {
    imageAltSuffix: string;
    viewProjectLabel: string;
    sourceLabel: string;
  };
  contact: {
    title: string;
    subtitle: string;
    responseTime: string;
    copyEmailLabel: string;
    copiedLabel: string;
    contactButtonLabel: string;
    form: {
      title: string;
      introduction: string;
      subject: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successMessage: string;
      sendingMessage: string;
      missingKeyMessage: string;
      errorMessage: string;
      idleMessage: string;
    };
  };
  footer: {
    rightsReserved: string;
    signOff: string;
  };
  articlesLabel: string;
  visitors: {
    label: string;
    loadingLabel: string;
    unavailableLabel: string;
  };
}

export interface PortfolioData {
  siteUrl: string;
  githubUsername: string;
  githubUrl: string;
  name: string;
  initials: string;
  role: string;
  status: string;
  location: string;
  email: string;
  resumeHref: string;
  profileImage: string;
  heroBackground: string;
  githubStatsUrl: string;
  githubStatsImageUrl: string;
  hero: {
    eyebrow: string;
    availability: string;
    headline: string[];
  };
  about: {
    lead: string;
    paragraphs: string[];
    interests: string[];
    details: { title: string; description: string }[];
  };
  socials: SocialLink[];
  skills: SkillGroup[];
  projects: Project[];
  openSource: OpenSourceContribution[];
  blogs: BlogPost[];
  articles: Article[];
  timeline: TimelineItem[];
  copy: PortfolioCopy;
  web3FormsAccessKey: string;
}

export const portfolio: PortfolioData = {
  siteUrl: "https://adarshpatil.runs-on.dev",
  githubUsername: "adarshpatil-07",
  githubUrl: "https://github.com/adarshpatil-07",
  name: "Adarsh Patil",
  initials: "AP",
  role: "CSE Undergrad | Full-Stack Developer | AI/ML Enthusiast",
  status: "Available for Internships & Freelance Work",
  location: "Nagpur, Maharashtra, India",
  email: "adarshpatil.tech07@gmail.com",
  resumeHref: resume,
  profileImage,
  heroBackground,
  githubStatsUrl: "https://gitshine.com/stats/adarshpatil-07",
  githubStatsImageUrl: "https://gitshine.com/card/adarshpatil-07?theme=dracula",

  hero: {
    eyebrow: "CSE Undergrad | Full-Stack Developer | AI/ML Enthusiast",
    availability: "Available for Internships & Freelance Work",
    headline: ["I build websites", "& explore AI through", "practical projects."],
  },

  about: {
    lead: "I'm Adarsh, a Computer Engineering student building full-stack products and AI tools, exploring AI agents, and contributing to open source.",
    paragraphs: [
      "I work primarily with React, TanStack Start, Tailwind CSS, Node.js, FastAPI, and Django, backed by PostgreSQL and MongoDB. For AI work, I use Python, LangChain, vector databases, and Streamlit. I enjoy taking an idea from the initial concept all the way to a deployed product.",
      "Beyond coding, I enjoy reading philosophy and literature, writing about technology and ideas, and playing chess. I also document what I learn and contribute to open source. Currently seeking internship opportunities to gain practical experience and grow as a developer.",
    ],
    interests: [
      "Full-stack development",
      "Computer architecture",
      "AI & machine learning",
      "Python & libraries",
      "Open source",
    ],
    details: [
      { title: "How I work", description: "From first idea to deployed product." },
      { title: "Also into", description: "AI agents and open source." },
      {
        title: "Off screen",
        description: "Philosophy, literature, chess, and writing about tech and ideas.",
      },
      { title: "Looking for", description: "An internship to gain practical experience." },
    ],
  },

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/adarshpatil-07",
      type: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/adarsh-patil-bb0335375/",
      type: "linkedin",
    },
    {
      label: "Email",
      href: "mailto:adarshpatil.tech07@gmail.com",
      type: "email",
    },
    {
      label: "X",
      href: "https://x.com/AdarshBuilds07",
      type: "twitter",
    },
  ],

  skills: [
    {
      title: "Languages",
      skills: ["Python", "TypeScript", "JavaScript", "SQL", "C/C++"],
    },
    {
      title: "Full stack",
      skills: [
        "React",
        "TanStack",
        "Tailwind CSS",
        "HTML/CSS",
        "Node.js",
        "Django",
        "FastAPI",
        "PostgreSQL",
        "MongoDB",
      ],
    },
    {
      title: "AI/ML",
      skills: [
        "NumPy",
        "Pandas",
        "scikit-learn",
        "Matplotlib",
        "TensorFlow",
        "LangChain",
        "Vector DB",
      ],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub Actions", "Docker", "Linux", "Vite", "Streamlit", "Figma", "Canva"],
    },
  ],

  projects: [
    {
      title: "Personal Portfolio Website",
      description:
    "A responsive portfolio showcasing my projects, technical skills, and growth as a Computer Engineering student through hands-on development.",
      image: telemetryImage,
      tags: ["TypeScript", "React 19", "Tailwind CSS", "Vite"],
      categories: ["Full Stack"],
      href: "https://adarshpatil.runs-on.dev/",
      sourceHref: "https://github.com/adarshpatil-07/adarshpatil-dev",
      featuredOrder: 6,
      width: "w12",
      featuredStack: "TypeScript, React 19, Tailwind CSS, Vite",
    },
    {
      title: "TensorFlow Computer Vision",
      description:
        "Built an image classification model using TensorFlow and Keras to classify 70,000 Fashion MNIST images across 10 apparel categories, covering data preprocessing, model training, evaluation, and prediction visualization.",
      image: labImage,
      tags: ["Python", "TensorFlow", "Keras", "NumPy", "Machine Learning"],
      categories: ["AI / ML"],
      sourceHref: "https://github.com/adarshpatil-07/tensorflow-computer-vision",
      featuredOrder: 5,
      featuredStack: "Python, TensorFlow, Keras, NumPy",
    },
    {
      title: "RAG Document Q&A Chatbot",
      description:
        "An AI document assistant that answers questions across multiple PDFs using RAG, vector embeddings, and Gemini, with contextual citations.",
      image: boardImage,
      tags: ["Python", "LangChain", "Gemini", "ChromaDB", "Streamlit", "RAG"],
      categories: ["AI / ML", "Full Stack", "Generative AI"],
      href: "https://adarsh-rag-chatbot.streamlit.app/",
      sourceHref:
        "https://github.com/adarshpatil-07/Datheon_Python_Generative_AI_LangChain_Internship",
      featuredOrder: 3,
      featuredStack: "Python, LangChain, Gemini, ChromaDB, Streamlit",
    },
    {
      title: "AbsoluteCinema - Movie Discovery Platform",
      description:
        "A movie discovery and tracking platform inspired by IMDb and Letterboxd. Explore movies, search titles, view detailed movie information, manage watchlists, and share ratings and reviews. Built with React, TypeScript, and a backend API.",
      image: AbsoluteCinema,
      tags: ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
      categories: ["Full Stack"],
      href: "https://absolute-cinema-coral.vercel.app/",
      sourceHref: "https://github.com/adarshpatil-07/absolute-cinema",
      featuredOrder: 1,
      width: "w7",
      featuredStack: "React, TypeScript, Python, FastAPI, PostgreSQL",
    },
    {
      title: "Miyuki (美雪)",
      description:
        "A cinematic Japanese winter village experience featuring changing day, sunset, and night atmospheres, interactive snowfall, ambient audio, and fullscreen viewing.",
      image: miyukiImage,
      tags: ["React", "TypeScript", "Vite", "CSS", "HTML Canvas"],
      categories: ["Creative Frontend"],
      href: "https://miyuki-one.vercel.app/",
      sourceHref: "https://github.com/adarshpatil-07/miyuki",
      featuredOrder: 2,
      width: "w5",
      featuredStack: "React, TypeScript, Vite, CSS, HTML Canvas",
    },
    {
      title: "Philosopher AI",
      description:
        "An AI-powered chat app that lets users interact with literary figures using uploaded books. Built with FastAPI, React, ChromaDB, and Gemini, featuring RAG-based responses with source citations.",
      image: philosopherImage,
      tags: ["Python", "FastAPI", "ChromaDB", "Gemini", "RAG", "React"],
      categories: ["AI / ML", "Full Stack", "Generative AI"],
      href: "https://github.com/adarshpatil-07/philosopher-ai",
      sourceHref:
        "https://github.com/adarshpatil-07/philosopher-ai",
      featuredOrder: 4,
      featuredStack: "Python, FastAPI, ChromaDB, Gemini, React",
    },
  ],

  openSource: [
    {
      title: "First Open Source Contribution",
      repoName: "Understand-Anything",
      mergeStatus: "Merged",
      description:
        "Contributed to Understand-Anything, a project with 93.3k GitHub stars and 8k forks, by adding VS Code and GitHub Copilot installation instructions",
      contribution:
        "PR #756: Updated 9 README files with GitHub Copilot installation instructions. Merged into main.",
      technologies: ["Git", "GitHub", "Markdown", "Open Source"],
      href: "https://github.com/Egonex-AI/Understand-Anything/pull/756",
      isDemo: false,
    },
    {
      title: "Merged PR in KanaDojo",
      repoName: "kana-dojo",
      mergeStatus: "Merged",
      description:
        "Contributed to KanaDojo, an open-source Japanese learning platform built with Next.js, by adding new Japanese language content",
      contribution:
        "PR #34256: Added a Japanese fact about ganban (願番) and a Kansai dialect entry (〜へん) to the project's JSON content. Merged into main.",
      technologies: ["Git", "GitHub", "JSON", "Open Source"],
      href: "https://github.com/lingdojo/kana-dojo/pull/34256",
      isDemo: false,
    },
  ],

  blogs: [
    {
      title: "4 Easy GitHub Achievements You Can Earn as a Beginner",
      platform: "Medium",
      description:
        "A beginner-friendly guide to earning Quickdraw, Pull Shark, YOLO and Pair Extraordinaire on GitHub, plus my own open source experience.",
      date: "Nov 2026",
      tags: ["GitHub", "Open Source", "Beginner"],
      href: "https://adarshpatil07.medium.com/4-easy-github-achievements-you-can-earn-as-a-beginner-6dfe7cd5b91b?sharedUserId=adarshpatil07",
    },
  ],

  articles: [],

  timeline: [
    {
      title: "Independent Projects & Research",
      organization: "CSE Undergrad | Full-Stack Developer | AI/ML Enthusiast",
      location: "Nagpur, Maharashtra, India",
      type: "Experience",
      description:
        "Building full-stack applications and AI-powered solutions, with a focus on practical engineering and problem-solving.",
    },
    {
      title: "B.Tech in Computer Engineering",
      organization: "Suryodaya College of Engineering & Technology",
      location: "Nagpur, Maharashtra, India",
      period: "2025 - 2029",
      type: "Education",
      description:
        "Studying core computer engineering subjects, including DSA, operating systems, databases, computer networks, and software development.",
    },
  ],

  copy: {
    header: {
      menuButton: "Menu",
      navigationLabel: "Main navigation",
      links: [
        { label: "Projects", id: "projects" },
        { label: "Experience", id: "experience" },
        { label: "Open source", id: "open-source" },
        { label: "Contact", id: "contact" },
      ],
    },
    hero: {
      resumeLabel: "Resume",
      openSourceLabel: "Open source",
      contactLabel: "Get in touch",
      sectionLabel: "Introduction",
      profileImageAlt: "Adarsh Patil profile photo",
    },
    about: {
      title: "About",
      interestsLabel: "Exploring now",
    },
    timeline: {
      title: "Experience & education",
      subtitle: "Academic background and practical engineering timeline.",
    },
    skills: {
      title: "Skills",
      subtitle: "A practical toolkit across hardware & software.",
      githubActivityLabel: "GitHub activity",
      githubStatsAlt: "Adarsh's GitHub stats",
    },
    projects: {
      title: "Selected projects",
      titleJapanese: "作品",
      subtitle: "From curious ideas to working solutions.",
      filterLabel: "Filter projects",
      filters: [
        { value: "all", label: "All" },
        { value: "AI / ML", label: "AI / ML" },
        { value: "Creative Frontend", label: "Creative Frontend" },
        { value: "Full Stack", label: "Full Stack" },
        { value: "Generative AI", label: "Generative AI" },
      ],
      imageAltSuffix: "preview",
      viewProjectLabel: "View project",
      sourceLabel: "Source",
      allProjectsLabel: "View all projects",
    },
    openSource: {
      title: "Open source",
      subtitle: "Contributions to open-source software and projects.",
      viewAllLabel: "View all on GitHub",
      viewPullRequestLabel: "View pull request",
      expandDetailsLabel: "Expand details",
      collapseDetailsLabel: "Collapse details",
    },
    blogs: {
      title: "Blogs",
    },
    projectCard: {
      imageAltSuffix: "interface preview",
      viewProjectLabel: "View project",
      sourceLabel: "Source",
    },
    contact: {
      title: "Get in touch",
      subtitle: "Have an internship, project, or question? Send a note.",
      responseTime: "Replies usually within 24 to 48 hours.",
      copyEmailLabel: "Copy email",
      copiedLabel: "Copied",
      contactButtonLabel: "Get in Touch",
      form: {
        title: "Send me a message",
        introduction: "Fill in the details below and I'll get back to you.",
        subject: "New portfolio message",
        nameLabel: "Your name",
        namePlaceholder: "Your name",
        emailLabel: "Email address",
        emailPlaceholder: "Email address",
        subjectLabel: "Message subject",
        subjectPlaceholder: "Subject",
        messageLabel: "Message",
        messagePlaceholder: "Your message...",
        submitLabel: "Send message",
        successMessage: "Message sent successfully - thank you!",
        sendingMessage: "Sending message...",
        missingKeyMessage: "Add your Web3Forms key in the portfolio data file to enable sending.",
        errorMessage: "Failed to send message. Please try again or email directly.",
        idleMessage: "I'll reply as soon as possible.",
      },
    },
    footer: {
      rightsReserved: "All rights reserved.",
      signOff: "またね。",
    },
    articlesLabel: "Articles",
    visitors: {
      label: "Visitors",
      loadingLabel: "Loading…",
      unavailableLabel: "Unavailable",
    },
  },

  web3FormsAccessKey: import.meta.env["VITE_WEB3FORMS_KEY"] ?? "",
};

export function getSocial(type: SocialLink["type"]) {
  return portfolio.socials.find((social) => social.type === type);
}
