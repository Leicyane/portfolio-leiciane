import Image from "next/image";

const tecnologias = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Prisma",
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-32 lg:px-12"
    >
      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 grid w-full items-center gap-14 lg:grid-cols-2">
        <div className="max-w-3xl">
          <p className="mb-6 text-base font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Olá, eu sou
        </p>

          <h1 className="text-6xl font-bold leading-tight lg:text-7xl xl:text-8xl">
          Leiciane Pires
        </h1>

          <h2 className="mt-4 text-2xl font-semibold text-slate-300 sm:text-3xl">
            Desenvolvedora Full Stack
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Formada em Análise e Desenvolvimento de Sistemas e graduanda em
            Engenharia de Software. Desenvolvo aplicações web modernas com
            React, Next.js, Node.js, TypeScript e bancos de dados.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projetos"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              Ver projetos
            </a>

            <a
              href="/curriculo-leiciane.pdf"
              download
              className="rounded-lg border border-slate-600 px-6 py-3 font-semibold transition duration-300 hover:scale-105 hover:border-cyan-400 hover:text-cyan-400"
            >
              Baixar currículo
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-300">
            {tecnologias.map((tecnologia) => (
              <span
                key={tecnologia}
                className="rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                {tecnologia}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative h-80 w-80 overflow-hidden rounded-full border-4 border-cyan-400/40 bg-slate-900 shadow-2xl shadow-cyan-500/30 sm:h-96 sm:w-96">
            <Image
            src="/foto-leiciane.jpg"
            alt="Foto de Leiciane Pires"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 400px"
            className="object-cover"
          />
          </div>
        </div>
      </div>
    </section>
  );
}