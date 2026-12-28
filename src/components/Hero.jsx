import { useEffect, useState } from "react";
import profileImage from "../assets/Profile.jpg";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Download,
  Code2,
  MapPin,
  Sparkles,
} from "lucide-react";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  if (hour < 21) return "Good Evening";

  return "Good Night";
};

const Hero = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

  const formattedDate = time.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return (
    <header
      id="home"
      className="relative overflow-hidden px-5 pb-16 pt-6 md:px-[8vw] md:pb-24 md:pt-8"
    >
      {/* Background glow effects */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-sky-500/[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-violet-500/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Top information bar */}
        <div className="mb-14 flex flex-col items-center justify-between gap-4 border-b border-white/[0.07] pb-5 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={15} className="text-sky-400" />
            India
            <span className="text-slate-600">|</span>
            <span>IST {formattedTime}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {formattedDate}
          </div>
        </div>

        {/* Main Hero */}
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
          {/* Left content */}
          <div className="order-2 text-center lg:order-1 lg:text-left">
            {/* Greeting */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-4 py-2">
              <Sparkles size={15} className="text-sky-400" />
              <span className="text-xs font-medium text-sky-300">
                {getGreeting()}! Welcome to my portfolio
              </span>
            </div>

            {/* Name */}
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Vishal
              <span className="mt-1 block bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Chauhan.
              </span>
            </h1>

            {/* Designation */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="h-px w-8 bg-sky-400" />

              <h2 className="text-lg font-semibold text-slate-200 md:text-xl">
                Full Stack Software Engineer
              </h2>
            </div>

            {/* Introduction */}
            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-slate-400 md:text-base lg:mx-0">
              Passionate about building{" "}
              <span className="font-medium text-slate-200">
                modern, scalable and user-friendly applications.
              </span>{" "}
              I work with React, JavaScript, Node.js and MongoDB, while
              exploring Java, Python, AI integrations and software engineering
              concepts to create meaningful digital solutions.
            </p>

            {/* Tech stack */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {[
                "JavaScript",
                "React.js",
                "Node.js",
                "MongoDB",
                "Java",
                "Python",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-sky-400/40 hover:text-sky-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-sky-500/10 transition hover:-translate-y-1 hover:shadow-sky-500/25"
              >
                Explore My Work
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="/Vishal_Chauhan_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-1 hover:border-sky-400/40 hover:text-sky-400"
              >
                <Download size={17} />
                Resume
              </a>
            </div>

            {/* Social links */}
            <div className="mt-9 flex items-center justify-center gap-5 lg:justify-start">
              <span className="text-xs text-slate-500">CONNECT WITH ME</span>

              <a
                href="https://github.com/vishalrajput04"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-400 transition hover:-translate-y-1 hover:text-white"
              >
                <Github size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/vishal-chauhan-86134b253/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-400 transition hover:-translate-y-1 hover:text-sky-400"
              >
                <Linkedin size={21} />
              </a>
            </div>
          </div>

          {/* Right profile image */}
          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative">
              {/* Outer glow */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/10 to-violet-500/20 blur-3xl" />

              {/* Decorative rings */}
              <div className="absolute -inset-5 rounded-full border border-sky-400/20" />
              <div className="absolute -inset-10 rounded-full border border-violet-400/10" />

              {/* Image border */}
              <div className="relative rounded-full bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 p-1.5 shadow-2xl shadow-sky-500/20">
                <img
                  src={profileImage}
                  alt="Vishal Chauhan - Full Stack Software Engineer"
                  className="h-64 w-64 rounded-full border-4 border-slate-950 object-cover sm:h-72 sm:w-72 lg:h-[350px] lg:w-[350px]"
                />
              </div>

              {/* Floating developer badge */}
              <div className="absolute -bottom-3 -left-7 flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-12">
                <div className="rounded-lg bg-sky-400/10 p-2">
                  <Code2 size={21} className="text-sky-400" />
                </div>

                <div>
                  <p className="text-xs font-bold text-white">Developer</p>
                  <p className="text-[10px] text-slate-500">
                    Building & Learning
                  </p>
                </div>
              </div>

              {/* Floating availability badge */}
              <div className="absolute -right-3 top-8 rounded-xl border border-emerald-400/20 bg-slate-900/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-8">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-400">
                    Available
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-slate-500">
                  Open to opportunities
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex justify-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-slate-500 transition hover:text-sky-400"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
              Discover More
            </span>
            <ArrowDown size={18} className="animate-bounce" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
