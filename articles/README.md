# Artigos

Cada artigo é uma pasta, com um arquivo por idioma:

```
articles/
  meu-artigo/
    en.md        → /articles/meu-artigo/
    pt-BR.md     → /pt-br/articles/meu-artigo/
    fluxo.png    → use no texto como ![descrição](fluxo.png)
```

Um idioma só também funciona. Todo arquivo começa assim:

```
---
title: Título do artigo
description: Uma ou duas frases. É o que aparece no Google e na prévia do link.
date: 2026-12-22
tags: UiPath, REFramework
draft: true
---
```

- `slug: outro-endereco` (opcional) troca o fim da URL só naquele idioma.
- `updated: 2027-01-10` (opcional) mostra a data de revisão.
- Comece as seções do texto em `##`; o título da página já é o `h1`.
- Blocos de código aceitam a linguagem: `vbnet`, `csharp`, `json`, `xml`, `python`, `sql`...

## Gráficos e fluxos

Salve como `.svg` na pasta do artigo e use sozinho em um parágrafo:

```
![Descrição para quem não vê a imagem](fluxo.pt-BR.svg "Legenda")
```

O SVG entra na própria página. Use as cores do tema, com um valor de reserva
para a prévia no GitHub: `style="fill: var(--color-text, #1e293b)"`. Um
`viewBox` com cerca de 380 de largura mantém o texto legível no celular.

## Rascunhos

Com `draft: true`, o artigo aparece em `npm run dev` e fica fora
do site publicado. O repositório é público, então o arquivo ainda pode ser lido
no GitHub. Para publicar, apague a linha `draft` e faça o merge em `master`.
