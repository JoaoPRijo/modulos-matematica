# Módulos avançados de Matemática: slides interativos

Slides HTML dos quatro módulos avançados de Matemática do Iscte (2026/2027), de João Rijo. Servem para os
alunos estudarem em casa e para os docentes que os queiram usar nas aulas. Correm no browser, no computador e
no telemóvel, sem instalação.

| Módulo | Temas |
| --- | --- |
| Geometria e Trigonometria | 8 |
| Sucessões, Combinatória e Probabilidade | 7 |
| Funções e Números Complexos | 8 |
| Derivadas de Funções e Aplicações | 8 |

## Estrutura

```
index.html                          página inicial, só com os quatro módulos
slides/<módulo>/index.html          página de um módulo, com os seus temas
slides/<módulo>/<tema>/index.html   um baralho por tema
assets/js/slides.js                 motor comum: navegação, exercícios, gráficos, tabelas de sinal
assets/css/slides.css               aspeto dos slides, com modo escuro automático
assets/css/paginas.css              aspeto da página inicial e das páginas dos módulos
```

Cada módulo é independente: o índice, a barra de cima e o último diapositivo só mostram os temas do módulo.
Para dar aos alunos apenas um módulo, use o endereço `slides/<módulo>/`.

Não há passo de compilação: o que está no repositório é o que se publica. As fórmulas usam o MathJax e os
tipos de letra vêm do Google Fonts, por isso é preciso ligação à Internet.

## Cada baralho

1. Capa e plano, com o que convém saber antes.
2. Secções numeradas: definições, exemplos resolvidos, exercícios aleatórios e perguntas rápidas.
3. Resumo e treino: flashcards, resumo, exercícios para casa e soluções.
4. Explorar em casa: uma aplicação e uma demonstração ou um exemplo extra.

## Editar um diapositivo

Cada diapositivo é uma `<section class="slide">` com `data-id` (endereço), `data-title` (título na barra de cima)
e `data-sec` (secção). O que tem a classe `step` aparece passo a passo. Os diapositivos com `data-w="…"` têm um
componente interativo, definido no fim do ficheiro ou em `assets/js/slides.js`.

Caixas: `def` (definição), `prop` e `teo` (propriedades e teoremas), `erro` (enunciado), `ex` (resolução),
`nota` e `ideia`.

As cores têm sempre o mesmo significado: azul para a abcissa, o cosseno e a parte real; laranja para a ordenada,
o seno e a parte imaginária; verde para o declive, a razão e as tangentes; roxo para distâncias, limites e
ordenadas na origem; verde e vermelho para os sinais + e −.

Os títulos e a ordem dos temas estão na lista `MODULOS`, no início de `assets/js/slides.js`, e na página de cada módulo.

## Teclas

→ ou ↓ avança, ← ou ↑ recua, I abre o índice, E liga o modo estudo, F põe em ecrã inteiro.
Q abre o quadro branco: o ecrã fica todo branco, para escrever no quadro com o projetor ligado. Com Q, Esc ou o
apontador, volta-se ao mesmo diapositivo, no mesmo passo.
