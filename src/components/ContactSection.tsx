import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";

export default function ContactSection() {
  return (
    <SectionWrapper id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <form className="space-y-4 rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6">
          <input
            type="text"
            placeholder="Name"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400"
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-400"
          />
          <button
            type="submit"
            className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Send Message
          </button>
        </form>
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-6">
          <h3 className="text-lg font-semibold text-white">Let&apos;s build something together.</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Open to collaborations, internships, and product-focused engineering roles. Reach out on
            social platforms and I&apos;ll get back quickly.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://github.com/example"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-sky-400 hover:text-sky-300"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/example"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-700 p-3 text-slate-300 transition hover:border-sky-400 hover:text-sky-300"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
