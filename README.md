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

## Personalizando o conteúdo

O site abre em inglês e tem um seletor EN/PT na barra. Os textos ficam em
`src/content/en.js` e `src/content/pt-BR.js`; edite os dois, com a mesma
estrutura. Dados comuns aos dois idiomas (nome, contatos, links) ficam em
`src/data.js`.

Para abrir direto em português, use `https://rodolfoplondero.github.io/?lang=pt-BR`.

Para mostrar o botão de download do currículo, adicione o PDF em
`public/resume.pdf` e preencha `profile.resumeFile` em `src/data.js`.

O avatar do hero (`src/components/Avatar.jsx`) e as capas dos cards de projeto
são placeholders com as iniciais/inicial do nome — para usar uma foto ou
screenshot real, troque o SVG por uma tag `<img>` apontando para um arquivo em
`public/`.
