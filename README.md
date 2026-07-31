# Terras do Barão — Landing Page (Canil de Pastores Alemães)

Landing page premium, escura, com acentos dourados/âmbar, construída em **React + Vite + TypeScript + Tailwind CSS + Framer Motion**. Arquitetura modular, pronta para produção.

## ✨ Identidade visual

- **Paleta:** fundo `#0B0A08` (quase preto quente), dourado `#C6A15B`, âmbar `#D98E33`, texto `#F3EEE1`.
- **Tipografia:** Fraunces (display/serifada, nobreza), Work Sans (corpo), JetBrains Mono (dados técnicos, pedigree, badges).
- **Elemento assinatura:** a "linha de genealogia" — uma haste dourada vertical com nós, usada no modal de cada cão para representar o pedigree, reforçando o conceito de árvore genealógica que é o coração do negócio.

## 🗂️ Estrutura de pastas

```
src/
├── components/       # Navbar, Hero, About, DogsSection, DogCard, DogModal,
│                      Facilities, Location, Testimonials, ContactForm, Footer, FloatingWhatsApp
├── data/             # dogsData.ts (mock do plantel), statusMap.ts (labels/filtros)
├── hooks/            # useSmoothScroll, useScrollSpy, usePhoneMask, useWhatsApp
├── schemas/          # contactSchema.ts (validação Zod isolada)
├── types/            # index.ts (Dog, DogStatus, PedigreeEntry, etc.)
├── App.tsx
├── main.tsx
└── index.css         # tokens de design, motivo "pedigree-rule", utilitários (.btn-gold, .card-surface...)
```

## 🚀 Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Build de produção:

```bash
npm run build
npm run preview
```

## ✏️ Editando o conteúdo

### Adicionar / editar cães

Tudo fica em `src/data/dogsData.ts`. Basta adicionar um novo objeto ao array `dogsData` seguindo a interface `Dog` (`src/types/index.ts`) — nenhum componente precisa ser tocado.

### Trocar as imagens

As imagens usam o serviço `placedog.net` **apenas como placeholder**. Substitua as URLs em `dogsData.ts` (campo `images`) pelas fotos reais, ou coloque os arquivos em `public/dogs/` e referencie como `/dogs/nome-do-arquivo.jpg`.

### Número de WhatsApp

Edite a constante `KENNEL_WHATSAPP_NUMBER` em `src/hooks/useWhatsApp.ts` (formato: DDI+DDD+número, ex: `5511999999999`).

### Envio de e-mail (EmailJS)

1. Crie uma conta em [emailjs.com](https://www.emailjs.com/).
2. Configure um **Service** e um **Template** (variáveis usadas: `from_name`, `from_email`, `phone`, `interest`, `message`).
3. Copie `.env.example` para `.env` e preencha:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxx
   ```
   Sem essas variáveis, o formulário continua funcionando normalmente (o botão de WhatsApp com os dados pré-preenchidos sempre é gerado), apenas o envio por e-mail é pulado com um aviso no console — ideal para desenvolvimento.

### Localização / mapa

Edite a constante `ENDERECO` em `src/components/Location.tsx`.

## 🧩 Stack

| Camada     | Tecnologia                                    |
| ---------- | --------------------------------------------- |
| Build      | Vite 5 + TypeScript                           |
| UI         | React 18 + Tailwind CSS 3                     |
| Animação   | Framer Motion                                 |
| Ícones     | lucide-react                                  |
| Formulário | React Hook Form + Zod (`@hookform/resolvers`) |
| E-mail     | EmailJS (`@emailjs/browser`)                  |
| WhatsApp   | Link `wa.me` com mensagem pré-formatada       |

## ✅ Qualidade

- Compilado com `tsc -b` sem erros e `vite build` sem warnings.
- Responsivo mobile-first (testado nos breakpoints 320px, 768px, 1024px, 1440px+ via classes `sm:`/`lg:`/`xl:` do Tailwind).
- Foco visível (`:focus-visible`) e `prefers-reduced-motion` respeitado.
- Acessibilidade básica: `aria-label`, `role="dialog"`, `aria-modal`, navegação por teclado no modal (Esc fecha).

## 📌 Pendências antes de publicar

- [ ] Substituir imagens placeholder pelas fotos reais do canil.
- [ ] Configurar número real de WhatsApp.
- [ ] Configurar credenciais do EmailJS (ou trocar por outra API de envio, ex. Resend, mantendo a mesma função `onSubmit` em `ContactForm.tsx`).
- [ ] Atualizar endereço/CNPJ nos componentes `Location.tsx` e `Footer.tsx`.
- [ ] Registrar domínio e configurar deploy (Vercel, Netlify ou similar — projeto Vite padrão, sem configuração adicional necessária).
