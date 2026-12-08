# Design System: LIPAI (Laboratório Interdisciplinar de Processamento e Análise de Imagens)

## Brand Vision & Referência Visual
O LIPAI é um nexo de inovação científica onde a inteligência artificial e a visão computacional encontram a computação em imagens médicas. A identidade visual combina rigor acadêmico com minimalismo arquitetônico inspirado no **MIT Scene Representation Group** (`scenerepresentations.org`): alto contraste tipográfico, superfícies neutras em modo claro e escuro, bordas estruturais retas (`1px`), layout unificado em toda a aplicação e micro-textura geométrica aplicada em tela cheia apenas nas vitrines visuais.

## Design Principles
- **Clareza Científica:** Hierarquia limpa que facilita a leitura de publicações, repositórios, disciplinas, oportunidades e equipe.
- **Rigor Arquitetônico (`0px` Sharp Geometry):** Elementos com cantos retos, divisórias de `1px`, botões planos sólidos e ausência de gradientes decorativos, sombras pesadas ou brilhos difusos (`blur`), evitando caixas aninhadas desnecessárias.
- **Contenção da Textura de Prisma (Figure-Ground):** A textura de micro-triângulos equiláteros é aplicada diretamente no fundo das vitrines visuais em largura total (sem caixas extras em volta), mantendo cabeçalhos, faixas de missão, textos, listas e formulários em fundo sólido limpo.
- **Modo Escuro Obsidiana Neutro:** Preto e cinzas acromáticos de alto contraste no dark mode (com inicialização síncrona em `index.html` para evitar flash claro ao recarregar), evitando fundos azulados/lavados.
- **Colaboração Institucional:** Destaque contínuo para as universidades parceiras (UNIFESP, USP, UNESP, UFU, IFTM, IFSP) e agências de fomento (CAPES, CNPq, FAPEMIG, FAPESP), com tratamento monocromático invertido (`dark:brightness-0 dark:invert`) no modo escuro.

---

## Visual Language

### Color Palette

#### Brand Accents
- **Primary (Deep Tech Indigo):** `#6366F1` (hover: `#4F46E5` | variante clara para texto no dark mode: `#818CF8`)
- **Secondary (Medical Cyan):** `#06B6D4` (hover: `#0891B2` | variante clara para texto no dark mode: `#22D3EE`)
- **Tertiary (Signal Rose):** `#F43F5E` (hover: `#E11D48`)
- **Accent (Neural Amber):** `#F59E0B` (hover: `#D97706`)

#### Light Mode (Achromatic Paper)
- **Page Canvas (`--color-bg-light`):** `#FAFAFA`
- **Secondary Surface / Recent Publications Band / Filter Bars / Footer (`--color-surface-light`):** `#F4F4F5`
- **Elevated Cards & Inputs (`--color-card-light`):** `#FFFFFF`
- **Component Borders (`--color-border-light`):** `#E4E4E7`
- **Structural Dividers (`--color-border-light-strong`):** `#D4D4D8`
- **Headings / Body / Muted:** `#09090B` / `#3F3F46` / `#71717A`

#### Dark Mode (Obsidian Neutral)
- **Page Canvas (`--color-bg-dark`):** `#000000` (preto puro como base de contraste)
- **Sidebar / Footer / Recent Publications Band / Filter Bars (`--color-surface-dark`):** `#0A0A0B`
- **Elevated Cards / Inputs / Dropdowns (`--color-card-dark`):** `#111113`
- **Hover / Subtle Pills (`--color-card-dark-hover`):** `#18181B`
- **Component Borders (`--color-border-dark`):** `#222226`
- **Structural Dividers (`--color-border-dark-strong`):** `#2E2E34`
- **Headings / Body / Muted:** `#FAFAFA` / `#D4D4D8` / `#A1A1AA`

> **Regra de Dark Mode:** É proibido usar tons azul-ardósia escuros (`#090D16`, `#161F30`, `#243046`, `slate-*`) em fundos ou bordas do tema escuro. Todas as superfícies escuras devem seguir a escala neutra obsidiana acima.

---

### Typography & Hierarchy
- **Sans / UI / Headings (`--font-sans` & `--font-body`):** `Public Sans` — neo-grotesca suíça. Títulos usam `font-semibold` com tracking fechado (`tracking-tight`) e cores sólidas (sem `font-extrabold` nem gradientes de texto).
- **Monospace (`--font-mono`):** `JetBrains Mono` — usada para datas, anos, códigos de disciplinas, badges técnicos, métricas, iniciais de monograma, BibTeX e paginação.

---

### Geometry & Corners (`0px` Sharp Standard)
- **Padrão Global (`rounded-none` / `border-radius: 0px`):** Todos os containers, cards, banners, imagens de showcase, retratos de equipe (`TeamCard`), botões planos (`Button`), badges (`Badge`), tags, campos de formulário, abas de navegação e barras de rolagem usam cantos estritamente retos (`0px`).
- **Única Exceção Intencional:** Os mini-avatares sobrepostos no cluster da Hero (`TeamPrismCluster`), que mantêm formato circular (`rounded-full`) com foto ou monograma tipográfico em referência direta ao agrupamento de membros do Scene Representation Group.

---

### Surface Texture (Prism-Triangle Matrix — Uso Contido)
Em vez de pontos circulares (`.neural-dots`), a textura de fundo utiliza um grid sutil de micro-triângulos equiláteros (motivo de prisma alinhado à marca LIPAI) via SVG inline de `20px × 20px`:
- **`.bg-prism-grid`:** Aplicada sobre `--color-bg-light` (`#FAFAFA`) / `--color-bg-dark` (`#000000`) com triângulos em `#09090B` (11% de opacidade no light) e `#FFFFFF` (12% de opacidade no dark).
- **Regra de Contenção & Full-Bleed:** `.bg-prism-grid` é aplicada diretamente no fundo das áreas de catálogo/vitrine em largura total (`PageLayout` com `textured`, sem caixas extras envolvendo o grid):
  1. `Home > UpdatesSection`
  2. `People` (`PageLayout textured`)
  3. `Publications` (`PageLayout textured`)
  4. `Projects` (`PageLayout textured`)
  5. `Teaching` (`PageLayout textured`)
  6. `Media` (`PageLayout textured`)
- **Proibições:** Cabeçalhos de página (`PageLayout`), faixas de `Hero`/`Mission`/`RecentPublications`, páginas textuais/de formulário (`About` e `Contact`), `Sidebar` e `Footer` devem permanecer sempre em fundo sólido limpo, sem textura de fundo e sem blobs/gradientes difusos (`blur-3xl`).
- **Regra Figure-Ground:** Todos os cards e listas sobre `.bg-prism-grid` (`UpdateCard`, `TeamCard`, `PublicationItem`, cards de `Projects`, `Teaching` e `Media`) usam preenchimento sólido opaco (`bg-card-light dark:bg-card-dark`) e borda de `1px`.

---

## Layout, Navigation & Components
- **Alinhamento Global (`max-w-[1680px]`):** Todas as páginas (`HomePage`, `PageLayout` e `Footer`) compartilham o mesmo trilho horizontal (`max-w-[1680px] mx-auto px-6 lg:px-10`).
- **Cabeçalho & Sub-abas (`PageLayout`):** Banner sólido com título compacto e sub-abas integradas na borda inferior por linha ativa (`border-b-2 border-primary`), além da prop `textured` para aplicar `.bg-prism-grid` em largura total quando necessário.
- **Desktop (`lg+`):** Barra lateral esquerda fixa (`Sidebar`) de `80px` (`w-20`) que expande suavemente por intenção de hover/foco (`cubic-bezier(0.22, 1, 0.36, 1)`) para `240px` (`w-60`). Os ícones, o logo e o botão de alternância de tema permanecem sempre visíveis e ancorados no trilho fixo de `80px` (sem saltos horizontais), enquanto rótulos e submenus em árvore revelam-se com transição suave.
- **Mobile (`< lg`):** Barra superior fixa (`h-20`) com logo, botão de tema e gaveta lateral deslizante.
- **Botões (`Button`):** Variantes planas sólidas ou com borda de `1px` (sem gradientes nem elevação por sombra).
- **Cards de Equipe (`TeamCard`):** Layout editorial alinhado à esquerda sem badges redundantes: foto em proporção `4:3` quando disponível ou faixa monograma compacta (`h-20`) com iniciais + código de categoria quando não houver foto real; afiliação clicável via `institutionUrl`.
- **Footer & Barras Institucionais:** Rodapé em linha única com copyright, e-mail institucional, logos das universidades parceiras e logos das agências de fomento (com filtro `dark:brightness-0 dark:invert` para contraste no modo escuro).

---

## Screen Inventory

### 1. Home (`/`)
- **HeroSection:** Fundo sólido; kicker institucional, nome completo do laboratório com destaques planos em `primary`/`secondary`, resumo em inglês e `TeamPrismCluster`.
- **MissionSection:** Faixa de superfície (`bg-surface-light dark:bg-surface-dark`) com 3 `MissionCard` planos.
- **UpdatesSection:** Grade responsiva de 4 colunas (`UpdateCard` com links diretos reais) sobre `.bg-prism-grid`.
- **RecentPublicationsSection:** Bloco compacto no fim da página (`bg-bg-light dark:bg-bg-dark`) exibindo os 4 artigos mais recentes de `publicationsData` em lista `divide-y` com link para `/publications`.

### 2. About (`/about`)
- Fundo sólido com divisórias horizontais de `1px`: "Who we are", resumo conciso de "Research Focus" (com atalhos para Projects, Publications, Teaching e People), `UniversitiesBar` e `FunderBar`.

### 3. People (`/people/:section`)
- Sub-abas integradas ao cabeçalho: `Professors` (`/people/professors`), `Students & Postdocs` (`/people/students`, agrupados em `PhD Students`, `MSc Students` e `Undergraduate Students`), `Partnerships` (`/people/partnerships`).
- Grade responsiva de `TeamCard` editoriais diretamente sobre o `<main>` texturizado (`PageLayout textured`).

### 4. Publications (`/publications` e `/publications/:section`)
- Fundo texturizado (`PageLayout textured`) com barra compacta opaca sincronizada com a URL (`useSearchParams`) para busca textual, ano, tipo (`All`, `Journals`, `Conferences`, `Lectures & Defenses`) e filtro `With Code / Dataset`.
- Lista editorial compacta agrupada por ano com linhas divisórias (`divide-y`) em `PublicationItem` (com botão `BibTeX` de cópia rápida) e paginação plana (`Pagination`).

### 5. Projects (`/projects` e `/projects/:section`)
- Sub-abas integradas ao cabeçalho: `Research Projects` (`/projects`), `Code & Datasets` (`/projects/repository`), `Research Lines` (`/projects/lines`).
- Fundo texturizado (`PageLayout textured`) com barra de filtros por status, agência de fomento e busca textual sobre cards opacos.

### 6. Teaching (`/teaching`)
- Página dedicada para as disciplinas de pós-graduação e graduação (`coursesData`), em fundo texturizado (`PageLayout textured`), com filtro por nível (`All`, `Graduate`, `Undergraduate`) e links diretos para slides e playlists de vídeo.

### 7. Media (`/media/:section`)
- Sub-abas integradas ao cabeçalho: `News` (`/media/news`), `Gallery` (`/media/gallery`), `Awards` (`/media/awards`).
- Todas as abas exibem cards opacos diretamente sobre o `<main>` texturizado (`PageLayout textured`).

### 8. Contact & Join Us (`/contact`)
- Fundo sólido com divisórias de `1px`; canais diretos do laboratório, seção `Join LIPAI` exibindo `openingsData` e disciplinas recomendadas (`labInfo.recommendedCourses`), atalho para `/people/professors` e formulário que abre cliente `mailto:` pré-preenchido com fallback de cópia do texto.
