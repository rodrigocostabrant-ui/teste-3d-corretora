const ITEMS = [
  { n: "01", title: "6 suítes", desc: "Amplas, com luz natural em todas as orientações." },
  { n: "02", title: "Piscina privativa", desc: "Borda infinita integrada ao paisagismo." },
  { n: "03", title: "Arquitetura contemporânea", desc: "Concreto aparente, vidro e madeira nobre." },
  { n: "04", title: "Área gourmet", desc: "Cozinha integrada, pensada para receber." },
  { n: "05", title: "Jardim privativo", desc: "Paisagismo minimalista e atemporal." },
  { n: "06", title: "Garagem ampla", desc: "Espaço para múltiplos veículos." },
];

export function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <h2 className="font-serif text-2xl text-neutral-900 sm:text-3xl">
        Destaques da residência
      </h2>
      <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item) => (
          <div key={item.n} className="border-t border-neutral-200 pt-6">
            <span className="font-serif text-sm text-neutral-400">{item.n}</span>
            <h3 className="mt-3 text-base font-medium text-neutral-900">{item.title}</h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-neutral-500">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
