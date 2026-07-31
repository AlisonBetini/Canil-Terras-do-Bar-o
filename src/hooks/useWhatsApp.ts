export const KENNEL_WHATSAPP_NUMBER = "19989760135"; // Substitua pelo número real (DDI+DDD+número)

/**
 * Monta um link wa.me com mensagem pré-formatada e abre em nova aba.
 */
export function buildWhatsAppLink(message: string, phone = KENNEL_WHATSAPP_NUMBER) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function openWhatsApp(message: string, phone = KENNEL_WHATSAPP_NUMBER) {
  window.open(buildWhatsAppLink(message, phone), "_blank", "noopener,noreferrer");
}
