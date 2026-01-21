import { SiTailwindcss, SiReact } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Building2 } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t px-6 py-10 text-slate-500">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* LEFT — APP IDENTITY */}
          <div className="flex items-center gap-3">
            <div className="bg-purple-500/10 p-2 rounded-lg">
              <Building2 className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-sm">
              <span className="font-semibold text-slate-700">CityConnect</span>
              <span className="mx-2 text-slate-300">·</span>
              <span className="text-xs">Urban events & traffic insights</span>
            </div>
          </div>

          {/* CENTER — TECH STACK */}
          <div className="flex items-center gap-4 text-slate-400">
            <SiReact title="React" size={16} />
            <SiTailwindcss title="Tailwind CSS" size={16} />
            <span className="text-xs tracking-wide">v1.0.0</span>
          </div>

          {/* RIGHT — SOCIAL */}
          <div className="flex items-center gap-4 text-slate-500">
            <a
              href="https://github.com/TY-gregory"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-700 transition"
            >
              <FaGithub size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/gregorio-bruni-369073186/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </div>

        {/* BOTTOM ROW — COPYRIGHT */}
        <div className="flex justify-center md:justify-between items-center text-xs text-slate-400 border-t border-slate-100 pt-4">
          <span>
            © {year} <strong className="font-medium">Gregorio Bruni</strong>.
            All rights reserved.
          </span>

          <span className="hidden md:inline text-slate-300">
            Built with React
          </span>
        </div>
      </div>
    </footer>
  );
}
