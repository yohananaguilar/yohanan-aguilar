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
                status.js
                views.js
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

1. `app.js` inicializa estado, efeitos, status de conexão e terminal.
2. `core/boot.js` executa a sequência de boot.
3. Ao terminar boot, `core/router.js` renderiza a view inicial (`home`).
4. `terminal/index.js` escuta teclado e delega comandos para `terminal/commands/index.js`.

## 📦 Núcleo (`scripts/modules/core`)

- `state.js`: referências de DOM e flags globais (`hackMode`, `matrixMode`, posição do terminal).
- `views.js`: catálogo de templates HTML das seções.
- `router.js`: troca de views com fade e atualização do breadcrumb.
- `boot.js`: sequência de logs de inicialização com skip via `Enter`/`Esc`.
- `effects.js`: decrypt effect nos títulos e render de partículas no canvas (ambos respeitam `prefers-reduced-motion`).
- `status.js`: status real de conexão (`online`/`offline`) no top-bar.

## ⌨️ Terminal (`scripts/modules/terminal`)

### Orquestração de entrada

`terminal/index.js` trata:

- `Tab` → autocomplete (`input/autocomplete.js`); com campo vazio lista todos os comandos
- `ArrowUp/ArrowDown` → histórico (`input/history.js`)
- `Enter` → execução (`commands/index.js`)
- `Ctrl+L` → limpa a saída do terminal
- chips clicáveis de comandos (alternativa ao `Tab` no mobile), re-renderizados após cada comando porque o modo altera a lista

Também expõe `window.executeCommand(...)` para uso em `onclick` dos cards.

### Dispatcher de comandos

`commands/index.js` centraliza parsing e roteamento de comandos:

- navegação: `home`, `whoami`, `about`, `stack`, `projects`, `contact` (aliases `/sobre`, `/projetos`, `/contato`)
- utilitários: `help [comando]`, `clear`, `mode`, `theme`
- sistema virtual: `ls`, `cd`, `cat`, `pwd`
- visuais: `swap-terminal`, `hackmode`, `matrix`, `secret`
- GitHub: `ghuser`, `ghpins`, atualização dinâmica de projetos

Comandos "pro" são bloqueados no modo `basic` (`isProOnlyCommand`). Comando desconhecido sugere o mais próximo ("Você quis dizer...?").

### Modos de operação

`features/mode.js` define dois níveis:

- `basic`: experiência simplificada
- `pro`: comandos avançados de terminal

O modo atual aparece no título do terminal. `commands/help.js` e autocomplete adaptam-se dinamicamente ao modo.

### Sistema de arquivos virtual

`features/filesystem.js` mantém uma árvore virtual e o caminho atual, com suporte a:

- caminhos absolutos e relativos
- `.` e `..`
- proteção de raiz (não sobe acima de `/root`)
- sincronização do breadcrumb sem navegação forçada (`syncVirtualPath`)

## 🌐 Serviço GitHub (`scripts/modules/services/github.js`)

Responsabilidades principais:

- resolver usuário alvo (`localStorage` > meta tag > fallback)
- resolver repositórios fixados (`localStorage` > meta tag)
- validar entradas (`ghuser`, `ghpins`)
- buscar dados da API com timeout e tratamento de erro
- cache em `sessionStorage` com TTL

Regras importantes:

- se há repositórios fixados, eles têm prioridade sobre lista de recentes
- forks são filtrados para priorizar projetos autorais
- `404` de repo fixado não derruba a sincronização inteira

## 🎨 Efeitos visuais (`core/effects.js` + `styles/modules/effects.css`)

- `applyDecryptEffect()`: animação de "revelação" de títulos com charset randômico.
- `animateParticles()`: loop contínuo com partículas e conexões; com `prefers-reduced-motion` desenha um quadro estático.
- modo Matrix opcional controlado por flag global (não anima com movimento reduzido).

Constantes de ajuste atuais (JS):

```javascript
const PARTICLE_COUNT = 44;
const CONNECTION_DISTANCE = 130;
const POINTER_INFLUENCE_RADIUS = 170;
const POINTER_FORCE = 0.014;
```

## 🔄 Fluxos de evento (resumo)

### Inicialização

```text
app.js -> initBoot(...) -> initRouter() -> view home
```

### Comando no terminal

```text
keydown Enter -> processCommand(raw)
-> parse command + args (remove "/" inicial, resolve aliases)
-> bloqueia comandos pro no modo basic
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

## 🧩 Heurísticas de usabilidade (Nielsen)

| Heurística | Onde é atendida |
|---|---|
| 1. Visibilidade do status | `core/status.js` (conexão), `features/mode.js` (modo no título), breadcrumb |
| 2. Mundo real | aliases `/sobre`, `/projetos`, `/contato` em `commands/index.js` |
| 3. Controle e liberdade | skip do boot, `Ctrl+L`, `cd ..` |
| 4. Consistência | `isProOnlyCommand` (`commands/help.js`) bloqueia comandos pro no modo basic |
| 5. Prevenção de erros | `suggestCommand` ("Você quis dizer...?") em `input/autocomplete.js` |
| 6. Reconhecimento | `Tab` com campo vazio e chips clicáveis (`terminal/index.js`) |
| 7. Flexibilidade | modos basic/pro, histórico, atalhos |
| 8. Minimalismo | `prefers-reduced-motion` no CSS e em `core/effects.js` |
| 9. Recuperação de erros | mensagens com orientação e saída sempre escapada (`escapeHtml`) |
| 10. Ajuda | `help` e `help <comando>`; `cat docs/usability.txt` |

Regra de manutenção: `commandDetails` em `commands/help.js` é a fonte única do que é "pro". Ao criar um comando, registre-o lá.

## ✅ Observações de manutenção

- Ao mover arquivos de `terminal`, revisar imports relativos entre `commands`, `features` e `input`.
- Ao alterar mensagens do terminal, manter consistência entre modo `basic` e `pro`.
- Ao ajustar GitHub API, preservar validações e estratégia de fallback/cache.
- Todo texto digitado pelo usuário que entra em `innerHTML` deve passar por `escapeHtml`.
