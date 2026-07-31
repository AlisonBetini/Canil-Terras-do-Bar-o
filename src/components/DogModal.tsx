import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import type { Dog } from "@/types";
import { statusMap, categoryLabel } from "@/data/statusMap";
import { openWhatsApp } from "@/hooks/useWhatsApp";

interface DogModalProps {
  dog: Dog | null;
  onClose: () => void;
}

export default function DogModal({ dog, onClose }: DogModalProps) {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [dog]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (dog) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [dog, onClose]);

  if (!dog) return null;
  const status = statusMap[dog.status];

  function next() {
    if (!dog) return;
    setImgIndex((i) => (i + 1) % dog.images.length);
  }
  function prev() {
    if (!dog) return;
    setImgIndex((i) => (i - 1 + dog.images.length) % dog.images.length);
  }

  return (
    <AnimatePresence>
      {dog && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 lg:p-8"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-void/90 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label={`Ficha de ${dog.name}`}
            className="relative z-10 w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-surface border border-line rounded-sm grid lg:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Fechar"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-void/70 border border-line text-parchment hover:border-gold hover:text-gold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Galeria */}
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full bg-void">
              <img
                src={dog.images[imgIndex]}
                alt={`${dog.name} — foto ${imgIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {dog.images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-void/60 border border-line text-parchment hover:border-gold hover:text-gold"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-void/60 border border-line text-parchment hover:border-gold hover:text-gold"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {dog.images.map((_, i) => (
                      <span
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          i === imgIndex ? "bg-gold" : "bg-parchment/30"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Ficha técnica */}
            <div className="p-7 lg:p-9">
              <span className="eyebrow">{categoryLabel[dog.category]}</span>
              <h2 className="font-display text-3xl lg:text-4xl text-parchment mt-2">{dog.name}</h2>
              <p className="font-mono text-xs text-gold/80 mt-1">{dog.pedigreeCode}</p>

              <span
                className={`inline-block mt-4 text-[10px] font-mono uppercase tracking-widest2 px-3 py-1.5 rounded-full border ${
                  status.tone === "gold"
                    ? "border-gold/50 text-gold bg-gold/10"
                    : status.tone === "amber"
                    ? "border-amber/50 text-amber-bright bg-amber/10"
                    : "border-muted/40 text-muted bg-muted/5"
                }`}
              >
                {status.label}
              </span>

              <p className="mt-5 text-parchment/70 leading-relaxed text-sm">{dog.description}</p>

              {/* Dados técnicos */}
              <dl className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-line font-mono text-xs">
                <div>
                  <dt className="text-muted uppercase tracking-wide mb-1">Linhagem</dt>
                  <dd className="text-parchment/85">{dog.breedLine}</dd>
                </div>
                <div>
                  <dt className="text-muted uppercase tracking-wide mb-1">Pelagem</dt>
                  <dd className="text-parchment/85">{dog.coatColor}</dd>
                </div>
                {dog.hipScore && (
                  <div>
                    <dt className="text-muted uppercase tracking-wide mb-1">Avaliação de Quadril</dt>
                    <dd className="text-parchment/85">{dog.hipScore}</dd>
                  </div>
                )}
                {dog.height && (
                  <div>
                    <dt className="text-muted uppercase tracking-wide mb-1">Altura / Peso</dt>
                    <dd className="text-parchment/85">
                      {dog.height} / {dog.weight}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Pedigree resumido — usa o motivo assinatura da linha de genealogia */}
              {dog.pedigree.length > 0 && (
                <div className="mt-7 pt-6 border-t border-line">
                  <h3 className="eyebrow mb-4">Pedigree Resumido</h3>
                  <ul className="relative pl-6 pedigree-rule-left space-y-4">
                    {dog.pedigree.map((p) => (
                      <li key={p.label} className="pedigree-node">
                        <p className="text-[11px] font-mono uppercase tracking-wide text-gold/70">
                          {p.label}
                        </p>
                        <p className="text-sm text-parchment/90">{p.name}</p>
                        {p.titles && <p className="text-xs text-muted">{p.titles}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                onClick={() =>
                  openWhatsApp(
                    `Olá! Tenho interesse em ${dog.name} (${dog.pedigreeCode}) e gostaria de mais informações.`
                  )
                }
                className="btn-gold w-full mt-8"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                Perguntar sobre {dog.name.split(" ")[0]}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
