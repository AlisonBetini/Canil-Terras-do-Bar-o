import { motion } from "framer-motion";
import { Dna, Ruler, HeartPulse } from "lucide-react";

const PILARES = [
  {
    icon: Dna,
    title: "Genética Rastreada",
    text: "Cada acasalamento é planejado com base em pedigree documentado por gerações, evitando consanguinidade e reforçando tipicidade racial.",
  },
  {
    icon: Ruler,
    title: "Padrão Estrutural",
    text: "Avaliação de conformação, ângulos e movimentação em cada exemplar do plantel, seguindo o padrão oficial da raça.",
  },
  {
    icon: HeartPulse,
    title: "Saúde Comprovada",
    text: "Exames de displasia coxofemoral, cotovelo e cardiológicos em todo reprodutor antes de qualquer cobertura autorizada.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="relative py-28 lg:py-36 bg-void">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="eyebrow mb-5">Sobre o Terras do Barão</p>
            <h2 className="section-heading">
              Décadas de tradição na criação da raça mais completa do mundo.
            </h2>
            <p className="mt-6 text-parchment/70 leading-relaxed">
              Fundado por criadores dedicados exclusivamente ao Pastor Alemão, o
              Terras do Barão nasceu da busca por reunir, em um único plantel, a
              robustez das linhagens de trabalho alemãs e o refinamento estético
              das linhas de exposição. Hoje, cada ninhada carrega esse
              compromisso duplo: temperamento confiável e beleza que honra o
              padrão da raça.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
            {PILARES.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="card-surface p-7 hover:border-gold/40 transition-colors duration-500 group"
              >
                <div className="w-11 h-11 rounded-full border border-gold/40 flex items-center justify-center mb-6 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-500">
                  <p.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl text-parchment mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-parchment/65 leading-relaxed">
                  {p.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
