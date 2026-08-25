export function HeroFallback() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f7f4ee] via-[#efece3] to-[#e7e2d6] p-6 sm:p-10 md:p-14">
      <div className="flex items-baseline gap-3 text-neutral-800">
        <span className="font-serif text-lg tracking-[0.2em] sm:text-xl">VERONA</span>
        <span className="text-[10px] tracking-[0.3em] text-neutral-500 sm:text-xs">
          PRIVATE ESTATES
        </span>
      </div>

      <div className="max-w-xl">
        <h1 className="font-serif text-3xl leading-[1.15] text-neutral-900 sm:text-4xl md:text-5xl">
          Arquitetura que redefine o extraordinário.
        </h1>
        <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-neutral-600 sm:text-base">
          Uma seleção rara de residências assinadas, onde design, luz e
          paisagem se encontram em perfeita medida.
        </p>
      </div>
    </div>
  );
}
