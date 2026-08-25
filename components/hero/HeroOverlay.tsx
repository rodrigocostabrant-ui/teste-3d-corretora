"use client";

import { motion, type MotionValue } from "framer-motion";

interface HeroOverlayProps {
  hasInteracted: boolean;
  opacity: MotionValue<number>;
  isTouch: boolean;
}

export function HeroOverlay({ hasInteracted, opacity, isTouch }: HeroOverlayProps) {
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 sm:p-10 md:p-14"
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-baseline gap-3 text-neutral-800"
      >
        <span className="font-serif text-lg tracking-[0.2em] sm:text-xl">VERONA</span>
        <span className="text-[10px] tracking-[0.3em] text-neutral-500 sm:text-xs">
          PRIVATE ESTATES
        </span>
      </motion.div>

      <div className="flex flex-col items-start gap-6 sm:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <h1 className="font-serif text-3xl leading-[1.15] text-neutral-900 sm:text-4xl md:text-5xl">
            Arquitetura que redefine o extraordinário.
          </h1>
          <p className="mt-4 max-w-md text-sm font-light leading-relaxed text-neutral-600 sm:text-base">
            Uma seleção rara de residências assinadas, onde design, luz e
            paisagem se encontram em perfeita medida.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hasInteracted ? 0.45 : 0.85 }}
          transition={{ duration: 0.8, delay: hasInteracted ? 0 : 2.2 }}
          className="flex items-center gap-3 text-[11px] tracking-[0.2em] text-neutral-500 sm:text-xs"
        >
          <span className="relative flex h-px w-8 overflow-hidden bg-neutral-400/60">
            <motion.span
              className="absolute inset-y-0 left-0 w-3 bg-neutral-800"
              animate={{ x: hasInteracted ? 0 : [0, 20, 0] }}
              transition={{ duration: 1.8, repeat: hasInteracted ? 0 : Infinity, ease: "easeInOut" }}
            />
          </span>
          <span>{isTouch ? "Arraste para explorar a residência" : "Mova o cursor para explorar"}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
