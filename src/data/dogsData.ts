import type { Dog, InstalacaoItem, Depoimento } from "@/types";
import foto1 from "../assets/imagens pastor-alemão/foto1.jpg"
import foto2 from "../assets/imagens pastor-alemão/foto2.jpeg"
import foto3 from "../assets/imagens pastor-alemão/foto3.webp"
import foto6 from "../assets/imagens pastor-alemão/foto6.jpg"
import foto7 from "../assets/imagens pastor-alemão/foto10.webp"
import foto8 from "../assets/imagens pastor-alemão/foto11.jpg"
import foto9 from "../assets/imagens pastor-alemão/foto12.jpg"
import foto10 from "../assets/imagens pastor-alemão/foto13.jpg"
import foto11 from "../assets/imagens pastor-alemão/foto14.jpg"
import foto12 from "../assets/imagens pastor-alemão/foto15.jpg"
import foto13 from "../assets/imagens pastor-alemão/foto16.jpg"
import foto15 from "../assets/imagens pastor-alemão/foto18.jpg"
import foto16 from "../assets/imagens pastor-alemão/foto19.jpg"
import foto17 from "../assets/imagens pastor-alemão/foto20.webp"
import foto18 from "../assets/imagens pastor-alemão/foto21.jpeg"
import foto19 from "../assets/imagens pastor-alemão/foto23.jpg"
import foto20 from "../assets/imagens pastor-alemão/foto24.jpeg"
import foto21 from "../assets/imagens pastor-alemão/foto25.jpg"

const ImagensHome = [foto2, foto3, foto1]

export const dogsData: Dog[] = [
  {
    id: "thor-von-eisenherz",
    name: "Thor Terras do Barão",
    category: "padreador",
    status: "disponivel-cobertura",
    breedLine: "Linhagem de Trabalho Alemã (DDR/West)",
    birthDate: "2021-03-14",
    coatColor: "Preto e fogo (sela)",
    hipScore: "A1 (Normal — sem displasia)",
    titles: ["SchH3", "IPO3", "Campeão Regional de Conformação 2023"],
    pedigreeCode: "CBKC 118.402-PA",
    height: "66 cm",
    weight: "42 kg",
    description:
      "Thor é o pilar genético do plantel: temperamento equilibrado, coragem e obediência excepcionais, com estrutura óssea densa e movimentação de reach impecável. Aprovado em teste de quadril e cotovelo, transmite tipicidade racial com consistência às ninhadas.",
    images: [foto1, foto2, foto3],
    pedigree: [
      { label: "Pai", name: "Odin von Kriegsblut", titles: "SchH3, VA1" },
      { label: "Mãe", name: "Freya vom Schwarzwald", titles: "IPO2" },
      { label: "Avô paterno", name: "Zeus von Kriegsblut", titles: "VA2" },
      { label: "Avó paterna", name: "Hela vom Eisental", titles: "SchH3" },
    ],
  },
  {
    id: "bruno-vom-koenigsberg",
    name: "Bruno vom Königsberg",
    category: "padreador",
    status: "ninhada-prevista",
    breedLine: "Linhagem Mista (Trabalho + Show alemão)",
    birthDate: "2020-08-02",
    coatColor: "Cinza lobo (sable)",
    hipScore: "A1 (Normal)",
    titles: ["IPO2", "Melhor Macho — Expo Nacional 2022"],
    pedigreeCode: "CBKC 117.905-PA",
    height: "65 cm",
    weight: "40 kg",
    description:
      "Estrutura harmônica e ângulos clássicos de show line, sem abrir mão de energia e drive de trabalho. Bruno é referência em cabeça expressiva e pigmentação, reforçando qualidade estética nas ninhadas.",
    images: [foto19, foto21, foto6],
    pedigree: [
      { label: "Pai", name: "Rex von Falkenstein", titles: "VA1" },
      { label: "Mãe", name: "Nyx vom Königsberg", titles: "SchH2" },
    ],
  },
  {
    id: "helga-vom-eisental",
    name: "Helga vom Eisental",
    category: "matriz",
    status: "ninhada-prevista",
    breedLine: "Linhagem Alemã de Trabalho (DDR)",
    birthDate: "2021-11-20",
    coatColor: "Preto e fogo",
    hipScore: "A1 (Normal)",
    titles: ["SchH1", "Excelente — Klasse Zuchtschau"],
    pedigreeCode: "CBKC 119.011-PA",
    height: "60 cm",
    weight: "31 kg",
    description:
      "Matriz de temperamento firme e materno exemplar, com excelente conformação de garupa e linha dorsal. Ninhadas anteriores demonstraram alta uniformidade de tamanho e temperamento estável desde cedo.",
    images: [foto7, foto8, foto9],
    pedigree: [
      { label: "Pai", name: "Odin von Kriegsblut", titles: "SchH3, VA1" },
      { label: "Mãe", name: "Bella vom Eisental", titles: "IPO1" },
    ],
  },
  {
    id: "cora-vom-schwarzwald",
    name: "Cora vom Schwarzwald",
    category: "matriz",
    status: "disponivel-cobertura",
    breedLine: "Linhagem de Trabalho Alemã (West)",
    birthDate: "2020-05-09",
    coatColor: "Cinza lobo",
    hipScore: "A2 (Normal — variante)",
    titles: ["IPO1", "Aprovada em Teste de Caráter (Wesenstest)"],
    pedigreeCode: "CBKC 116.774-PA",
    height: "58 cm",
    weight: "29 kg",
    description:
      "Reprodutora com histórico comprovado de ninhadas saudáveis e homogêneas, alta capacidade de socialização dos filhotes e instinto de guarda equilibrado, sem excesso de reatividade.",
    images: [foto10, foto11, foto12],
    pedigree: [
      { label: "Pai", name: "Rex von Falkenstein", titles: "VA1" },
      { label: "Mãe", name: "Xara vom Schwarzwald", titles: "SchH1" },
    ],
  },
  {
    id: "ninhada-thor-helga",
    name: "Ninhada Thor × Helga",
    category: "filhote",
    status: "disponivel-filhote",
    breedLine: "Linhagem de Trabalho Alemã (DDR/West)",
    birthDate: "2026-06-02",
    coatColor: "Preto e fogo / Cinza lobo",
    titles: [],
    pedigreeCode: "CBKC (registro em processamento)",
    description:
      "6 filhotes (3 machos, 3 fêmeas), nascidos sob acompanhamento veterinário 24h. Vermifugados, com primeira dose de vacinação aplicada e avaliação estrutural individual disponível a partir da 7ª semana.",
    images: [foto13, foto10, foto15],
    pedigree: [
      { label: "Pai", name: "Thor Terras do Barão", titles: "SchH3, IPO3" },
      { label: "Mãe", name: "Helga vom Eisental", titles: "SchH1" },
    ],
  },
  {
    id: "ninhada-bruno-cora",
    name: "Ninhada Bruno × Cora",
    category: "filhote",
    status: "reservado",
    breedLine: "Linhagem Mista (Trabalho + Show)",
    birthDate: "2026-04-18",
    coatColor: "Cinza lobo",
    titles: [],
    pedigreeCode: "CBKC 120.118 a 120.122-PA",
    description:
      "Ninhada com todos os filhotes já reservados. Cadastre-se na lista de espera para ser notificado prioritariamente na próxima cobertura prevista deste casal.",
    images: [foto16, foto17, foto18],
    pedigree: [
      { label: "Pai", name: "Bruno vom Königsberg", titles: "IPO2" },
      { label: "Mãe", name: "Cora vom Schwarzwald", titles: "IPO1" },
    ],
  },
];

export const instalacoesData: InstalacaoItem[] = [
  {
    id: "maternidade",
    step: "01",
    title: "Maternidade Climatizada",
    description:
      "Ambiente com temperatura e umidade controladas 24h, monitoramento por câmera e acompanhamento veterinário próximo ao parto e nas primeiras semanas de vida dos filhotes.",
    image: foto20,
  },
  {
    id: "canis",
    step: "02",
    title: "Canis Individuais Climatizados",
    description:
      "Boxes amplos com piso térmico, solário integrado e separação por linhagem, reduzindo estresse e maximizando o bem-estar de matrizes e padreadores.",
    image: foto18,
  },
  {
    id: "pista",
    step: "03",
    title: "Pista de Treinamento e Condicionamento",
    description:
      "Estrutura para exercícios de obediência, agility e condicionamento físico, essencial para manter a excelência estrutural e mental da linhagem de trabalho.",
    image: foto15,
  },
  {
    id: "veterinaria",
    step: "04",
    title: "Centro Veterinário Próprio",
    description:
      "Parceria com clínica veterinária especializada em grandes raças, com protocolo próprio de exames de quadril, cotovelo e cardiológicos para todo o plantel reprodutor.",
    image: foto7,
  },
];

export const depoimentosData: Depoimento[] = [
  {
    id: "1",
    name: "Ricardo Almeida",
    location: "São Paulo, SP",
    quote:
      "Processo transparente do início ao fim. Recebemos toda a documentação de pedigree e acompanhamento veterinário antes mesmo de decidir. A Aika superou qualquer expectativa de temperamento e estrutura.",
    dogAcquired: "Filhote — linhagem Thor Terras do Barão",
    rating: 5,
    avatar: foto1,
  },
  {
    id: "2",
    name: "Marina Kowalski",
    location: "Curitiba, PR",
    quote:
      "Já é o segundo filhote que adquirimos do canil. A consistência genética e o cuidado com a saúde articular fazem toda a diferença a longo prazo.",
    dogAcquired: "Filhote — linhagem Bruno vom Königsberg",
    rating: 5,
    avatar: foto2,
  },
  {
    id: "3",
    name: "Eduardo Ferraz",
    location: "Belo Horizonte, MG",
    quote:
      "Contratamos cobertura com o Thor para nossa matriz. Equipe extremamente técnica, com laudos completos e acompanhamento durante todo o processo.",
    dogAcquired: "Serviço de Cobertura — Thor Terras do Barão",
    rating: 5,
    avatar: foto3,
  },
];

export const heroImages = ImagensHome.map(img => img);
