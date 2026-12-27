import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaJava,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaMicrosoft,
  FaRobot,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiPostman,
  SiVite,
  SiOpenai,
  SiGithubcopilot,
  SiClaude,
  SiLeetcode,
  SiJsonwebtokens,
  SiVisualStudioCode,
} from "react-icons/si";

import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  ShieldCheck,
  Network,
  Layers,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "#E34F26",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "#1572B6",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
      {
        name: "JavaScript",
        icon: FaJs,
        color: "#F7DF1E",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        name: "React.js",
        icon: FaReact,
        color: "#61DAFB",
        url: "https://react.dev/learn",
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "#06B6D4",
        url: "https://tailwindcss.com/docs",
      },
      {
        name: "Bootstrap",
        icon: FaBootstrap,
        color: "#7952B3",
        url: "https://getbootstrap.com/docs/",
      },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      {
        name: "Node.js",
        icon: FaNodeJs,
        color: "#5FA04E",
        url: "https://nodejs.org/en/learn",
      },
      {
        name: "Express.js",
        icon: SiExpress,
        color: "#FFFFFF",
        url: "https://expressjs.com/",
      },
      {
        name: "REST APIs",
        icon: Network,
        color: "#38BDF8",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP",
      },
      {
        name: "MVC Architecture",
        icon: Layers,
        color: "#A78BFA",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/MVC",
      },
      {
        name: "Middleware",
        icon: Code2,
        color: "#38BDF8",
        url: "https://expressjs.com/en/guide/using-middleware.html",
      },
      {
        name: "JWT",
        icon: SiJsonwebtokens,
        color: "#FB015B",
        url: "https://jwt.io/introduction",
      },
      {
        name: "RBAC",
        icon: ShieldCheck,
        color: "#34D399",
        url: "https://auth0.com/docs/manage-users/access-control/rbac",
      },
    ],
  },
  {
    title: "Programming Languages & Core Concepts",
    icon: Code2,
    skills: [
      {
        name: "Java",
        icon: FaJava,
        color: "#ED8B00",
        url: "https://dev.java/learn/",
      },
      {
        name: "Python",
        icon: FaPython,
        color: "#3776AB",
        url: "https://docs.python.org/3/tutorial/",
      },
      {
        name: "OOP Concepts",
        icon: Code2,
        color: "#A78BFA",
        url: "https://docs.oracle.com/javase/tutorial/java/concepts/",
      },
      {
        name: "DSA",
        icon: SiLeetcode,
        color: "#FFA116",
        url: "https://leetcode.com/explore/",
      },
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      {
        name: "MongoDB",
        icon: SiMongodb,
        color: "#47A248",
        url: "https://learn.mongodb.com/",
      },
      {
        name: "Mongoose",
        icon: SiMongoose,
        color: "#880000",
        url: "https://mongoosejs.com/docs/",
      },
      {
        name: "MySQL",
        icon: SiMysql,
        color: "#4479A1",
        url: "https://dev.mysql.com/doc/",
      },
      {
        name: "SQL",
        icon: FaDatabase,
        color: "#38BDF8",
        url: "https://sqlbolt.com/",
      },
    ],
  },
  {
    title: "Tools & Development Environment",
    icon: Wrench,
    skills: [
      {
        name: "Git",
        icon: FaGitAlt,
        color: "#F05032",
        url: "https://git-scm.com/doc",
      },
      {
        name: "GitHub",
        icon: FaGithub,
        color: "#FFFFFF",
        url: "https://skills.github.com/",
      },
      {
        name: "VS Code",
        icon: SiVisualStudioCode,
        color: "#007ACC",
        url: "https://code.visualstudio.com/docs",
      },
      {
        name: "Postman",
        icon: SiPostman,
        color: "#FF6C37",
        url: "https://learning.postman.com/",
      },
      {
        name: "GitHub Copilot",
        icon: SiGithubcopilot,
        color: "#FFFFFF",
        url: "https://docs.github.com/en/copilot",
      },
    ],
  },
  {
    title: "AI & Emerging Technologies",
    icon: BrainCircuit,
    skills: [
      {
        name: "Generative AI",
        icon: FaRobot,
        color: "#A78BFA",
        url: "https://cloud.google.com/learn/training/generative-ai",
      },
      {
        name: "Prompt Engineering",
        icon: BrainCircuit,
        color: "#38BDF8",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
      },
      {
        name: "LLM Integration",
        icon: SiOpenai,
        color: "#10A37F",
        url: "https://platform.openai.com/docs/overview",
      },
      {
        name: "OpenAI APIs",
        icon: SiOpenai,
        color: "#10A37F",
        url: "https://platform.openai.com/docs",
      },
      {
        name: "ChatGPT",
        icon: SiOpenai,
        color: "#10A37F",
        url: "https://academy.openai.com/",
      },
      {
        name: "Codex",
        icon: SiOpenai,
        color: "#10A37F",
        url: "https://developers.openai.com/codex/",
      },
      {
        name: "Claude",
        icon: SiClaude,
        color: "#D97757",
        url: "https://docs.anthropic.com/",
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="border-t border-white/10 px-5 py-16 md:px-[8vw]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h2 className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-sm text-slate-400 md:text-base">
            Technologies, tools and concepts I work with. Click any skill to
            explore its learning resources.
          </p>
        </div>

        <div className="space-y-9">
          {skillGroups.map((group) => {
            const GroupIcon = group.icon;

            return (
              <div key={group.title}>
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg border border-sky-400/20 bg-sky-400/10 p-2">
                    <GroupIcon size={20} className="text-sky-400" />
                  </div>

                  <h3 className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-lg font-semibold text-transparent md:text-xl">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <a
                        key={skill.name}
                        href={skill.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Learn ${skill.name}`}
                        className="group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/[0.09] hover:shadow-lg hover:shadow-sky-400/10"
                      >
                        <SkillIcon
                          size={19}
                          style={{ color: skill.color }}
                          className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                        />

                        <span>{skill.name}</span>

                        <span className="text-xs text-slate-500 transition group-hover:text-sky-400">
                          ↗
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={15} />
          <span>
            Click on any technology to explore its learning resources.
          </span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
