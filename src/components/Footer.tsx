import { Instagram, Youtube, PawPrint } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const LINKS = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "plantel", label: "Plantel" },
  { id: "instalacoes", label: "Instalações" },
  { id: "contato", label: "Contato" },
];

export default function Footer() {
  const scrollTo = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-void border-t border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center justify-center w-10 h-10 border border-gold/50 rounded-full">
              <PawPrint className="w-4 h-4 text-gold" strokeWidth={1.5} />
            </span>
            <span className="font-display text-lg text-parchment">
              Terras do Barão
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            Canil especializado em Pastores Alemães de linhagem alemã, com
            genética selecionada e estrutura veterinária completa.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="https://www.instagram.com/canilterrasdobarao/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-line hover:border-gold hover:text-gold transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.youtube.com/@canilterrasdobarao6571/videos"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-line hover:border-gold hover:text-gold transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Navegação</h4>
          <ul className="space-y-3">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollTo(l.id)}
                  className="text-sm text-parchment/70 hover:text-gold transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow mb-5">Atendimento</h4>
          <ul className="space-y-3 text-sm text-parchment/70">
            <li>segunda a sábado — 8h às 17h</li>
            <li>WhatsApp — (19) 99226-9312 </li>
            <li>contato@canilterrasdobarao.com.br</li>
            <li>+55 (19) 98347-5881</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted font-mono">
            © {year} Terras do Barão Pastores Alemães. Todos os direitos
            reservados.
          </p>

          <p className="text-xs text-muted font-mono">
            CBKC Registrado · CNPJ 00.000.000/0001-00
          </p>
        </div>
      </div>
    </footer>
  );
}
