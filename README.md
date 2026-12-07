# yohanan-aguilar

Portfólio web interativo estilo terminal, com projetos de desenvolvimento de software, automação e segurança digital.

## Como executar

O projeto é estático (ES Modules), sem etapa de build. Sirva a pasta `src` com qualquer servidor HTTP local, por exemplo:

```bash
python -m http.server 8000 --directory src
```

Depois acesse http://localhost:8000.

## Testes

Requer Node.js 20 ou superior.

```bash
npm test
```

## Estrutura

A árvore completa de pastas e o funcionamento de cada módulo estão em [TECHNICAL_DOCS.md](TECHNICAL_DOCS.md).

## Organização por responsabilidade

- `scripts/modules/core`: inicialização, estado global, roteamento e efeitos visuais.
- `scripts/modules/terminal`: input, execução de comandos, histórico, autocomplete e comandos avançados.
- `scripts/modules/services`: integrações externas (ex.: API do GitHub).
- `styles/modules`: módulos de estilo do layout e efeitos visuais.
