export default function About() {
  return (
    <section
      id="sobre"
      className="mx-auto max-w-7xl px-6 py-24 lg:px-12"
    >
      <div className="mb-14">
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Sobre mim
        </span>

        <h2 className="mt-3 text-4xl font-bold">
          Quem é Leiciane Pires?
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-lg leading-9 text-slate-300">
            Sou desenvolvedora Full Stack apaixonada por tecnologia e por criar
            soluções que realmente fazem diferença. Gosto de transformar ideias
            em aplicações modernas, intuitivas e eficientes.
          </p>

          <p className="mt-6 text-lg leading-9 text-slate-300">
            Tenho experiência no desenvolvimento de sistemas utilizando React,
            Next.js, Node.js, TypeScript, Prisma e PostgreSQL, sempre buscando
            escrever código limpo, organizado e escalável.
          </p>

          <p className="mt-6 text-lg leading-9 text-slate-300">
            Atualmente continuo evoluindo como desenvolvedora, estudando novas
            tecnologias e construindo projetos para ampliar minha experiência e
            entregar soluções cada vez melhores.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-2xl font-bold text-cyan-400">+2</h3>
            <p className="mt-2 text-slate-300">
              Projetos completos desenvolvidos
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-2xl font-bold text-cyan-400">
              Full Stack
            </h3>
            <p className="mt-2 text-slate-300">
              Desenvolvimento Front-end e Back-end
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-2xl font-bold text-cyan-400">
              Aprendizado Contínuo
            </h3>
            <p className="mt-2 text-slate-300">
              Sempre estudando novas tecnologias e boas práticas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}