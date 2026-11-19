---
version: 1
slug: "web-index-html"
primary_target: "web/index.html"
related_targets: []
---

# Calculadora (tela principal)

Escopo: tela única de trabalho da calculadora. Modo: Operate.
Público: professor avaliando em projetor e alunos estudando. Tarefa: digitar vetores, escolher a operação, ler resultado, conta e geometria.
Restrições: claro e escuro (sistema + alternância); catálogo de operações vem da API; dimensão 2..N.
Escolha do usuário: fusão do Caderno Quadriculado (identidade) com o padrão da categoria (estrutura e acabamento). Rejeitado: aparência de rascunho, genérico, gráfico fraco, "cara de IA".

## Direction contract

THESIS: A conta e a geometria são a mesma coisa vista de dois lados; a tela recusa o arranjo "cartão de entrada + cartão de resultado + gráfico pequeno" e dá ao gráfico a maior área.
OWN-WORLD: Papel neutro e tinta azul-preta; caneta azul (A), caneta verde (B), caneta vermelha (resultado), marca-texto amarelo. Fios de 1px, sem sombras decorativas. Quadriculado de 5 mm existe só dentro do gráfico, onde é instrumento de medida. Escuro = lousa azul-noite com as mesmas canetas clareadas. Fórmulas tipografadas em KaTeX.
STORY: Quem assiste entende o que foi calculado e por quê; o aluno refaz a conta à mão a partir do passo a passo.
FIRST VIEWPORT: Barra superior fina (nome, abas de operação, tema). Coluna esquerda 360px: dimensão, vetores A/B coloridos pela caneta, escalar quando a operação pede. Centro: gráfico 2D/3D ocupando a maior área. Direita 420px: resposta grifada com marca-texto, passo a passo em KaTeX, histórico abaixo. Recalcula ao digitar.
FORM: Caderno Quadriculado (candidato 1 da lista) fundido ao padrão da categoria por escolha do usuário; assinatura: grifo de marca-texto que liga cada passo ao componente correspondente no gráfico (passar o mouse num passo desenha a projeção tracejada no eixo). seed: none (roll key d1436937 printed no SEED REFERENCE; direction is a user-directed fusion of the pick and the canon, not a rolled card)
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
