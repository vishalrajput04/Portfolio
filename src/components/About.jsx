import {
  Code2,
  Laptop,
  BrainCircuit,
  Rocket,
  Database,
  Terminal,
  ArrowUpRight,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description:
        "Building responsive and scalable web applications with React.js, Node.js, Express.js and modern web technologies.",
      tags: ["React", "Node.js", "Express"],
    },
    {
      icon: Terminal,
      title: "Programming & Problem Solving",
      description:
        "Strong interest in Java, JavaScript, Python, OOP concepts, Data Structures and Algorithms.",
      tags: ["Java", "Python", "DSA"],
    },
    {
      icon: BrainCircuit,
      title: "AI & LLM Integration",
      description:
        "Exploring Generative AI, LLM APIs and intelligent features to create smarter software experiences.",
      tags: ["LLMs", "AI APIs", "Integration"],
    },
    {
      icon: Database,
      title: "Backend & Database",
      description:
        "Developing REST APIs, implementing MVC architecture and working with databases and server-side systems.",
      tags: ["MongoDB", "SQL", "REST APIs"],
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 px-5 py-20 md:px-[8vw] md:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-sky-500/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-violet-500/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-12">
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            <span className="h-px w-8 bg-sky-400" />
            Get to know me
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            About{" "}
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
              Me.
            </span>
          </h2>
        </div>

        {/* Introduction */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_0.7fr] lg:gap-16">
          <div className="space-y-5 text-[15px] leading-8 text-slate-400 md:text-base">
            <p>
              Hey! I'm{" "}
              <span className="font-semibold text-white">Vishal Chauhan</span>,
              a{" "}
              <span className="font-semibold text-sky-400">
                Full Stack Software Engineer
              </span>{" "}
              passionate about building modern web applications and solving
              real-world problems through technology.
            </p>

            <p>
              I enjoy working across the entire development process — from
              creating intuitive and responsive user interfaces to developing
              backend systems, designing REST APIs and managing databases. My
              primary development stack includes React.js, JavaScript, Node.js,
              Express.js and MongoDB.
            </p>

            <p>
              Beyond web development, I have a strong interest in programming
              fundamentals, Java, Python, Object-Oriented Programming and Data
              Structures & Algorithms. I'm also exploring AI and LLM
              integrations to build intelligent and feature-rich applications.
            </p>

            <p>
              For me, development is more than just writing code. I believe in
              learning by building, understanding how things work and
              continuously improving through practical experience. I'm always
              ready to explore new technologies, take on challenges and
              contribute to meaningful projects.
            </p>
          </div>

          {/* Developer identity card */}
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              </div>
              <Code2 size={19} className="text-sky-400" />
            </div>

            <p className="mb-2 font-mono text-xs text-slate-500">
              developer.profile
            </p>

            <h3 className="mb-1 text-2xl font-bold text-white">
              Vishal Chauhan
            </h3>

            <p className="mb-6 text-sm text-sky-400">
              Full Stack Software Engineer
            </p>

            <div className="space-y-4 border-t border-white/10 pt-5">
              <div>
                <p className="mb-1 text-xs text-slate-500">FOCUS</p>
                <p className="text-sm text-slate-300">
                  Software Development & Engineering
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs text-slate-500">TECH STACK</p>
                <p className="text-sm text-slate-300">
                  JavaScript · React · Node.js · Java
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs text-slate-500">MINDSET</p>
                <p className="text-sm text-slate-300">
                  Build · Learn · Improve · Repeat
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-emerald-400">
                Open to Opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-16">
          <div className="mb-7">
            <h3 className="text-2xl font-bold text-white">
              What I Bring to the Table
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Areas I enjoy working and growing in.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.055]"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex rounded-xl border border-sky-400/20 bg-sky-400/10 p-3">
                      <Icon
                        size={23}
                        className="text-sky-400 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-400"
                    />
                  </div>

                  <h4 className="mb-3 text-lg font-semibold text-slate-100">
                    {item.title}
                  </h4>

                  <p className="mb-5 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-400 transition-colors group-hover:border-sky-400/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
