import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Loader2,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  contactSchema,
  interesseOptions,
  type ContactFormData,
} from "@/schemas/contactSchema";
import { maskPhone } from "@/hooks/usePhoneMask";
import { buildWhatsAppLink } from "@/hooks/useWhatsApp";

type SubmitStatus = "idle" | "sending" | "success" | "error";

const interestLabelMap = Object.fromEntries(
  interesseOptions.map((o) => [o.value, o.label]),
) as Record<ContactFormData["interest"], string>;

export default function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      interest: "reserva-filhote",
      message: "",
    },
  });

  function buildWhatsAppMessage(data: ContactFormData) {
    return [
      "Olá! Vim pelo site do Terras do Barão e gostaria de falar sobre:",
      `• Nome: ${data.fullName}`,
      `• E-mail: ${data.email}`,
      `• Telefone: ${data.phone}`,
      `• Interesse: ${interestLabelMap[data.interest]}`,
      `• Mensagem: ${data.message}`,
    ].join("\n");
  }

  async function onSubmit(data: ContactFormData) {
    setStatus("sending");
    setWhatsappHref(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: data.fullName,
            from_email: data.email,
            phone: data.phone,
            interest: interestLabelMap[data.interest],
            message: data.message,
          },
          { publicKey },
        );
      } else {
        // Sem credenciais configuradas: não falha a UX, apenas loga para o dev.
        console.warn(
          "EmailJS não configurado (.env). Pulei o envio real de e-mail — configure VITE_EMAILJS_* para ativar.",
        );
      }

      setWhatsappHref(buildWhatsAppLink(buildWhatsAppMessage(data)));
      setStatus("success");
      reset();
    } catch (err) {
      console.error("Falha ao enviar e-mail:", err);
      setStatus("error");
    }
  }

  return (
    <section id="contato" className="relative py-28 lg:py-36 bg-surface/40">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="eyebrow mb-5">Reserva & Contato</p>
          <h2 className="section-heading">
            Dê o primeiro passo para o seu novo Pastor Alemão.
          </h2>
          <p className="mt-6 text-parchment/70 max-w-xl mx-auto leading-relaxed">
            Preencha o formulário abaixo. Nossa equipe responde por e-mail e, se
            preferir, você pode enviar os mesmos dados diretamente pelo WhatsApp
            com um clique.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="card-surface p-7 lg:p-10 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-mono uppercase tracking-wide text-muted mb-2"
              >
                Nome completo
              </label>
              <input
                id="fullName"
                type="text"
                {...register("fullName")}
                placeholder="Seu nome completo"
                className="w-full bg-void border border-line focus:border-gold rounded-sm px-4 py-3 text-parchment placeholder:text-muted/60 outline-none transition-colors"
              />
              {errors.fullName && (
                <p className="text-xs text-red-400 mt-1.5">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono uppercase tracking-wide text-muted mb-2"
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                {...register("email")}
                placeholder="voce@email.com"
                className="w-full bg-void border border-line focus:border-gold rounded-sm px-4 py-3 text-parchment placeholder:text-muted/60 outline-none transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-red-400 mt-1.5">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-mono uppercase tracking-wide text-muted mb-2"
              >
                Telefone / WhatsApp
              </label>
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    value={field.value}
                    onChange={(e) => field.onChange(maskPhone(e.target.value))}
                    placeholder="(11) 91234-5678"
                    className="w-full bg-void border border-line focus:border-gold rounded-sm px-4 py-3 text-parchment placeholder:text-muted/60 outline-none transition-colors"
                  />
                )}
              />
              {errors.phone && (
                <p className="text-xs text-red-400 mt-1.5">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="interest"
                className="block text-xs font-mono uppercase tracking-wide text-muted mb-2"
              >
                Tipo de interesse
              </label>
              <select
                id="interest"
                {...register("interest")}
                className="w-full bg-void border border-line focus:border-gold rounded-sm px-4 py-3 text-parchment outline-none transition-colors appearance-none"
              >
                {interesseOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.interest && (
                <p className="text-xs text-red-400 mt-1.5">
                  {errors.interest.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-mono uppercase tracking-wide text-muted mb-2"
            >
              Mensagem
            </label>
            <textarea
              id="message"
              rows={5}
              {...register("message")}
              placeholder="Conte-nos o que procura: sexo, cor, linhagem de preferência, prazos..."
              className="w-full bg-void border border-line focus:border-gold rounded-sm px-4 py-3 text-parchment placeholder:text-muted/60 outline-none transition-colors resize-none"
            />
            {errors.message && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gold flex-1 disabled:opacity-60"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Enviando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" strokeWidth={1.75} /> Enviar
                  Solicitação
                </>
              )}
            </button>

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex-1"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                Confirmar também no WhatsApp
              </a>
            )}
          </div>

          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-gold bg-gold/10 border border-gold/30 rounded-sm px-4 py-3"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Solicitação enviada com sucesso! Em breve entraremos em contato.
            </motion.div>
          )}
          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-sm text-red-300 bg-red-950/30 border border-red-800/40 rounded-sm px-4 py-3"
            >
              <XCircle className="w-4 h-4 shrink-0" />
              Não foi possível enviar agora. Tente novamente ou use o WhatsApp
              no topo da página.
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
