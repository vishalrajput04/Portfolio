
import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Monitor,
    skills: [
      { name: "HTML5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "React.js", url: "https://react.dev/learn" },
      { name: "Tailwind CSS", url: "https://tailwindcss.com/docs" },
      { name: "Bootstrap", url: "https://getbootstrap.com/docs/" },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      { name: "Node.js", url: "https://nodejs.org/en/learn" },
      { name: "Express.js", url: "https://expressjs.com/en/starter/installing.html" },
      { name: "REST APIs", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP" },
      { name: "MVC Architecture", url: "https://developer.mozilla.org/en-US/docs/Glossary/MVC" },
      { name: "Middleware", url: "https://expressjs.com/en/guide/using-middleware.html" },
      { name: "JWT", url: "https://jwt.io/introduction" },
      { name: "RBAC", url: "https://auth0.com/docs/manage-users/access-control/rbac" },
    ],
  },
  {
    title: "Programming Languages & Core Concepts",
    icon: Code2,
    skills: [
      { name: "Java", url: "https://dev.java/learn/" },
      { name: "Python", url: "https://docs.python.org/3/tutorial/" },
      { name: "OOP Concepts", url: "https://docs.oracle.com/javase/tutorial/java/concepts/" },
      { name: "Data Structures & Algorithms", url: "https://leetcode.com/explore/" },
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      { name: "MongoDB", url: "https://learn.mongodb.com/" },
      { name: "Mongoose", url: "https://mongoosejs.com/docs/guide.html" },
      { name: "MySQL", url: "https://dev.mysql.com/doc/" },
      { name: "SQL", url: "https://sqlbolt.com/" },
    ],
  },
  {
    title: "Tools & Development Environment",
    icon: Wrench,
    skills: [
      { name: "Git", url: "https://git-scm.com/doc" },
      { name: "GitHub", url: "https://skills.github.com/" },
      { name: "VS Code", url: "https://code.visualstudio.com/docs" },
      { name: "Postman", url: "https://learning.postman.com/" },
      { name: "GitHub Copilot", url: "https://docs.github.com/en/copilot" },
    ],
  },
  {
    title: "AI & Emerging Technologies",
    icon: BrainCircuit,
    skills: [
      { name: "Generative AI", url: "https://cloud.google.com/learn/training/generative-ai" },
      { name: "Prompt Engineering", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
      { name: "LLM Integration", url: "https://platform.openai.com/docs/overview" },
      { name: "OpenAI APIs", url: "https://platform.openai.com/docs" },
      { name: "ChatGPT", url: "https://academy.openai.com/" },
      { name: "Codex", url: "https://developers.openai.com/codex/" },
      { name: "Claude", url: "https://docs.anthropic.com/" },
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
            const Icon = group.icon;

            return (
              <div key={group.title}>
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg border border-sky-400/20 bg-sky-400/10 p-2">
                    <Icon size={20} className="text-sky-400" />
                  </div>

                  <h3 className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-lg font-semibold text-transparent md:text-xl">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <a
                      key={skill.name}
                      href={skill.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Learn ${skill.name}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-gradient-to-r hover:from-sky-400 hover:to-violet-500 hover:text-slate-950 hover:shadow-lg hover:shadow-sky-400/10"
                    >
                      <span>{skill.name}</span>
                      <span className="text-xs opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={15} />
          <span>Learning resources open in a new tab.</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
