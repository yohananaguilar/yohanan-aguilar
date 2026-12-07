# Terminal SecOS - Guia Técnico

## 🗂️ Estrutura de pastas (atual)

```text
src/
    index.html
    scripts/
        app.js
        modules/
            core/
                boot.js
                effects.js
                router.js
                state.js
                views.js
                projects.js
            data/
                profile.js
            terminal/
                index.js
                commands/
                    github.js
                    help.js
                    index.js
                    output.js
                features/
                    filesystem.js
                    mode.js
                    projects.js
                    theme.js
                input/
                    autocomplete.js
                    history.js
            services/
                github.js
    styles/
        index.css
        modules/
            base.css
            effects.css
            main.css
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

1. `app.js` inicializa estado, efeitos e terminal.
2. `core/boot.js` executa a sequência de boot.
3. Ao terminar boot, `app.js` abre a seção indicada pela URL (`#/about`, `#/projects`...) ou, sem rota válida, a view inicial (`home`).
4. `terminal/index.js` escuta teclado e delega comandos para `terminal/commands/index.js`.

## 📦 Núcleo (`scripts/modules/core`)

- `state.js`: referências de DOM e flag de posição do terminal.
- `views.js`: catálogo de templates HTML das seções.
- `projects.js`: renderiza os cards a partir de `data/profile.js`; os cards também funcionam sem a API.
- `router.js`: troca de views com fade, atualização do breadcrumb e rota na URL (`#/<view>`). `navigateToView` cria uma entrada no histórico (ou substitui a entrada quando a URL ainda não tem rota válida); o botão voltar/avançar dispara `hashchange`, tratado em `terminal/index.js`, que reabre a seção sem nova entrada. O `document.title` acompanha a seção.

## 🗃️ Dados (`scripts/modules/data`)

- `profile.js`: fonte única de nome, e-mail, links (GitHub e LinkedIn) e do catálogo de projetos. Views, cards, arquivos virtuais e o serviço do GitHub leem daqui; para atualizar contatos ou projetos, edite apenas este arquivo.
- `boot.js`: sequência de logs com skip via botão, `Enter` ou `Esc`; aparece só na primeira visita da sessão (`sessionStorage`, chave `boot-seen`) e não bloqueia a entrada quando movimento reduzido está ativado.
- `effects.js`: decrypt effect nos títulos e render de partículas no canvas.

## ⌨️ Terminal (`scripts/modules/terminal`)

### Orquestração de entrada

`terminal/index.js` trata:

- `Tab` → autocomplete de comandos e de argumentos (`input/autocomplete.js`): `theme dr`, `mode p`, `cd do` e `cat docs/a`. As sugestões de cada comando vêm do campo `completions` do registro; `cd`/`cat` usam `listPathCompletions` (`features/filesystem.js`)
- `ArrowUp/ArrowDown` → histórico (`input/history.js`)
- `Ctrl+L` → limpa a saída do terminal; clicar em área livre do painel devolve o foco ao input
- `Enter` → execução (`commands/index.js`)

Os atalhos clicáveis (`[data-command]`, na barra do terminal e nos botões das views) são tratados por um listener de clique delegado; a barra inclui `[home]` para retornar à página inicial.

### Dispatcher de comandos

`commands/index.js` mantém o **registro de comandos** (`commandRegistry`): cada entrada define `name`, `aliases`, `usage`, `description`, `basic` e `run`. Dispatch, `help` e autocomplete leem desta lista; para criar um comando, adicione uma entrada. `basic: true` lista o comando no modo básico (todos continuam executáveis em qualquer modo). As seções (`home`, `about`, `projects`, `contact`) são geradas a partir das views.

- navegação: `about` (alias `whoami`; inclui a stack tecnológica), `projects`, `contact`
- utilitários: `help`, `clear`, `mode`, `theme` (inclui o tema `hacker`)
- sistema virtual: `ls`, `cd`, `cat`, `pwd`
- visuais: `swap-terminal`, `secret`
- GitHub: atualização opcional dos dados dos projetos selecionados (`projects`); em falha, os cards locais continuam disponíveis

### Modos de operação

`features/mode.js` define dois níveis:

- `basic`: experiência simplificada
- `pro`: comandos avançados de terminal

`commands/help.js` e autocomplete adaptam-se dinamicamente ao modo.

### Sistema de arquivos virtual

`features/filesystem.js` mantém uma árvore virtual e o caminho atual, com suporte a:

- caminhos absolutos e relativos
- `.` e `..`
- proteção de raiz (não sobe acima de `/root`)
- sincronização do breadcrumb sem navegação forçada (`syncVirtualPath`)

## 🌐 Serviço GitHub (`scripts/modules/services/github.js`)

Responsabilidades principais:

- resolver usuário alvo e repositórios (`owner/name` de cada projeto) a partir de `data/profile.js`
- buscar dados da API com timeout e tratamento de erro
- cache em `sessionStorage` com TTL

Regras importantes:

- se há projetos no catálogo, eles têm prioridade sobre lista de recentes
- forks são filtrados para priorizar projetos autorais
- `404` de repo fixado não derruba a sincronização inteira

## 🎨 Efeitos visuais (`core/effects.js` + `styles/modules/effects.css`)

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
-> execute handler (view/system/github/etc)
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

- Testes dos projetos e da integração GitHub: `node --experimental-default-type=module --test tests\*.test.mjs`.
- Ao mover arquivos de `terminal`, revisar imports relativos entre `commands`, `features` e `input`.
- Ao alterar mensagens do terminal, manter consistência entre modo `basic` e `pro`.
- Ao ajustar GitHub API, preservar validações e estratégia de fallback/cache.
