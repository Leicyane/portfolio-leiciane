export default function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-800/70 bg-[#07111f]/80 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        <a
          href="#inicio"
          className="text-xl font-bold text-white transition hover:text-cyan-400"
        >
          Leiciane<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#sobre"
            className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            Sobre
          </a>

          <a
            href="#projetos"
            className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            Projetos
          </a>

          <a
            href="#experiencia"
            className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            Experiência
          </a>
          <a
            href="#habilidades"
            className="transition hover:text-cyan-400"
          >
            Habilidades
          </a>

          <a
            href="#contato"
            className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
          >
            Contato
          </a>
        </div>

        <a
          href="https://github.com/Leicyane"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-cyan-400 px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
        >
          GitHub
        </a>
        
      </nav>
    </header>
  );
}