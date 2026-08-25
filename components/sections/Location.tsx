export function Location() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <h2 className="font-serif text-2xl text-neutral-900 sm:text-3xl">Localização</h2>
          <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-neutral-600 sm:text-base">
            Situada em um enclave residencial fictício de altíssimo padrão,
            cercada por reserva verde e a poucos minutos dos principais
            centros urbanos — privacidade e conveniência em igual medida.
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden bg-[#e9e4d8]">
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(#c9c2b0_1px,transparent_1px),linear-gradient(90deg,#c9c2b0_1px,transparent_1px)] [background-size:32px_32px]" />
          <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-800" />
        </div>
      </div>
    </section>
  );
}
