import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Dog, DogCategory } from "@/types";
import { dogsData } from "@/data/dogsData";
import { categoryFilters } from "@/data/statusMap";
import DogCard from "./DogCard";
import DogModal from "./DogModal";

export default function DogsSection() {
  const [filter, setFilter] = useState<DogCategory | "todos">("todos");
  const [selectedDog, setSelectedDog] = useState<Dog | null>(null);

  const filteredDogs = useMemo(() => {
    if (filter === "todos") return dogsData;
    return dogsData.filter((d) => d.category === filter);
  }, [filter]);

  return (
    <section id="plantel" className="relative py-28 lg:py-36 bg-surface/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <p className="eyebrow mb-5">Matrizes & Padreadores</p>
            <h2 className="section-heading max-w-2xl">
              Um plantel construído para transmitir excelência.
            </h2>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wide border transition-all duration-300 ${
                  filter === f.value
                    ? "bg-gold text-void border-gold"
                    : "border-line text-parchment/70 hover:border-gold/50 hover:text-parchment"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={filter}
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {filteredDogs.map((dog, i) => (
              <DogCard key={dog.id} dog={dog} index={i} onOpen={setSelectedDog} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredDogs.length === 0 && (
          <p className="text-center text-muted py-20">
            Nenhum exemplar encontrado nesta categoria no momento.
          </p>
        )}
      </div>

      <DogModal dog={selectedDog} onClose={() => setSelectedDog(null)} />
    </section>
  );
}
