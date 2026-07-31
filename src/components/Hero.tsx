import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Award, Stethoscope, ArrowDown } from "lucide-react";
import { heroImages } from "@/data/dogsData";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const BADGES = [
  { icon: Award, label: "100% Pedigree CBKC" },
  { icon: ShieldCheck, label: "Linhagem Alemã de Pureza Comprovada" },
  { icon: Stethoscope, label: "Assistência Veterinária 24/7" },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-void"
    >
      {/* Carrossel de fundo */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={heroImages[index]}
            alt="Pastor Alemão do canil Terras do Barão"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-void/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-void/90 via-void/30 to-transparent" />
        <div className="absolute inset-0 noise-overlay" />
      </div>

      {/* Indicadores do carrossel */}
      <div className="absolute top-24 right-6 lg:right-10 flex flex-col gap-2 z-10">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Ir para imagem ${i + 1}`}
            className={`w-1.5 h-8 rounded-full transition-all duration-500 ${
              i === index ? "bg-gold" : "bg-parchment/20"
            }`}
          />
        ))}
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-20 pt-40 lg:pt-32 lg:pb-32 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow mb-5"
        >
          Criação de Pastores Alemães desde 2009
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-medium text-parchment leading-[1.02] max-w-4xl"
        >
          Genética de elite.
          <br />
          <span className="text-gold italic">Estrutura</span> impecável.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-7 max-w-xl text-parchment/75 text-lg leading-relaxed"
        >
          Um plantel selecionado a partir de linhagens alemãs de trabalho e
          conformação, com rastreabilidade completa de pedigree e cuidado
          veterinário contínuo — para quem não abre mão de excelência.
        </motion.p>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          {BADGES.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-2 border border-gold/30 bg-void/40 backdrop-blur-sm px-4 py-2 rounded-full"
            >
              <b.icon
                className="w-4 h-4 text-gold shrink-0"
                strokeWidth={1.75}
              />
              <span className="text-xs font-mono text-parchment/85 tracking-wide">
                {b.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <button onClick={() => scrollTo("plantel")} className="btn-gold">
            Ver Plantel
          </button>
          <button onClick={() => scrollTo("contato")} className="btn-ghost">
            Entrar em Contato
          </button>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.button
        onClick={() => scrollTo("sobre")}
        aria-label="Rolar para próxima seção"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-parchment/50"
      >
        <span className="text-[10px] font-mono tracking-widest2">ROLAR</span>
        <ArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
