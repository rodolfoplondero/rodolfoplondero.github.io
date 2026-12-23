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
  Depois de publicar, não troque: visualizações, leituras e notas são do endereço.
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

### Ícones da UiPath

Para robô, agente, gatilho, pessoa e e-mail, use os ícones oficiais
do pacote `@uipath/apollo-ui-icons` (`npm pack @uipath/apollo-ui-icons`,
pasta `dist/static/svg`), licença MIT. Não redesenhe nem mude o traço ou as cores:

```
<g transform="translate(24 33) scale(2)" style="color: var(--color-text, #1e293b)">
  <!-- os <path> do ícone, sem alterar -->
</g>
```

- Os ícones usam `currentColor`, então só a cor do grupo segue o tema.
- Copie para o SVG o comentário de licença que as outras figuras têm e, no fim do
  artigo, a linha de crédito. A licença está em `LICENSE-uipath-icons.txt`.
- A MIT não cobre marca registrada: não use o logotipo da UiPath nem os ícones de
  produto (Studio, Orchestrator), que ficam com desenho próprio, e não dê a
  entender que ela apoia o artigo.

### Animações

A figura toca quando entra na tela. Marque as partes do SVG com uma classe e
diga o momento, em segundos, com `--d`:

```
<rect class="a-step" style="--d: 0.5s; fill: ..." />
```

| Classe | Efeito |
| --- | --- |
| `a-step` | aparece subindo |
| `a-pop` | aparece com um salto |
| `a-grow` | cresce da esquerda (barras) |
| `a-draw` | se desenha; pede `pathLength="1"` no traço |
| `a-spin` | gira; pede `transform-origin` no centro |
| `a-nudge` | balança |
| `a-blink` | pisca (olhos) |
| `a-travel` | percorre um caminho; pede `offset-path` |

Os movimentos contínuos param sozinhos. Sem JavaScript, na impressão ou para
quem desativa animações, a figura aparece completa.

## Calculadora de RPA

`<!-- rpa-calculator -->`, sozinho em um parágrafo, vira a calculadora "vale a pena
automatizar?". Os textos e os números de exemplo estão em `src/content/`, e a conta,
em `src/article-calculator.js`. Sem JavaScript ela não aparece, então o texto em volta
precisa fazer sentido sem ela.

## Classificador de exceções

`<!-- exception-classifier -->`, sozinho em um parágrafo, vira as três perguntas do
artigo sobre exceções. As perguntas e as respostas estão em `src/content/`, e a regra,
em `src/article-classifier.js`. Sem JavaScript ele também não aparece.

## Rascunhos

Com `draft: true`, o artigo aparece em `npm run dev` e fica fora
do site publicado. O repositório é público, então o arquivo ainda pode ser lido
no GitHub. Para publicar, apague a linha `draft` e faça o merge em `master`.
