export function CTA() {
  return (
    <section className="border-t border-neutral-200 bg-[#111110] py-24 text-center sm:py-32">
      <h2 className="font-serif text-2xl text-neutral-50 sm:text-3xl">
        Agende uma visita privada.
      </h2>
      <p className="mx-auto mt-4 max-w-sm text-sm font-light text-neutral-400">
        Um consultor Verona conduzirá uma experiência exclusiva, sob medida
        para você.
      </p>
      <button
        type="button"
        className="mt-10 border border-neutral-100/30 px-8 py-3 text-xs tracking-[0.2em] text-neutral-50 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
      >
        SOLICITAR VISITA
      </button>
    </section>
  );
}
