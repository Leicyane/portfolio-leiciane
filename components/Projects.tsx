const projetos = [
  {
    titulo: "Portal SEAGA",
    descricao:
      "Sistema corporativo desenvolvido para apoiar a gestão de contratos, reuniões, indicadores, alertas e outras rotinas administrativas.",
    tecnologias: ["Next.js", "React", "Node.js", "Prisma", "PostgreSQL"],
    status: "Projeto institucional",
    github: null,
    demonstracao: null,
  },
  {
    titulo: "Academia do Promotor",
    descricao:
      "Plataforma de treinamento para promotores de vendas, com módulos de aprendizagem, questionários, progresso, XP e simulador de planograma.",
    tecnologias: ["Next.js", "TypeScript", "MUI", "Prisma", "PostgreSQL"],
    status: "Em desenvolvimento",
    github: "https://github.com/Leicyane",
    demonstracao: null,
  },
  {
    titulo: "VivaLeve",
    descricao:
      "Aplicação web voltada para organização, bem-estar e acompanhamento de hábitos, criada com foco em experiência simples e intuitiva.",
    tecnologias: ["React", "Next.js", "TypeScript", "Node.js"],
    status: "Projeto pessoal",
    github: "https://github.com/Leicyane",
    demonstracao: null,
  },
];

export default function Projects() {
  return (
    <section
      id="projetos"
      className="border-t border-slate-800/70 bg-slate-950/30"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-14 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Projetos
          </span>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Soluções que desenvolvi
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Alguns projetos que representam minha experiência com
            desenvolvimento Front-end, Back-end, bancos de dados e criação de
            interfaces modernas.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {projetos.map((projeto, index) => (
            <article
              key={projeto.titulo}
              className="group flex min-h-[430px] flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/70 hover:shadow-2xl hover:shadow-cyan-500/10"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-slate-800 bg-gradient-to-br from-cyan-500/20 via-slate-900 to-blue-500/10">
                <span className="text-6xl font-bold text-cyan-400/20">
                  0{index + 1}
                </span>

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.15),transparent_65%)]" />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <span className="mb-4 w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                  {projeto.status}
                </span>

                <h3 className="text-2xl font-bold transition group-hover:text-cyan-400">
                  {projeto.titulo}
                </h3>

                <p className="mt-4 flex-1 leading-7 text-slate-400">
                  {projeto.descricao}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {projeto.tecnologias.map((tecnologia) => (
                    <span
                      key={tecnologia}
                      className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
                    >
                      {tecnologia}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {projeto.github ? (
                    <a
                      href={projeto.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      Ver GitHub
                    </a>
                  ) : (
                    <span className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-500">
                      Código privado
                    </span>
                  )}

                  {projeto.demonstracao && (
                    <a
                      href={projeto.demonstracao}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      Ver projeto
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}