import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { depoimentosData } from "@/data/dogsData";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = depoimentosData[index];

  function next() {
    setIndex((i) => (i + 1) % depoimentosData.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + depoimentosData.length) % depoimentosData.length);
  }

  return (
    <section id="depoimentos" className="relative py-28 lg:py-36 bg-void overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <p className="eyebrow mb-5">Depoimentos</p>
        <h2 className="section-heading mb-16">Confiança que se estende por gerações de famílias.</h2>

        <div className="relative">
          <Quote className="w-10 h-10 text-gold/25 mx-auto mb-6" strokeWidth={1} />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-display text-2xl lg:text-3xl text-parchment/90 leading-snug italic max-w-3xl mx-auto">
                "{current.quote}"
              </p>

              <div className="flex items-center justify-center gap-1 mt-7">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              <div className="flex items-center justify-center gap-3 mt-6">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-11 h-11 rounded-full object-cover border border-gold/40"
                />
                <div className="text-left">
                  <p className="text-parchment font-medium text-sm">{current.name}</p>
                  <p className="text-muted text-xs">{current.location}</p>
                </div>
              </div>
              <p className="font-mono text-[11px] text-gold/70 mt-3 tracking-wide">
                {current.dogAcquired}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={prev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-line hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {depoimentosData.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Ir para depoimento ${i + 1}`}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === index ? "bg-gold" : "bg-line"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Próximo depoimento"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-line hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
