import cv from "./assets/resume/Sam_Dev_Resume.pdf";

const logoText = "Sam Dev";

const meta = {
  title: "Sam Dev",
  description: "Product Manager & Product Builder",
};

const introdata = {
  title: "Sam Dev",
  title2: "Product",
  description:
    "Currently building multiple products. Previously worked at Five9 as a PM and SWE handling their AI Products. At AGI Inc. I built out their entire infra for training and distilling models, and at AstroSeed I built a recognition agent that can calculate the health of a plant and deployed it to a drone.",
  description2:
    'I\'ve also done research as part of a joint research and product development program with the NSIN and ASU called "Hacking 4 Defense". Their, I did a lot of pmf and product development to eventually develop an mvp to deploy software to existing drones and UAVs to assess the damage to a hull of a ship. Worked a lot on drones.',
  description3:
    "My hobbies include contributing to open-source projects, this includes DEVim, a custom Neovim distribution as well as tinkering with different Linux distros, and playing RPGs and JRPGs. I'm also really into F1, Forza Ferrari.",
};

const links = [
  { label: "CV", href: cv },
  { label: "Email", href: "mailto:samarthdev138@gmail.com" },
  { label: "GitHub", href: "https://github.com/sdev138" },
  { label: "GitLab", href: "https://gitlab.com/samarthdev138" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/samarth-dev" },
  { label: "Twitter", href: "https://x.com/chinnu_chan_" },
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=ByJ5jz4AAAAJ&hl=en",
  },
];

const dataabout = {
  title: "research interests",
  aboutme:
    "My primary research focus in on the development of AI tools, to enhance the productivity and accessibility of different devices for the general public. This includes improving the UI/UX of headsets, to be deployed in a Navy ship in the Pacific Ocean. It isn't just productivity and efficiency of machine learning programs that interests me, but also the understanding and replication of human intelligence and creativity. To understand our minds and the development of critical thinking, has a greater impact on the overall creativity of a person. Since the dawn of the Personal Computer Revolution, this has consisted of molding the general public to adopt devices. My research involves understanding the human condition, to mold devices to truly improve the daily lives of the public, as well as enhancing and improving human creativity.",
};

const worktimeline = [
  {
    jobtitle: "Arizona State University",
    where: "B.S. Computer Science",
    date: "August 2020 - May 2024",
  },
];

const researcherExperience = [
  {
    title: "Machine Learning Researcher, NSIN",
    period: "January 2022 - May 2023",
    description:
      "Researched image classifiers that can determine the state of the exterior hull of a ship, and manage protocols of a ship increasing a crew's productivity and safety when in dangerous environments. This research was conducted as a partnership between Arizona State University and the United States Department of Defense",
  },
  {
    title: "Student Researcher, ASU",
    period: "August 2021 - December 2021",
    description:
      "Cooperated with the United States Navy to perform market research on viable, cost-effective products, that could assess damages to a ship and/or carrier, from a remote environment. Supervised by the Assistant Vice-President of Arizona State University and Former Senior Policy Advisor to the President of the United States, Drew Trojanowski.",
  },
  {
    title: "Machine Learning Researcher, ASU",
    period: "August 2021 - December 2021",
    description:
      "Implemented Twitter Developer API (TweePy, now called X) to predict and observe trends in volatile stock options. Calculated, discussed, and presented possible risks with stock based on personality than product.",
  },
];

const workExperience = [
  {
    title: "Product Manager, Five9",
    period: "June 2026 - Present",
    description:
      "Product Manager for AI Insights, GenAI Studio, Agent Assist, Knowledge Studio & Transcription Services. Revamped AI Insights with an entire new design and workflow. Handled customer feedback sessiosn and demos. Handled and resolved customer issues with sales, Technical Account Managers, and Professional Service personnel. Created different prototypes and features that would be groomed in AI Insights, GenAI Studio, and Knowledge Studio. Dictate necessary UI components and designs for each product. Created an automated dashboard for the Product Management org to handle OKRs and QBR prep, and led an initiative with two other Senior Directors to standardize OKR metrics across the org for executive staff and the Board of Directors.",
  },
  {
    title: "Software Engineer, Five9",
    period: "Jun 2025 - June 2026",
    description:
      "Working under Product Engineering at the AI Insights Team. Responsible for deploying models to different call centers, manage multiple microservices, and handle customer issues. Responsible for the deployment of Llama familty models, and many features for Gen AI Studio. Also the Service Owner for the Monolith Architecture & testing environment for AI Insights",
  },
  {
    title: "Machine Learning Engineer, AGI Inc",
    period: "April 2026 - May 2026 (Part Time)",
    description:
      "Built out entire infrastructure pipeline to train and distill LLMs and SLMs. Quantized and trained different qwen models to run locally on a smartphone",
  },
  {
    title: "Machine Learning Engineer, AstroSeed",
    period: "August 2023 - May 2024",
    description:
      "Produced an accurate CNN model capable of identifying different plants and associated symptoms with a 98.57% accuracy",
  },
];

const volunteeringExperience = [
  {
    title:
      "OTTA United (Formerly Bayreach) - Co-Founder | President and Director of Marketing",
    period: "Jun 2018 - Nov 2019",
    description:
      "Created a social network, a secure network for students and teachers managing user data. Created a network of high schools in the FUHSD school district. Hosted a lecture by Stanford Professor Lin, regarding mental health and student well being",
  },
  {
    title: "Tutorfly - Math Instructor",
    period: "Jul 2018 - Jul 2019",
    description:
      "Algebra 1 and Geometry Instructor for underpriviliged students, who had struggled in Math during the school year. Reduced the number of failing students from 40 to 2",
  },
];

const dataportfolio = [
  {
    title: "Gen AI Insights",
    description:
      "AI Insights is a customized dashboard that ingests millions of call transcripts, classifies calls into a series of topics, and generates summaries for said calls.",
    technologies: [
      "Java, RxJava, React, JavaScript, SpringBoot, Llama AI, Gemini, Claude, GPT",
    ],
    url: "https://www.five9.com/platform/insights-and-analytics/ai-insights",
  },
  {
    title: "XI-Coach, Psyche AI",
    description: "Educational tool for medical students training in therapy, to practice their craft before seeing a patient in-person.",
    technologies: [
      "ElevenLabs, Python, NextJS, TypeScript, React"
    ],
    url: "https://psyche-web-five.vercel.app/",
  },
  {
    title: "GenAI Studio",
    description:
      "AI platform, prompt management hub, to generate human-like responses and insights.",
    technologies: ["Java, RxJava, React, JavaScript, Llama, Gemini, GPT"],
    url: "https://www.five9.com/platform/agentic-orchestration/genai-studio",
  },
  {
    title: "Knowledge Studio",
    description:
      "AI RAG (Retrieval Augmented Generation) platform designed to provide context for contact centers, and deliver contextual information to customers through virtual and live agent interactions.",
    technologies: ["Java, RxJava, React, JavaScript, Llama, Gemini, GPT"],
    url: "https://www.five9.com/platform/data-services/ai-knowledge",
  },
  {
    title: "AI Agent Assist",
    description:
      "AI powered platform designed to empower agents to be more informed, engaged, and focused on a customer's needs with real-time intelligence and automation coaching.",
    technologies: ["Java, RxJava, SpringBoot"],
    url: "https://www.five9.com/platform/self-service-and-engagement/agent-assist",
  },
  {
    title: "SwarmWatch",
    description: "AI powered platform that monitors, identifies, and determines malicious intents or COT (Chain-of-Thought) that is present in an AI Agent. Simply give your agent a \"mission\" (company or personal) and have the agent operate. SwarmWatch will track your agents behavior and thoughts and flag anything out of the ordinary.",
    technologies: ["Java, RxJava, SpringBoot, Typescript, Google Cloud Platform, CSS"],
    url: "https://swarmwatch-857722055427.us-central1.run.app/",
  },
  {
    title: "DEVim",
    description:
      "A custom neovim distribution with a focus on developer experience and productivity.",
    technologies: ["Neovim", "Lua", "GitHub", "Vimscript"],
    url: "https://github.com/sdev138/DEVim",
  },
  {
    title: "RepoRecall AI",
    description:
      "A web application that uses machine learning to recommend GitHub repositories based on a users goals and preferences.",
    technologies: ["TypeScript", "JavaScript", "CSS", "HTML", "React"],
    url: "https://github.com/sdev138/Repo-Recommender-AI",
  },
  {
    title: "Personal Portfolio Repo",
    description:
      "A personal portfolio website to showcase my projects and skills.",
    technologies: ["JavaScript", "CSS", "HTML", "React"],
    url: "https://github.com/sdev138/dev.github.io",
  },
  {
    title: "Leetcode Solutions",
    description:
      "A collection of my solutions to Leetcode problems for students and prospective SWE's to study",
    technologies: ["Python", "C++"],
    url: "https://github.com/sdev138/Leetcode_Solutions",
  },
  {
    title: "Advent of Code Solutions",
    description:
      "A collection of my solutions to Advent of Code problems for students and prospective SWE's to study",
    technologies: ["Go-lang", "Rust"],
    url: "https://github.com/sdev138/Advent-of-Code",
  },
  {
    title: "Deep ML Solutions",
    description:
      "A collection of my solutions to Deep-ML problems for students and prospective SWE's to study",
    technologies: ["Python"],
    url: "https://github.com/sdev138/Deep-ML-Solutions",
  },
];

const contactConfig = {
  YOUR_EMAIL: "samarthdev138@gmail.com",
  github: "https://github.com/sdev138",
  linkedin: "https://www.linkedin.com/in/samarth-dev/",
  twitter: "",
  gscholar: "",
  cv: "",
  description: "Feel free to contact me and keep in touch ✌🏾",
};

const socialprofils = {
  github: "https://github.com/sdev138",
  linkedin: "https://www.linkedin.com/in/samarth-dev/",
  scholar: "https://scholar.google.com/citations?user=ByJ5jz4AAAAJ&hl=en",
  twitter: "",
};

export {
  meta,
  dataabout,
  dataportfolio,
  worktimeline,
  workExperience,
  researcherExperience,
  volunteeringExperience,
  introdata,
  links,
  contactConfig,
  socialprofils,
  logoText,
};
