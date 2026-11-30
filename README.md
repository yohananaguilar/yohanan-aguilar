# yohanan-aguilar

Portfólio web interativo estilo terminal, focado em Engenharia de Software e DevSecOps.

## Estrutura atual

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
			main.css
			terminal.css
			effects.css
```

## Organização por responsabilidade

- `scripts/modules/core`: inicialização, estado global, roteamento, status de conexão e efeitos visuais.
- `scripts/modules/terminal`: entrada (`input`), comandos (`commands`) e recursos do terminal (`features`: tema, modo, arquivos virtuais e projetos).
- `scripts/modules/services`: integrações externas (ex.: API do GitHub).
- `styles/modules`: módulos de estilo do layout e efeitos visuais.

## Usabilidade

A interface foi revisada com base nas 10 heurísticas de Nielsen. O mapeamento por módulo está em `TECHNICAL_DOCS.md`.
