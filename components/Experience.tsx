import { BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";

const experiencias = [
  {
    periodo: "Atual",
    titulo: "Estagiária de Desenvolvimento",
    empresa: "SEAGA",
    descricao:
      "Atuação no desenvolvimento e manutenção de sistemas web, implementação de novas funcionalidades, integração com bancos de dados e melhoria de interfaces.",
    icone: BriefcaseBusiness,
  },
  {
    periodo: "Projetos",
    titulo: "Desenvolvimento Full Stack",
    empresa: "Projetos profissionais e pessoais",
    descricao:
      "Criação de aplicações completas utilizando React, Next.js, TypeScript, Node.js, Prisma, PostgreSQL e MySQL.",
    icone: Code2,
  },
  {
    periodo: "Formação",
    titulo: "Engenharia de Software",
    empresa: "Estácio",
    descricao:
      "Graduanda em Engenharia de Software e formada em Análise e Desenvolvimento de Sistemas.",
    icone: GraduationCap,
  },
];

export default function Experience() {
  return (
    <section
      id="experiencia"
      className="border-t border-slate-800/70 bg-slate-950/30"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-14 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Experiência
          </span>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Minha trajetória profissional
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Experiências, projetos e formação que contribuíram para minha
            evolução como desenvolvedora Full Stack.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-slate-800 md:left-1/2" />

          <div className="space-y-10">
            {experiencias.map((experiencia, index) => {
              const Icon = experiencia.icone;
              const ladoDireito = index % 2 !== 0;

              return (
                <article
                  key={`${experiencia.titulo}-${experiencia.empresa}`}
                  className="relative grid gap-8 md:grid-cols-2"
                >
                  <div
                    className={`ml-16 md:ml-0 ${
                      ladoDireito
                        ? "md:col-start-2 md:pl-12"
                        : "md:pr-12 md:text-right"
                    }`}
                  >
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-xl hover:shadow-cyan-500/10">
                      <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400">
                        {experiencia.periodo}
                      </span>

                      <h3 className="mt-3 text-2xl font-bold">
                        {experiencia.titulo}
                      </h3>

                      <p className="mt-2 font-medium text-slate-300">
                        {experiencia.empresa}
                      </p>

                      <p className="mt-4 leading-7 text-slate-400">
                        {experiencia.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="absolute left-0 top-7 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-[#07111f] text-cyan-400 shadow-lg shadow-cyan-500/10 md:left-1/2 md:-translate-x-1/2">
                    <Icon className="h-5 w-5" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}