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
			terminal/
				index.js
				commands.js
				history.js
				autocomplete.js
				mode.js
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

- `scripts/modules/core`: inicialização, estado global, roteamento e efeitos visuais.
- `scripts/modules/terminal`: input, execução de comandos, histórico, autocomplete e comandos avançados.
- `scripts/modules/services`: integrações externas (ex.: API do GitHub).
- `styles/modules`: módulos de estilo do layout e efeitos visuais.
