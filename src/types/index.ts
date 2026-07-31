export type DogCategory = "padreador" | "matriz" | "filhote";

export type DogStatus =
  | "disponivel-cobertura"
  | "ninhada-prevista"
  | "reservado"
  | "disponivel-filhote"
  | "indisponivel";

export interface PedigreeEntry {
  label: string; // ex: "Pai", "Avô Paterno"
  name: string;
  titles?: string;
}

export interface Dog {
  id: string;
  name: string;
  category: DogCategory;
  status: DogStatus;
  breedLine: string; // ex: "Linhagem de Trabalho Alemã (DDR/West)"
  birthDate: string; // ISO
  coatColor: string;
  hipScore?: string; // ex: "A1 (Normal)"
  titles: string[];
  pedigreeCode: string; // registro CBKC
  description: string;
  images: string[];
  pedigree: PedigreeEntry[];
  height?: string;
  weight?: string;
}

export interface InstalacaoItem {
  id: string;
  step: string; // 01, 02...
  title: string;
  description: string;
  image: string;
}

export interface Depoimento {
  id: string;
  name: string;
  location: string;
  quote: string;
  dogAcquired: string;
  rating: number;
  avatar: string;
}
