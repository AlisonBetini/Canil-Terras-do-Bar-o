import { z } from "zod";

export const interesseOptions = [
  { value: "reserva-filhote", label: "Reserva de Filhote" },
  { value: "cobertura", label: "Cobertura com Padreador" },
  { value: "duvidas", label: "Dúvidas Gerais" },
] as const;

// Aceita (11) 91234-5678 / (11) 1234-5678 / 11912345678, etc.
const phoneRegex = /^\(?\d{2}\)?\s?9?\d{4}-?\d{4}$/;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo (mínimo 3 caracteres)."),
  email: z
    .string()
    .trim()
    .min(1, "O e-mail é obrigatório.")
    .email("Informe um e-mail válido."),
  phone: z
    .string()
    .trim()
    .min(1, "O telefone/WhatsApp é obrigatório.")
    .regex(phoneRegex, "Informe um telefone válido, ex: (11) 91234-5678."),
  interest: z.enum(["reserva-filhote", "cobertura", "duvidas"], {
    errorMap: () => ({ message: "Selecione o tipo de interesse." }),
  }),
  message: z
    .string()
    .trim()
    .min(10, "Conte-nos um pouco mais (mínimo 10 caracteres)."),
});

export type ContactFormData = z.infer<typeof contactSchema>;
