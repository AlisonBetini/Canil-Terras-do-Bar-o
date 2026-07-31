import { motion } from "framer-motion";
import { Award } from "lucide-react";
import type { Dog } from "@/types";
import { statusMap, categoryLabel } from "@/data/statusMap";

interface DogCardProps {
  dog: Dog;
  index: number;
  onOpen: (dog: Dog) => void;
}

const toneClasses: Record<string, string> = {
  gold: "border-gold/50 text-gold bg-gold/10",
  amber: "border-amber/50 text-amber-bright bg-amber/10",
  muted: "border-muted/40 text-muted bg-muted/5",
};

export default function DogCard({ dog, index, onOpen }: DogCardProps) {
  const status = statusMap[dog.status];

  return (
    <motion.button
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      onClick={() => onOpen(dog)}
      className="group text-left card-surface overflow-hidden hover:border-gold/50 transition-colors duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={dog.images[0]}
          alt={dog.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/95 via-void/10 to-transparent" />

        <span
          className={`absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest2 px-3 py-1.5 rounded-full border ${toneClasses[status.tone]}`}
        >
          {status.label}
        </span>

        <span className="absolute top-4 right-4 text-[10px] font-mono uppercase tracking-wide px-2.5 py-1 rounded-full bg-void/60 text-parchment/70 border border-line">
          {categoryLabel[dog.category]}
        </span>

        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-display text-2xl text-parchment mb-1">{dog.name}</h3>
          <p className="text-xs font-mono text-gold/80 tracking-wide">{dog.pedigreeCode}</p>
        </div>
      </div>

      <div className="p-5 border-t border-line">
        <p className="text-xs text-muted mb-3">{dog.breedLine}</p>
        {dog.titles.length > 0 ? (
          <div className="flex items-start gap-2">
            <Award className="w-4 h-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
            <p className="text-sm text-parchment/75 leading-snug">{dog.titles.join(" · ")}</p>
          </div>
        ) : (
          <p className="text-sm text-parchment/60 italic">Ver ficha completa da ninhada</p>
        )}
      </div>
    </motion.button>
  );
}
