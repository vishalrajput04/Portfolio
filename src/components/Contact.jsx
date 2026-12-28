import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  MessageSquare,
  Send,
  User,
  ArrowUpRight,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Phone,
} from "lucide-react";

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_0521iog",
        "template_hi0f6qu",
        formRef.current,
        {
          publicKey: "YafjgJ7Wdom3uWua4",
        },
      );

      setStatus("success");
      formRef.current.reset();
    } catch (error) {
      console.error("FAILED...", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-600 outline-none transition-all duration-300 hover:border-white/20 focus:border-sky-400/60 focus:bg-sky-400/[0.03] focus:ring-4 focus:ring-sky-400/[0.07]";

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 py-20 md:px-[8vw] md:py-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-sky-500/[0.07] blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-violet-500/[0.07] blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-12">
          <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sky-400">
            <span className="h-px w-8 bg-sky-400" />
            Let's connect
          </span>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Get In{" "}
            <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
              Touch.
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            Have a project in mind, an exciting opportunity, or just want to
            connect? I'd love to hear from you. Let's create something
            meaningful together.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left side */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 md:p-8">
            <div>
              <div className="mb-6 inline-flex rounded-xl border border-sky-400/20 bg-sky-400/10 p-3">
                <Sparkles size={25} className="text-sky-400" />
              </div>

              <h3 className="mb-3 text-2xl font-bold text-white">
                Let's build something great.
              </h3>

              <p className="text-sm leading-7 text-slate-400">
                I'm always open to discussing software development,
                collaboration, internships and new career opportunities. Feel
                free to drop me a message.
              </p>

              {/* Email */}
              <a
                href="mailto:vishalchauhan0195@gmail.com"
                className="group mt-8 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-400/40"
              >
                <div className="rounded-lg bg-sky-400/10 p-3">
                  <Mail size={20} className="text-sky-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs text-slate-500">EMAIL ME AT</p>
                  <p className="break-all text-sm font-medium text-slate-200">
                    vishalchauhan0195@gmail.com
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-slate-500 transition group-hover:text-sky-400"
                />
              </a>

              {/* Phone */}
              <a
                href="tel:+917818062602"
                className="group mt-3 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-sky-400/40"
              >
                <div className="rounded-lg bg-violet-400/10 p-3">
                  <Phone size={20} className="text-violet-400" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="mb-1 text-xs text-slate-500">CALL ME</p>
                  <p className="text-sm font-medium text-slate-200">
                    +91 7818062602
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-slate-500 transition group-hover:text-violet-400"
                />
              </a>
            </div>

            {/* Availability */}
            <div className="mt-10">
              <div className="mb-7 flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>

                <span className="text-sm font-medium text-emerald-400">
                  Open to Opportunities
                </span>
              </div>

              <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Find me on
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/vishalrajput04"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-slate-400 transition hover:border-sky-400/40 hover:text-sky-400"
                >
                  <Github size={20} />
                </a>

                <a
                  href="https://www.linkedin.com/in/vishal-chauhan-86134b253/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-slate-400 transition hover:border-sky-400/40 hover:text-sky-400"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/10 md:p-9">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white">
                Send me a message
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-slate-500"
                  />

                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or opportunity..."
                    required
                    rows={5}
                    className={`${inputStyle} resize-y pl-11`}
                  />
                </div>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={isSending}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-sky-400 to-violet-500 px-6 py-4 font-bold text-slate-950 shadow-lg shadow-sky-500/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-sky-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSending ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-900/30 border-t-slate-950" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={18}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </>
                )}
              </button>

              {/* Success */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4 text-sm text-emerald-400"
                >
                  <CheckCircle2 size={20} className="shrink-0" />
                  <p>
                    Message sent successfully! Thanks for reaching out. I'll get
                    back to you soon.
                  </p>
                </div>
              )}

              {/* Error */}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm text-red-400"
                >
                  <AlertCircle size={20} className="shrink-0" />
                  <p>
                    Something went wrong. Please try again or contact me
                    directly through email.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Vishal Chauhan. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
