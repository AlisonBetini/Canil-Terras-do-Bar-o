import type { DogStatus, DogCategory } from "@/types";

export const statusMap: Record<DogStatus, { label: string; tone: "gold" | "amber" | "muted" }> = {
  "disponivel-cobertura": { label: "Disponível para Cobertura", tone: "gold" },
  "ninhada-prevista": { label: "Ninhada Prevista", tone: "amber" },
  "reservado": { label: "Reservado", tone: "muted" },
  "disponivel-filhote": { label: "Filhotes Disponíveis", tone: "gold" },
  "indisponivel": { label: "Indisponível", tone: "muted" },
};

export const categoryLabel: Record<DogCategory, string> = {
  padreador: "Padreador",
  matriz: "Matriz",
  filhote: "Filhotes",
};

export const categoryFilters: { value: DogCategory | "todos"; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "padreador", label: "Padreadores" },
  { value: "matriz", label: "Matrizes" },
  { value: "filhote", label: "Filhotes Disponíveis" },
];
