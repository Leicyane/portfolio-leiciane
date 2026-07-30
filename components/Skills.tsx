import {
  Code2,
  Database,
  Server,
  Wrench,
} from "lucide-react";

const habilidades = [
  {
    titulo: "Front-end",
    icone: Code2,
    tecnologias: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    titulo: "Back-end",
    icone: Server,
    tecnologias: [
      "Node.js",
      "Express",
      "APIs REST",
      "Prisma",
    ],
  },
  {
    titulo: "Banco de Dados",
    icone: Database,
    tecnologias: [
      "PostgreSQL",
      "MySQL",
      "SQL",
      "Prisma ORM",
    ],
  },
  {
    titulo: "Ferramentas",
    icone: Wrench,
    tecnologias: [
      "Git",
      "GitHub",
      "GitLab",
      "Vercel",
      "VS Code",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="border-t border-slate-800/70"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Habilidades
          </span>

          <h2 className="mt-3 text-4xl font-bold">
            Tecnologias que utilizo
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            Principais tecnologias utilizadas no desenvolvimento de aplicações
            modernas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {habilidades.map((item) => {
            const Icon = item.icone;

            return (
              <div
                key={item.titulo}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <Icon className="mb-5 h-10 w-10 text-cyan-400" />

                <h3 className="mb-5 text-xl font-bold">
                  {item.titulo}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {item.tecnologias.map((tec) => (
                    <span
                      key={tec}
                      className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                    >
                      {tec}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}