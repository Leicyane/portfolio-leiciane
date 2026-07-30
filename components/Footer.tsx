import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 bg-slate-950/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 text-center md:flex-row md:text-left lg:px-12">
        <div>
          <p className="text-lg font-bold">
            Leiciane <span className="text-cyan-400">Pires</span>
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Desenvolvedora Full Stack
          </p>
        </div>

        <p className="text-sm text-slate-500">
          © 2026 Leiciane Pires. Feito com Next.js, TypeScript e Tailwind CSS.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="mailto:Leicyanen@gmail.com"
            aria-label="Enviar e-mail"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <MdEmail className="h-5 w-5" />
          </a>

          <a
            href="https://github.com/Leicyane"
            target="_blank"
            rel="noreferrer"
            aria-label="Acessar GitHub"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
           <FaGithub className="h-5 w-5" />
          </a>

          <a
            href="https://www.linkedin.com/in/leicyane-nascimento-6a9048293/?skipRedirect=true"
            aria-label="Acessar LinkedIn"
            className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}