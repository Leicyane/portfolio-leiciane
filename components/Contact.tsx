import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Download } from "lucide-react";

const contatos = [
  {
    titulo: "E-mail",
    valor: "Leicyanen@gmail.com",
    href: "mailto:Leicyanen@gmail.com",
    icone: MdEmail,
  },
  {
    titulo: "GitHub",
    valor: "github.com/Leicyane",
    href: "https://github.com/Leicyane",
    icone: FaGithub,
  },
  {
    titulo: "LinkedIn",
    valor: "Meu perfil profissional",
    href: "https://www.linkedin.com/in/leicyane-nascimento-6a9048293/",
    icone: FaLinkedin,
  },
];

export default function Contact() {
  return (
    <section id="contato" className="border-t border-slate-800/70">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/50">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative overflow-hidden p-8 sm:p-12">
              <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />

              <div className="relative z-10">
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                  Contato
                </span>

                <h2 className="mt-4 max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
                  Vamos conversar sobre uma oportunidade?
                </h2>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                  Estou aberta a oportunidades profissionais, novos projetos e
                  conexões na área de tecnologia.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="mailto:Leicyanen@gmail.com"
                    className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    <MdEmail className="h-5 w-5" />
                    Enviar e-mail
                  </a>

                  <a
                    href="/curriculo-leiciane.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-semibold transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <Download className="h-5 w-5" />
                    Baixar currículo
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 bg-slate-950/40 p-8 sm:p-12 lg:border-l lg:border-t-0">
              <div className="space-y-4">
                {contatos.map((contato) => {
                  const Icon = contato.icone;

                  return (
                    <a
                      key={contato.titulo}
                      href={contato.href}
                      target={
                        contato.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        contato.href.startsWith("http")
                          ? "noreferrer"
                          : undefined
                      }
                      className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="min-w-0">
                        <p className="font-semibold text-white">
                          {contato.titulo}
                        </p>

                        <p className="truncate text-sm text-slate-400 transition group-hover:text-cyan-400">
                          {contato.valor}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-green-400/20 bg-green-400/5 p-5">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />

                  <p className="font-medium text-green-300">
                    Disponível para oportunidades
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}