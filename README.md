# Site Pessoal

Landing page pessoal (currículo + portfólio), feita com React + Vite.

## Rodando localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

O build também pré-renderiza uma página HTML por idioma (`/` e `/pt-br/`) e gera
o `sitemap.xml`. Título, descrição, Open Graph e JSON-LD saem de `src/seo.js`.

## Verificações

```bash
npm run lint          # ESLint (lint:fix corrige)
npm run format:check  # Prettier (format corrige)
npm test              # Vitest
```

O CI roda as três e o build em cada PR, e o deploy só publica se elas passarem. Outro workflow checa a segurança com
`npm audit` e CodeQL, também toda segunda-feira.

## Artigos

Ficam em `articles/`, em Markdown. Veja `articles/README.md`.

O número de leituras não aparece para os visitantes. Para vê-lo, abra qualquer artigo
com `?reads=on` no endereço; o navegador lembra até você abrir um com `?reads=off`.

Os comentários usam o [giscus](https://giscus.app) e ficam nas Discussions deste
repositório. A configuração é `comments` em `src/data.js`; com `categoryId` vazio, eles
não aparecem.

## Personalizando o conteúdo

O site abre em inglês e tem um seletor EN/PT na barra. Os textos ficam em
`src/content/en.js` e `src/content/pt-BR.js`; edite os dois, com a mesma
estrutura. Dados comuns aos dois idiomas (nome, contatos, links) ficam em
`src/data.js`.

Para abrir direto em português, use `https://rodolfoplondero.github.io/pt-br/`.

O botão de download do currículo exporta em PDF o Google Doc de cada idioma
(ids em `src/data.js`), sempre na versão atual. Os documentos precisam estar
compartilhados como "qualquer pessoa com o link: leitor".

O visual segue a marca RPL (veja "Brand and theming" em `CLAUDE.md`).
