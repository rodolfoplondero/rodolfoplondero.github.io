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

## Artigos

Ficam em `articles/`, em Markdown. Veja `articles/README.md`.

## Personalizando o conteúdo

O site abre em inglês e tem um seletor EN/PT na barra. Os textos ficam em
`src/content/en.js` e `src/content/pt-BR.js`; edite os dois, com a mesma
estrutura. Dados comuns aos dois idiomas (nome, contatos, links) ficam em
`src/data.js`.

Para abrir direto em português, use `https://rodolfoplondero.github.io/pt-br/`.

O botão de download do currículo exporta em PDF o Google Doc de cada idioma
(ids em `src/data.js`), sempre na versão atual. Os documentos precisam estar
compartilhados como "qualquer pessoa com o link: leitor".

O avatar do hero (`src/components/Avatar.jsx`) e as capas dos cards de projeto
são placeholders com as iniciais/inicial do nome — para usar uma foto ou
screenshot real, troque o SVG por uma tag `<img>` apontando para um arquivo em
`public/`.
