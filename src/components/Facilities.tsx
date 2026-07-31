import { motion } from "framer-motion";
import { instalacoesData } from "@/data/dogsData";

export default function Facilities() {
  return (
    <section id="instalacoes" className="relative py-28 lg:py-36 bg-void">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-16">
          <p className="eyebrow mb-5">Estrutura</p>
          <h2 className="section-heading">Instalações pensadas para o bem-estar do plantel.</h2>
          <p className="mt-6 text-parchment/70 leading-relaxed">
            Cada ambiente do canil foi projetado com base técnica veterinária,
            do parto ao condicionamento físico dos adultos reprodutores.
          </p>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {instalacoesData.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <div className={`relative aspect-[4/3] overflow-hidden rounded-sm ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 border border-gold/20" />
              </div>

              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="font-mono text-6xl lg:text-7xl text-gold/25 font-medium">
                  {item.step}
                </span>
                <h3 className="font-display text-3xl text-parchment mt-2 mb-4">{item.title}</h3>
                <p className="text-parchment/70 leading-relaxed max-w-md">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
