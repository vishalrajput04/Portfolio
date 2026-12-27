
import {
  Code2,
  Laptop,
  BrainCircuit,
  Rocket,
} from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description:
        "Building end-to-end web applications using React, Node.js, Express.js and MongoDB.",
    },
    {
      icon: Laptop,
      title: "Software Engineering",
      description:
        "Working with Java, Python, OOP, DSA, REST APIs and MVC architecture.",
    },
    {
      icon: BrainCircuit,
      title: "AI & LLM Integration",
      description:
        "Exploring Generative AI, LLM APIs and AI-powered software applications.",
    },
    {
      icon: Rocket,
      title: "Continuous Learning",
      description:
        "Improving technical skills by building practical projects and exploring emerging technologies.",
    },
  ];

  return (
    <section
      id="about"
      className="border-t border-white/10 px-5 py-16 md:px-[8vw]"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          About Me
        </h2>

        <div className="space-y-5 text-base leading-8 text-slate-400">
          <p>
            I'm a <span className="font-semibold text-sky-400">
              Full Stack Software Engineer
            </span>{" "}
            passionate about designing and developing modern, scalable and
            user-friendly software applications. I enjoy working across the
            frontend and backend to transform ideas into practical solutions.
          </p>

          <p>
            My technical experience includes the MERN stack, JavaScript,
            React.js, Node.js, Express.js, MongoDB and SQL. I also have
            knowledge of Java, Python, Object-Oriented Programming, Data
            Structures and Algorithms, REST APIs and MVC architecture.
          </p>

          <p>
            I enjoy building real-world projects involving full-stack
            development, real-time communication, database integration and
            AI-powered features. I have also explored LLM API integration
            and development tools such as GitHub Copilot, Codex and Claude.
          </p>

          <p>
            I'm continuously learning, improving my problem-solving abilities
            and exploring new technologies to grow as a software engineer.
            I'm interested in opportunities where I can contribute to
            development teams, work on meaningful products and grow through
            practical engineering experience.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-white/[0.07]"
              >
                <div className="mb-3 inline-flex rounded-xl border border-sky-400/20 bg-sky-400/10 p-3">
                  <Icon
                    size={22}
                    className="text-sky-400 transition group-hover:scale-110"
                  />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-slate-200">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
