import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const ENDERECO = "bairro e distrito de Barão Geraldo, na cidade de Campinas, Estado de São Paulo";
const MAPS_QUERY = encodeURIComponent(ENDERECO);

export default function Location() {
  return (
    <section className="relative py-28 lg:py-36 bg-surface/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-5">Onde estamos</p>
          <h2 className="section-heading mb-8">
            Visite o canil com hora marcada.
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-gold" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-body text-parchment/90">{ENDERECO}</p>
                <p className="text-sm text-muted mt-1">
                  Visitas somente com agendamento prévio, garantindo atenção
                  exclusiva e biossegurança do plantel.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-gold" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-body text-parchment/90">
                  Segunda a sábado, 8h às 17h
                </p>
                <p className="text-sm text-muted mt-1">
                  Atendimento via WhatsApp todos os dias, das 8h às 20h.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold/40 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-gold" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-body text-parchment/90">
                  +55 (19) 99226-9312
                </p>
                <p className="text-sm text-muted mt-1">
                  contato@voneisenherz.com.br
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="min-h-[360px] rounded-sm overflow-hidden border border-line"
        >
          <iframe
            title="Localização do canil Terras do Barão"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            className="w-full h-full min-h-[360px] grayscale-[40%] contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
