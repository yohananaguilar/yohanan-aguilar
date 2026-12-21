# Terminal SecOS - Guia Técnico

## 🗂️ Estrutura de pastas (atual)

```text
src/
    index.html
    404.html
    manifest.webmanifest
    robots.txt
    sitemap.xml
    sw.js
    assets/
        fonts/ (Fira Code, Orbitron)
        projects/ (imagens dos cards)
        favicon.svg, icon-*.png, og-image.png
    scripts/
        app.js
        modules/
            core/
                boot.js
                effects.js
                html.js
                motion.js
                palette.js
                particle.js
                particles.js
                project-image.js
                pwa.js
                router.js
                state.js
                views.js
                projects.js
            data/
                profile.js
            terminal/
                index.js
                panel.js
                commands/
                    help.js
                    index.js
                    navigation.js
                    output.js
                    registry.js
                    sections.js
                    suggest.js
                    theme.js
                features/
                    filesystem.js
                    mode.js
                    path.js
                    theme.js
                    theme-catalog.js
                    virtual-tree.js
                input/
                    autocomplete.js
                    history.js
                    keyboard.js
    styles/
        index.css
        modules/
            base.css
            buttons.css
            cards.css
            effects.css
            fonts.css
            main.css
            responsive.css
            terminal.css
```

## 🧭 Padrão de comentários (projeto)

Objetivo: manter comentários úteis, curtos e consistentes, sem poluir o código.

### Quando comentar

- Explique **decisões** e **trade-offs** (o porquê), não o óbvio.
- Documente regras implícitas (prioridade, fallback, limites, idempotência).
- Descreva riscos de manutenção (ex.: cache, timeout, rate limit, performance).

### Quando não comentar

- Não descreva linha óbvia (`i++`, `return`, `if` trivial).
- Não duplique o que o nome da função já explica.
- Não mantenha comentários desatualizados após refactor.

### Estilo adotado

- Um comentário curto acima do bloco/função crítica.
- Linguagem direta em PT-BR técnico.
- Preferir frases de 1 linha; no máximo 2 quando necessário.

## 📋 Visão geral da aplicação

O Terminal SecOS é um portfólio interativo em JavaScript modular. A navegação principal acontece via comandos no terminal e também por interações de UI (cards/botões).

Fluxo macro:

1. `app.js` chama `initParticles()` e `initTerminal()` (nenhum módulo registra listeners ou toca o DOM só por ser importado, exceto `core/state.js`, que apenas guarda as referências de DOM).
2. `core/boot.js` executa a sequência de boot.
3. Ao terminar boot, `app.js` abre a seção indicada pela URL (`#/about`, `#/projects`...) ou, sem rota válida, a view inicial (`home`).
4. `terminal/index.js` (`initTerminal`) liga teclado (`input/keyboard.js`), painel (`panel.js`) e atalhos, e delega comandos para `terminal/commands/index.js`.

## 📦 Núcleo (`scripts/modules/core`)

- `state.js`: referências de DOM e flag de posição do terminal.
- `views.js`: catálogo de templates HTML das seções.
- `projects.js`: renderiza os cards de projeto a partir de `data/profile.js`.
- `router.js`: troca de views com fade, atualização do breadcrumb e rota na URL (`#/<view>`). `navigateToView` cria uma entrada no histórico (ou substitui a entrada quando a URL ainda não tem rota válida); o botão voltar/avançar dispara `hashchange`, tratado em `terminal/index.js`, que reabre a seção sem nova entrada. O `document.title` acompanha a seção.
- `boot.js`: sequência de logs com skip via botão, `Enter` ou `Esc`; aparece só na primeira visita da sessão (`sessionStorage`, chave `boot-seen`) e não bloqueia a entrada quando movimento reduzido está ativado.
- `effects.js`: efeito decrypt nos títulos.
- `particles.js`: laço de animação e eventos do canvas de fundo (`initParticles()`, chamada por `app.js`); `particle.js` tem a classe `Particle` e o estado do ponteiro.
- `motion.js`: `reducedMotion` compartilhado pelos efeitos.

## 🗃️ Dados (`scripts/modules/data`)

- `profile.js`: fonte única de nome, e-mail, links (GitHub e LinkedIn) e do catálogo de projetos. Views, cards e arquivos virtuais leem daqui; para atualizar contatos ou projetos, edite apenas este arquivo. O site é 100% estático e não consulta APIs externas.
- Imagens de projeto: coloque o arquivo em `src/assets/projects/` e preencha `image` (e, opcionalmente, `imageAlt`) no projeto em `profile.js`. O card exibe a imagem em 16:9; se o arquivo não existir, a imagem é removida.
- Currículo: o botão aponta para `resumeUrl`; coloque o PDF em `src/assets/curriculo-yohanan-aguilar.pdf`.

## ⌨️ Terminal (`scripts/modules/terminal`)

### Orquestração de entrada

`terminal/index.js` trata:

- `Tab` → autocomplete de comandos e de argumentos (`input/autocomplete.js`): `theme dr`, `mode p`, `cd do` e `cat docs/a`. As sugestões de cada comando vêm do campo `completions` do registro; `cd`/`cat` usam `listPathCompletions` (`features/filesystem.js`)
- `ArrowUp/ArrowDown` → histórico (`input/history.js`)
- `Ctrl+L` → limpa a saída do terminal; clicar em área livre do painel devolve o foco ao input
- Layout mobile (≤ 900 px): a saída do terminal começa recolhida (`.is-collapsed`) e o botão `#terminal-toggle` do cabeçalho a mostra/oculta. Comandos digitados expandem a saída para mostrar a resposta; os atalhos clicáveis mantêm o estado. No desktop o botão fica oculto.
- `Enter` → execução (`commands/index.js`)

Os atalhos clicáveis (`[data-command]`, na barra do terminal e nos botões das views) são tratados por um listener de clique delegado; a barra inclui `[home]` para retornar à página inicial.

### Dispatcher de comandos

`commands/registry.js` mantém o **registro de comandos** (`commandRegistry`): cada entrada define `name`, `aliases`, `usage`, `description`, `basic` e `run`. Dispatch, `help` e autocomplete leem desta lista; para criar um comando, adicione uma entrada. `basic: true` lista o comando no modo básico (todos continuam executáveis em qualquer modo). `commands/sections.js` gera os comandos de seção (`home`, `about`, `projects`, `contact`) a partir das views; `commands/navigation.js` tem `openSection`; `commands/theme.js` trata o comando `theme`. `commands/index.js` é a fachada: `processCommand` (parsing e dispatch) e reexporta `openSection`, `listCommands`, `getAutocompleteCommands` e `getArgumentCompletions`.

- navegação: `home` (alias `inicio`), `about` (aliases `whoami`, `sobre`; inclui a stack tecnológica), `projects` (alias `projetos`), `contact` (alias `contato`)
- utilitários: `help`, `clear`, `mode`, `theme` (temas `green`, `dracula`, `retro`, `hacker` e `light`)

### Temas

Os estilos usam apenas variáveis CSS (tokens em `styles/modules/base.css`: `--surface-*`, `--text-*`, `--border-*` etc.); não coloque cores fixas em outros arquivos CSS. `features/theme-catalog.js` lista as variáveis que cada tema sobrescreve e `features/theme.js` aplica o tema, removendo as variáveis do anterior, e grava a escolha em `localStorage`. Sem escolha salva, o site segue `prefers-color-scheme` (e reage à mudança do sistema). O tema `light` tem contraste WCAG AA conferido (mínimo 5:1). O canvas lê suas cores por `core/palette.js`, atualizado a cada troca de tema.
- sistema virtual: `ls`, `cd`, `cat`, `pwd`
- visuais: `swap-terminal`, `secret`

### Modos de operação

`features/mode.js` define dois níveis:

- `basic`: o `help` e o autocomplete listam só os comandos essenciais
- `pro`: o `help` e o autocomplete listam todos os comandos

Os dois modos só mudam o que é **listado** (e o formato da mensagem de comando desconhecido): todo comando continua executável em qualquer modo. O `help` explica isso ao usuário. Comandos desconhecidos recebem uma sugestão "Você quis dizer…?" calculada por `commands/suggest.js` (distância de Damerau-Levenshtein, sobre todos os nomes e aliases).

`commands/help.js` e autocomplete adaptam-se dinamicamente ao modo.

### Sistema de arquivos virtual

`features/filesystem.js` mantém o caminho atual e os comandos sobre a árvore virtual (dados em `features/virtual-tree.js`, resolução de caminhos pura em `features/path.js`), com suporte a:

- caminhos absolutos e relativos
- `.` e `..`
- proteção de raiz (não sobe acima de `/root`)
- sincronização do breadcrumb sem navegação forçada (`syncVirtualPath`)

## 🎨 Efeitos visuais (`core/effects.js`, `core/particles.js` + `styles/modules/effects.css`)

- `applyDecryptEffect()`: animação de "revelação" de títulos com charset randômico.
- `animateParticles()`: loop de partículas e conexões a 30 fps, pausado durante scroll e com a aba oculta. Com movimento reduzido, as partículas ficam estáticas e o efeito de título é desativado.

Constantes de ajuste atuais (JS):

```javascript
const PARTICLE_COUNT = 36;
const CONNECTION_DISTANCE = 130;
const POINTER_INFLUENCE_RADIUS = 170;
const POINTER_FORCE = 0.014;
```

## 🔄 Fluxos de evento (resumo)

### Inicialização

```text
app.js -> initBoot(...) -> rota da URL (padrão: home) -> navigateToView / openSection
```

### Comando no terminal

```text
keydown Enter -> processCommand(raw)
-> parse command + args
-> execute handler (seção/sistema virtual/etc)
-> update terminal output + scroll
```

### Navegação de view

```text
navigateToView(key)
-> fade-out
-> render template + breadcrumb
-> fade-in + applyDecryptEffect()
```

## ✅ Observações de manutenção

- **Modularização:** cada arquivo de código tem uma responsabilidade e no máximo 200 linhas (JS, CSS e HTML em `src/`). Ao se aproximar do limite, divida em módulos e mantenha o arquivo original como fachada com as mesmas exportações, para não quebrar importadores. `tests/structure.test.mjs` falha se algum arquivo passar do limite.
- CSS: a ordem dos `@import` em `styles/index.css` define a cascata; `responsive.css` vem depois dos demais módulos para sobrescrevê-los.

- Testes: `npm test` (`node --test`); o helper `tests/helpers/fake-dom.mjs` simula o DOM mínimo para importar os módulos do terminal.
- Ao mover arquivos de `terminal`, revisar imports relativos entre `commands`, `features` e `input`.
- Ao alterar mensagens do terminal, manter consistência entre modo `basic` e `pro`.
- CSP (`<meta http-equiv="Content-Security-Policy">` em `index.html`): tudo `'self'` (scripts, estilos, fontes, imagens e `data:` para imagens), `connect-src 'self'` (nenhuma conexão para fora do site). O site não carrega nada de domínios externos: as fontes Fira Code e Orbitron ficam em `src/assets/fonts/` (variáveis, subconjuntos latin e latin-ext, licença OFL) e são declaradas em `styles/modules/fonts.css`. Não use `<script>` inline, atributos `style=`/`on*=` em HTML ou templates; para novos domínios externos, ajuste a política. A diretiva `frame-ancestors` não funciona em `<meta>`, só como cabeçalho HTTP do host.
- Ferramentas (`tools/`): `npm run images -- <foto> <nome>` gera as variantes de imagem 16:9 dos cards (WebP 480/960 + JPEG); `node tools/generate-icons.mjs` regenera os ícones PNG e `og-image.png` a partir de `assets/favicon.svg`.
- PWA: `manifest.webmanifest` + `sw.js` (rede primeiro, cache como reserva offline). O registro (`core/pwa.js`) só ocorre em HTTPS. No código, `CACHE_VERSION` fica como `'dev'`; o `deploy.yml` a troca pelo SHA curto do commit, então cada publicação descarta o cache offline anterior. Não edite o valor à mão.
- SEO: `canonical`, `og:*`, `robots.txt` e `sitemap.xml` apontam para `https://yohananaguilar.github.io/yohanan-aguilar/`; se o endereço de publicação mudar, atualize esses quatro lugares. `404.html` serve a página de erro do GitHub Pages.
- Qualidade: `npm run check` roda ESLint, Prettier (`format:check`) e os testes; o CI executa o mesmo. Use `npm run format` para corrigir a formatação.
- CI/CD: `.github/workflows/test.yml` roda `npm run check` (lint, formatação e testes) em pull requests; `.github/workflows/deploy.yml` roda o mesmo e publica `src/` no GitHub Pages a cada push em `main`. Pré-requisito único: em Settings > Pages do repositório, escolher "Source: GitHub Actions". O endereço esperado é `https://yohananaguilar.github.io/yohanan-aguilar/`.
- Cadeia de suprimentos: as Actions dos workflows são fixadas por SHA de commit, com a versão em comentário (`# v4`), porque uma tag pode ser movida. O Dependabot (`.github/dependabot.yml`) abre PRs semanais para atualizar as Actions e as dependências npm; confira o `npm run check` no PR antes de aceitar.
- Auditoria (dezembro/2026, Lighthouse + axe-core): Desempenho 98, Acessibilidade 100, Boas práticas 100, SEO 100; axe sem violações (WCAG 2.2 AA e boas práticas) em desktop, mobile, boot e todos os temas. Para repetir: rode um servidor local em `src/` e use `npx lighthouse <url>` e o `axe-core` injetado por um `<script>` da mesma origem (a CSP bloqueia scripts inline).
