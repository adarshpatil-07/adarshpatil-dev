import telemetryImage from "@/assets/project-telemetry.jpg";
import labImage from "@/assets/project-lab.jpg";
import SelfHeal from "@/assets/SelfHeal.jpg";
import NutriScan from "@/assets/NutriScan.jpg" ;
import boardImage from "@/assets/project-board.jpg";
import philosopherImage from "@/assets/philosopher-ai.webp";
import AbsoluteCinema from "@/assets/AbsoluteCinema.png";
import miyukiImage from "@/assets/miyuki.png";
import profileImage from "@/assets/profile1.jpeg";
import resume from "@/assets/resume.pdf";

export interface SocialLink {
  label: string;
  href: string;
  type: "email" | "github" | "linkedin" | "twitter";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export type SkillIconKey =
  | "react"
  | "typescript"
  | "nextjs"
  | "tailwind"
  | "python"
  | "fastapi"
  | "django"
  | "postgresql"
  | "mongodb"
  | "langchain";

export interface FeaturedSkill {
  name: string;
  icon: SkillIconKey;
}

export interface AboutFocusArea {
  title: string;
  description: string;
  tags: string[];
}

export interface AboutNowItem {
  label: string;
  value: string;
}

export interface AboutInterest {
  title: string;
  description: string;
  projectLabel?: string;
  href?: string;
}

export interface AboutData {
  focusAreas: AboutFocusArea[];
  now: AboutNowItem[];
  interests: AboutInterest[];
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
}

export interface TimelineItem {
  when: string;
  title: string;
  organization: string;
  type: "Experience" | "Education" | "OpenSource";
  description?: string;
  includePRLinks?: boolean;
}

export interface OpenSourceContribution {
  title: string;
  repoName: string;
  prNumber: number;
  mergeStatus: string;
  description: string;
  contribution: string;
  technologies: string[];
  href: string;
  isDemo: boolean;
}

export interface GithubStatsConfig {
  username: string;
  cardBaseUrl: string;
  profileBaseUrl: string;
  theme: string;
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
    menuOpenLabel: string;
    menuCloseLabel: string;
    themeToggleLabel: string;
    navigationLabel: string;
    homeAriaLabel: string;
    links: { label: string; id: string }[];
  };
  hero: {
    greeting: string;
    subtitle: string;
    lead: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    resumeLabel: string;
    scrollLabel: string;
    sectionLabel: string;
    profileImageAlt: string;
  };
  about: {
    title: string;
    headingLines: [string, string];
    summary: string;
    focusTitle: string;
    nowTitle: string;
    interestsTitle: string;
    tagsLabel: string;
    statLabels: {
      projects: string;
      mergedPrs: string;
    };
  };
  projects: {
    title: string;
    subtitle: string;
    filterLabel: string;
    filters: { value: string; label: string }[];
    imageAltSuffix: string;
    viewProjectLabel: string;
    sourceLabel: string;
    allProjectsLabel: string;
    emptyCategoryMessage: string;
    archiveEyebrow: string;
    archiveTitle: string;
    archiveDescription: string;
    backHomeLabel: string;
  };
  skills: {
    title: string;
    subtitle: string;
    showAllLabel: string;
    hideAllLabel: string;
  };
  githubStats: {
    title: string;
    subtitle: string;
    imageAlt: string;
    linkLabel: string;
  };
  timeline: {
    title: string;
    subtitle: string;
  };
  openSource: {
    title: string;
    subtitle: string;
    description: string;
    ctaLabel: string;
    viewPrLabel: string;
    statLabels: {
      mergedPrs: string;
      repositories: string;
      projects: string;
    };
  };
  blogs: {
    title: string;
    subtitle: string;
    tagsLabel: string;
    readLabel: string;
  };
  contact: {
    title: string;
    subtitle: string;
    ctaLabel: string;
    copyEmailLabel: string;
    copiedLabel: string;
    directEmailLabel: string;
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
    builtPrefix: string;
    builtSuffix: string;
  };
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
  email: string;
  resumeHref: string;
  profileImage: string;
  socials: SocialLink[];
  about: AboutData;
  featuredSkills: FeaturedSkill[];
  skills: SkillGroup[];
  githubStats: GithubStatsConfig;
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
  role: "Computer Engineering Student",
  email: "adarshpatil.tech07@gmail.com",
  resumeHref: resume,
  profileImage,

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
      label: "X",
      href: "https://x.com/AdarshBuilds07",
      type: "twitter",
    },
    {
      label: "Email",
      href: "mailto:adarshpatil.tech07@gmail.com",
      type: "email",
    },
  ],

  about: {
    focusAreas: [
      {
        title: "Full-stack products",
        description:
          "End-to-end apps, from API design to a polished interface and deployment.",
        tags: ["React", "TypeScript", "FastAPI"],
      },
      {
        title: "AI / ML & GenAI",
        description:
          "RAG pipelines, LLM-powered tools, and computer vision experiments.",
        tags: ["LangChain", "ChromaDB", "TensorFlow"],
      },
      {
        title: "Open source",
        description:
          "Merged contributions to community projects across docs, content, and tooling.",
        tags: ["Git", "GitHub", "Markdown"],
      },
    ],
    now: [
      { label: "Building", value: "AI-powered full-stack products" },
      { label: "Learning", value: "AI agents and LangChain" },
      { label: "Exploring", value: "Open source contributions" },
      { label: "Practising", value: "DSA and problem solving on LeetCode" },
    ],
    interests: [
      {
        title: "Cinema",
        description: "A little obsessed with stories, plot twists, and the occasional existential crisis.",
      },
      {
        title: "Books & philosophy",
        description:
          "The more I read, the less I know. Character development, I guess.",
      },
      {
        title: "Anime & manga",
        description: "My watchlist is longer than the average shonen training arc.",

      },
      {
        title: "Chess",
        description:
          "Aura +1000, Elo -500.",
      },
    ],
  },

  featuredSkills: [
    { name: "React", icon: "react" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Next.js", icon: "nextjs" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Python", icon: "python" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Django", icon: "django" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "LangChain", icon: "langchain" },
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
        "Next.js",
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
      title: "AI / ML",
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

  githubStats: {
    username: "adarshpatil-07",
    cardBaseUrl: "https://gitshine.com/card",
    profileBaseUrl: "https://gitshine.com/stats",
    theme: "transparent",
  },

  projects: [
    {
      title: "SelfHeal Agent",
      description:
        "Agentic recovery system for a simulated ticketing service. It detects checkouts that succeed without issuing tickets, asks an operator to approve risky fixes, and verifies recovery by rerunning the checkout.",
      image: SelfHeal ,
      tags: ["Python", "FastAPI", "LangGraph", "React", "Docker"],
      categories: ["AI / ML"],
      sourceHref: "https://github.com/adarshpatil-07/selfheal-agent",
      featuredOrder: 1,
    },
    {
      title: "NutriScan",
      description:
        "AI-assisted food label scanner that reads nutrition labels with OCR and explains them in plain language, with scan history and a dietary profile.",
      image: NutriScan,
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Tesseract.js"],
      categories: ["Full Stack"],
      href: "https://getnutriscan.vercel.app",
      sourceHref: "https://github.com/adarshpatil-07/NutriScan-An-AI-Assisted-Smart-Food-Label-Scanner",
      featuredOrder: 2,
    },
    {
      title: "AbsoluteCinema",
      description:
        "Discover and explore movies with IMDb and Letterboxd watchlists and reviews.",
      image: AbsoluteCinema,
      tags: ["React", "TypeScript", "FastAPI"],
      categories: ["Full Stack"],
      href: "https://absolute-cinema-coral.vercel.app/",
      sourceHref: "https://github.com/adarshpatil-07/absolute-cinema",
      featuredOrder: 5,
    },
    {
      title: "Miyuki (美雪)",
      description:
        "Japanese winter village experience with dynamic snowfall and ambient audio.",
      image: miyukiImage,
      tags: ["React", "TypeScript", "Vite"],
      categories: ["Creative Frontend"],
      href: "https://miyuki-one.vercel.app/",
      sourceHref: "https://github.com/adarshpatil-07/miyuki",
      featuredOrder: 4,
    },
    {
      title: "RAG Document Q&A Chatbot",
      description:
        "Ask questions across PDFs using RAG, ChromaDB embeddings, and Gemini citations.",
      image: boardImage,
      tags: ["Python", "LangChain", "ChromaDB"],
      categories: ["AI / ML", "Generative AI"],
      href: "https://adarsh-rag-chatbot.streamlit.app/",
      sourceHref:
        "https://github.com/adarshpatil-07/Datheon_Python_Generative_AI_LangChain_Internship",
      featuredOrder: 3,
    },
    {
      title: "Philosopher AI",
      description:
        "Chat with literary figures through uploaded books, powered by FastAPI, ChromaDB, and Gemini with citations.",
      image: philosopherImage,
      tags: ["Python", "FastAPI", "ChromaDB", "React"],
      categories: ["Generative AI", "Full Stack"],
      href: "https://github.com/adarshpatil-07/philosopher-ai",
      sourceHref: "https://github.com/adarshpatil-07/philosopher-ai",
      featuredOrder: 5,
    },
    {
      title: "TensorFlow Computer Vision",
      description:
        "Image classification model classifying 70,000 Fashion MNIST apparel images across 10 categories with training visuals.",
      image: labImage,
      tags: ["Python", "TensorFlow", "Keras", "NumPy"],
      categories: ["AI / ML"],
      sourceHref: "https://github.com/adarshpatil-07/tensorflow-computer-vision",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "Responsive portfolio showcasing engineering projects, technical skills, and open-source work.",
      image: telemetryImage,
      tags: ["TypeScript", "React 19", "TanStack Start", "Vite"],
      categories: ["Full Stack", "Creative Frontend"],
      href: "https://adarshpatil.runs-on.dev/",
      sourceHref: "https://github.com/adarshpatil-07/adarshpatil-dev",
    },
  ],

  openSource: [
    {
      title: "GitHub Copilot install instructions",
      repoName: "Understand-Anything",
      prNumber: 756,
      mergeStatus: "Merged",
      description:
        "Added VS Code and GitHub Copilot installation instructions across 9 README files.",
      contribution: "GitHub Copilot install instructions",
      technologies: ["Git", "GitHub", "Markdown"],
      href: "https://github.com/Egonex-AI/Understand-Anything/pull/756",
      isDemo: false,
    },
    {
      title: "Search input accessibility improvements",
      repoName: "GitCompare",
      prNumber: 68,
      mergeStatus: "Merged",
      description:
      "Added accessible labels to all five search inputs, descriptive clear-button labels, and visible keyboard focus indicators.",
      contribution: "Search input accessibility improvements",
      technologies: ["React", "TypeScript", "ARIA", "Tailwind CSS", "Git", "GitHub"],
      href: "https://github.com/Kuldeeep18/gitcompare/pull/68",
      isDemo: false,
    },
    {
      title: "Japanese fact & Kansai dialect entry",
      repoName: "KanaDojo",
      prNumber: 34256,
      mergeStatus: "Merged",
      description:
        "Added a Japanese fact about ganban and a Kansai dialect entry to the learning content.",
      contribution: "Added Japanese fact and dialect",
      technologies: ["Git", "GitHub", "JSON"],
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
      when: "2025 to 2029",
      title: "B.Tech in Computer Engineering",
      organization: "Suryodaya College of Engineering & Technology, Nagpur",
      type: "Education",
    },
    {
      when: "Ongoing",
      title: "Learning & Exploring",
      organization: "AI, Full-Stack Development, Open-Source Contributions, Computer Architecture",
      type: "Experience",
    },
  ],

  copy: {
    header: {
      menuOpenLabel: "Open navigation menu",
      menuCloseLabel: "Close navigation menu",
      themeToggleLabel: "Toggle color theme",
      navigationLabel: "Main navigation",
      homeAriaLabel: "Adarsh Patil home",
      links: [
        { label: "Home", id: "home" },
        { label: "Projects", id: "projects" },
        { label: "Experience", id: "experience" },
        { label: "Open Source", id: "opensource" },
        { label: "Contact", id: "contact" },
      ],
    },
    hero: {
      greeting: "Hi, I’m",
      subtitle: "ᴄꜱᴇ ᴜɴᴅᴇʀɢʀᴀᴅ • ꜰᴜʟʟ-ꜱᴛᴀᴄᴋ ᴅᴇᴠᴇʟᴏᴘᴇʀ • ᴀɪ/ᴍʟ ᴇɴᴛʜᴜꜱɪᴀꜱᴛ",
      lead: "Building full-stack products and AI tools, exploring AI agents & open source.",
      primaryCtaLabel: "View My Projects",
      secondaryCtaLabel: "About Me",
      resumeLabel: "Resume",
      scrollLabel: "Scroll to explore",
      sectionLabel: "Introduction",
      profileImageAlt: "Portrait of Adarsh Patil",
    },
    about: {
      title: "About Me",
      headingLines: ["Turning Ideas", "into Impact."],
      summary:
        "I’m Adarsh, a full-stack developer who builds AI-powered products, from FastAPI backends and React interfaces to RAG pipelines on top of LLMs. I like shipping things people can actually use, and I contribute to open source to learn in public.",
      focusTitle: "What I do",
      nowTitle: "Right now",
      interestsTitle: "Beyond the code",
      tagsLabel: "Location and availability",
      statLabels: {
        projects: "Projects built",
        mergedPrs: "Merged PRs",
      },
    },
    projects: {
      title: "My Projects",
      subtitle: "A collection of things I’ve built and explored.",
      filterLabel: "Project categories",
      filters: [
        { value: "All", label: "All" },
        { value: "Full Stack", label: "Full Stack" },
        { value: "Creative Frontend", label: "Frontend" },
        { value: "AI / ML", label: "AI / ML" },
        { value: "Generative AI", label: "Generative AI" },
      ],
      imageAltSuffix: "preview",
      viewProjectLabel: "View project",
      sourceLabel: "Source code",
      allProjectsLabel: "View all projects",
      emptyCategoryMessage: "No projects in this category yet.",
      archiveEyebrow: "Project archive",
      archiveTitle: "All Projects",
      archiveDescription:
        "Experiments, full-stack apps, and AI tools built from initial concept to deployment.",
      backHomeLabel: "Back to home",
    },
    skills: {
      title: "My Skills",
      subtitle: "Technologies I work with.",
      showAllLabel: "View full stack",
      hideAllLabel: "Show core tools",
    },
    githubStats: {
      title: "GitHub Activity",
      subtitle: "My contribution calendar.",
      imageAlt: "Adarsh's GitHub contribution calendar",
      linkLabel: "View GitHub contribution stats",
    },
    timeline: {
      title: "My Journey",
      subtitle: "Education & Experience.",
    },
    openSource: {
      title: "open source Contributions",
      subtitle: "My contributions to the community.",
      description:
        "Contributing to open source and collaborating with developers.",
      ctaLabel: "Explore My Contributions",
      viewPrLabel: "View PR",
      statLabels: {
        mergedPrs: "Merged PRs",
        repositories: "Repositories",
        projects: "Projects",
      },
    },
    blogs: {
      title: "My Blogs",
      subtitle: "Things I've written and shared.",
      tagsLabel: "Blog topics",
      readLabel: "Read on Medium",
    },
    contact: {
      title: "Let’s Connect",
      subtitle:
        "Have a project in mind, a question, or just want to say hi? Feel free to reach out!",
      ctaLabel: "Get in Touch",
      copyEmailLabel: "Copy email",
      copiedLabel: "Copied",
      directEmailLabel: "Email directly",
      form: {
        title: "Send a Message",
        introduction: "Fill out the form below or email me directly and I’ll reply within 24 to 48 hours.",
        subject: "New portfolio message",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailLabel: "Email address",
        emailPlaceholder: "name@example.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Internship inquiry or project collaboration",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your project or opportunity…",
        submitLabel: "Send Message",
        successMessage: "Message sent. Thank you for reaching out.",
        sendingMessage: "Sending message…",
        missingKeyMessage:
          "Nothing was sent: the Web3Forms access key is not configured yet. Please email directly.",
        errorMessage: "Message could not be sent. Please try again or email directly.",
        idleMessage: "Replies usually within 24 to 48 hours.",
      },
    },
    footer: {
      rightsReserved: "All rights reserved.",
      builtPrefix: "Built with",
      builtSuffix: "and lots of coffee.",
    },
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