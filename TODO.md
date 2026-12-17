# TODO

Pendências do portfólio. Os itens abaixo dependem de arquivos ou decisões do autor.

## Publicação

- [ ] No GitHub, em Settings > Pages, escolher **Source: GitHub Actions** (o workflow `deploy.yml` publica `src/` a cada push em `main`, mas só funciona depois disso).
- [ ] Se o endereço de publicação não for `https://yohananaguilar.github.io/yohanan-aguilar/`, atualizar `canonical`, `og:url`, `og:image`, `robots.txt` e `sitemap.xml`.
- [ ] Ao publicar mudanças relevantes, incrementar `CACHE_VERSION` em `src/sw.js`.

## Conteúdo

- [ ] Colocar o PDF do currículo em `src/assets/curriculo-yohanan-aguilar.pdf` (o botão "Currículo (PDF)" retorna 404 até lá).
- [ ] Escrever os textos pessoais da home ("Aprender construindo") e de "Sobre mim": objetivos e o que está estudando agora.
- [ ] Adicionar imagens dos projetos restantes (Portfólio SecOS e História do Android): `npm run images -- <foto> <nome>` e preencher `image`/`imageAlt` em `src/scripts/modules/data/profile.js`.
- [ ] Decidir se mantém a captura do LogCoach: ela contém arte de World of Warcraft (© Blizzard Entertainment).
- [ ] As fotos originais dos robôs ficam em `fotos robos/` (ignorada pelo Git, pode incluir pessoas); só as versões otimizadas são versionadas.

## Segurança

- [ ] `frame-ancestors` e demais cabeçalhos de segurança só funcionam como cabeçalho HTTP; o GitHub Pages não permite configurá-los.

## Repositório

- [ ] Certificados pessoais ficam fora do repositório, em `Programming Workspace/Certificados_das_UCs`; manter assim.
