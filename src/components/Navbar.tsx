import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PawPrint, MessageCircle } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { openWhatsApp } from "@/hooks/useWhatsApp";

const NAV_ITEMS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "plantel", label: "Matrizes & Padreadores" },
  { id: "instalacoes", label: "Instalações" },
  { id: "depoimentos", label: "Depoimentos" },
  { id: "contato", label: "Contato" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const scrollTo = useSmoothScroll();
  const activeId = useScrollSpy(NAV_ITEMS.map((i) => i.id));

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleNavigate(id: string) {
    setOpen(false);
    scrollTo(id);
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-void/90 backdrop-blur-md border-b border-line"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 h-20">
        {/* Logo */}
        <button
          onClick={() => handleNavigate("inicio")}
          className="flex items-center gap-3 group"
          aria-label="Terras do Barão — início"
        >
          <span className="relative flex items-center justify-center w-11 h-11 border border-gold/50 rounded-full group-hover:border-gold transition-colors duration-300">
            <PawPrint className="w-5 h-5 text-gold" strokeWidth={1.5} />
          </span>
          <span className="flex flex-col items-start leading-none">
            <span className="font-display text-lg tracking-wide text-parchment">
              Terras do Barão
            </span>
            <span className="eyebrow !text-[9px] !tracking-widest2">
              Pastores Alemães
            </span>
          </span>
        </button>

        {/* Menu desktop */}
        <ul className="hidden lg:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavigate(item.id)}
                className={`relative font-body text-sm tracking-wide transition-colors duration-300 py-2 ${
                  activeId === item.id
                    ? "text-gold"
                    : "text-parchment/80 hover:text-parchment"
                }`}
              >
                {item.label}
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-gold"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <button
          onClick={() =>
            openWhatsApp(
              "Olá! Vim pelo site e gostaria de falar sobre o plantel Terras do Barão.",
            )
          }
          className="hidden lg:inline-flex items-center gap-2 border border-gold/50 text-gold px-5 py-2.5 rounded-sm text-sm font-medium tracking-wide hover:bg-gold hover:text-void transition-all duration-300"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
          Fale no WhatsApp
        </button>

        {/* Botão mobile */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-parchment"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-void border-b border-line"
          >
            <ul className="flex flex-col px-6 py-4 gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <button
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full text-left py-3 font-body text-base border-b border-line/60 ${
                      activeId === item.id ? "text-gold" : "text-parchment/85"
                    }`}
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <li className="pt-4">
                <button
                  onClick={() =>
                    openWhatsApp(
                      "Olá! Vim pelo site e gostaria de falar sobre o plantel Terras do Barão.",
                    )
                  }
                  className="btn-gold w-full"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  Fale no WhatsApp
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
