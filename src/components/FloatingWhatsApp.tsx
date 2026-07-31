import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { openWhatsApp } from "@/hooks/useWhatsApp";

export default function FloatingWhatsApp() {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      onClick={() =>
        openWhatsApp(
          "Olá! Vim pelo site e gostaria de falar sobre o plantel Terras do Barão.",
        )
      }
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gold text-void flex items-center justify-center shadow-gold hover:bg-amber-bright transition-colors"
    >
      <MessageCircle className="w-6 h-6" strokeWidth={1.75} />
    </motion.button>
  );
}
