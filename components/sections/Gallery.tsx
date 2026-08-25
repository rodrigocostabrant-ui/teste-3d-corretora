const FRAMES = [
  { label: "Fachada", tone: "from-[#e7e2d6] to-[#cfc9bb]" },
  { label: "Sala de estar", tone: "from-[#ded7c8] to-[#b9b3a2]" },
  { label: "Cozinha", tone: "from-[#e3ddcf] to-[#c4bcaa]" },
  { label: "Suíte principal", tone: "from-[#dfd9cd] to-[#bdb6a5]" },
  { label: "Escritório", tone: "from-[#e5e0d3] to-[#c7c0af]" },
  { label: "Área da piscina", tone: "from-[#dce4e2] to-[#aebdb9]" },
];

export function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <h2 className="font-serif text-2xl text-neutral-900 sm:text-3xl">Galeria</h2>
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FRAMES.map((frame) => (
          <div
            key={frame.label}
            className={`group relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${frame.tone}`}
          >
            <span className="absolute bottom-4 left-4 text-xs font-light tracking-[0.15em] text-neutral-700">
              {frame.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
