import { ExternalLink, Github } from "lucide-react";

const githubProfile = "https://github.com/vishalrajput04";

const projects = [
  {
    title: "CourseHub",
    description:
      "A full-stack online course platform featuring user authentication, course management and enrollment functionality.",
    github: "https://github.com/vishalrajput04/CourseHub",
    live: "https://course-hub-xi.vercel.app/",
    status: "Completed",
  },
  {
    title: "ContextAI",
    description:
      "An AI-powered conversational assistant built with the MERN stack, OpenAI APIs and a multi-agent architecture for context-aware interactions.",
    github: githubProfile,
    live: githubProfile,
    status: "In Progress",
  },
  {
    title: "VoiceMeet",
    description:
      "A real-time video conferencing application featuring WebRTC, Socket.IO, live captions, screen sharing and multilingual communication capabilities.",
    github: "https://github.com/vishalrajput04/VoiceMeet",
    live: githubProfile,
    status: "Completed",
  },
  {
    title: "Amazon Clone",
    description:
      "An e-commerce website inspired by Amazon, featuring a responsive interface and modern frontend development technologies.",
    github: githubProfile,
    live: "https://vishalrajput04.github.io/amazon-clone/",
    status: "Completed",
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive personal portfolio built with React, Vite and Tailwind CSS to showcase my technical skills, projects and development journey.",
    github: "https://github.com/vishalrajput04/Portfolio",
    live: "https://vishal-portfolio-lac-eight.vercel.app/",
    status: "Completed",
  },
  {
    title: "AeroConnect",
    description:
      "A full-stack, real-time airport systems integration platform designed to connect flight management, gate operations, baggage tracking, and passenger information systems through a centralized dashboard. Built with React, Node.js, Express, MongoDB, and Socket.IO, it focuses on aviation API integration, real-time event processing, and operational data synchronization.",
    github: githubProfile,
    live: githubProfile,
    status: "In Progress",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="border-t border-white/10 px-5 py-16 md:px-[8vw]"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          Projects
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-2 hover:border-sky-400 hover:shadow-xl hover:shadow-sky-400/10"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-2xl font-bold text-sky-400">
                  {project.title}
                </h3>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    project.status === "Upcoming"
                      ? "bg-violet-500/15 text-violet-400"
                      : project.status === "In Progress"
                        ? "bg-yellow-500/15 text-yellow-400"
                        : "bg-emerald-500/15 text-emerald-400"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="min-h-24 leading-7 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-sky-400 hover:text-white"
                >
                  <ExternalLink size={18} />
                  Live
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-slate-300 hover:text-white"
                >
                  <Github size={18} />
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
