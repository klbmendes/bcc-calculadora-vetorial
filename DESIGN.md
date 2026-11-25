---
name: Calculadora Vetorial
description: Caderno quadriculado de Álgebra Linear, com uma caneta por vetor, marca-texto na resposta e a conta tipografada em KaTeX.
colors:
  papel: "#F4F6F9"
  superficie: "#FFFFFF"
  superficie-afundada: "#EEF1F6"
  superficie-elevada: "#E6EAF0"
  papel-grafico: "#FFFFFF"
  grade: "#E1EAF4"
  grade-forte: "#C3D5E8"
  tinta: "#161D2B"
  tinta-suave: "#4A5468"
  tinta-fraca: "#5C6579"
  fio: "#DDE2EA"
  fio-forte: "#C5CCD8"
  vetor-0: "#2747C4"
  vetor-1: "#0F7F55"
  vetor-2: "#8238B0"
  vetor-3: "#57514B"
  resultado: "#C9303D"
  marca-texto: "#FCE45C"
  marca-texto-forte: "#F2CF1D"
  sobre-marca-texto: "#161D2B"
  erro: "#9C1C55"
  erro-fundo: "#FBEAF1"
  aviso: "#8A5A00"
  aviso-fundo: "#FFF4D6"
  foco: "#2747C4"
  papel-escuro: "#0F141D"
  superficie-escuro: "#151C28"
  superficie-afundada-escuro: "#0B1018"
  superficie-elevada-escuro: "#232D3D"
  papel-grafico-escuro: "#121A26"
  grade-escuro: "#1C2635"
  grade-forte-escuro: "#2A384C"
  tinta-escuro: "#E9EDF4"
  tinta-suave-escuro: "#B0BACB"
  tinta-fraca-escuro: "#8C97AA"
  fio-escuro: "#253043"
  fio-forte-escuro: "#34425A"
  vetor-0-escuro: "#8EA4FF"
  vetor-1-escuro: "#4FD1A0"
  vetor-2-escuro: "#CDA2FF"
  vetor-3-escuro: "#CFC7BC"
  resultado-escuro: "#FF7A84"
  marca-texto-forte-escuro: "#E8CF4A"
  erro-escuro: "#FF8FC2"
  erro-fundo-escuro: "#3A1529"
  aviso-escuro: "#F2C766"
  aviso-fundo-escuro: "#33280D"
  foco-escuro: "#8EA4FF"
typography:
  display:
    fontFamily: "KaTeX_Main, \"Times New Roman\", serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.4vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.3
  headline:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
  body-sm:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.5
  caption:
    fontFamily: "\"Atkinson Hyperlegible Next\", \"Segoe UI\", system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  numero:
    fontFamily: "\"Atkinson Hyperlegible Mono\", ui-monospace, \"Cascadia Mono\", monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  formula:
    fontFamily: "KaTeX_Main, \"Times New Roman\", serif"
    fontSize: "1.08em"
    fontWeight: 400
rounded:
  traco: "2px"
  sm: "6px"
  md: "10px"
  pilula: "999px"
  circulo: "50%"
  grifo: "0.2em 0.35em 0.25em 0.3em"
spacing:
  esp-1: "0.25rem"
  esp-2: "0.5rem"
  esp-3: "0.75rem"
  esp-4: "1rem"
  esp-5: "1.5rem"
  esp-6: "2rem"
components:
  barra-superior:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    height: "3.75rem"
    padding: "0 1.5rem"
  botao:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    height: "2.75rem"
    padding: "0 1rem"
  botao-hover:
    backgroundColor: "{colors.superficie-elevada}"
  botao-desabilitado:
    backgroundColor: "{colors.superficie-afundada}"
    textColor: "{colors.tinta-fraca}"
  botao-discreto:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-suave}"
    rounded: "{rounded.sm}"
    size: "2.75rem"
  botao-discreto-hover:
    textColor: "{colors.tinta}"
  operacao-sinal:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    typography: "{typography.formula}"
    height: "2.75rem"
  lista-operacoes:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0"
  opcao-operacao:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    height: "2.75rem"
    padding: "0.25rem 1rem"
  opcao-operacao-foco:
    backgroundColor: "{colors.superficie-elevada}"
  dimensao-escrita:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    height: "2rem"
  folha:
    backgroundColor: "{colors.superficie}"
    padding: "2rem 1.5rem 2rem 3.5rem"
  link-acao:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    typography: "{typography.body-sm}"
    height: "2rem"
  campo-vetor:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    typography: "{typography.numero}"
    rounded: "0"
    height: "2rem"
    width: "3rem"
  campo-vetor-invalido:
    backgroundColor: "{colors.erro-fundo}"
  botao-sinal:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.formula}"
    size: "2.75rem"
  resposta-grifada:
    backgroundColor: "{colors.marca-texto}"
    textColor: "{colors.tinta}"
    typography: "{typography.display}"
  numero-passo:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-fraca}"
    typography: "{typography.body-sm}"
  numero-passo-ativo:
    textColor: "{colors.tinta}"
  esqueleto:
    backgroundColor: "{colors.superficie-elevada}"
    rounded: "{rounded.sm}"
    height: "1.25rem"
  tela-grafico:
    backgroundColor: "{colors.papel-grafico}"
    rounded: "0"
  selo-explorar:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pilula}"
    height: "2.75rem"
    padding: "0 1rem"
  aviso-erro:
    backgroundColor: "{colors.erro-fundo}"
    textColor: "{colors.erro}"
    rounded: "{rounded.md}"
    padding: "1rem"
  aviso-aviso:
    backgroundColor: "{colors.aviso-fundo}"
    textColor: "{colors.aviso}"
    rounded: "{rounded.md}"
    padding: "1rem"
  item-historico:
    backgroundColor: "transparent"
    textColor: "{colors.tinta}"
    height: "2rem"
---

# Design System: Calculadora Vetorial

## Overview

**Creative North Star: "O Caderno Quadriculado"**

A tela é a folha de caderno de quem estuda Álgebra Linear, passada a limpo. Papel neutro, tinta azul-preta, e cada vetor escrito com a sua caneta: azul para o primeiro, verde para o segundo, roxa e grafite para os seguintes, vermelha para o resultado. A mesma cor acompanha o vetor em todo lugar onde ele aparece (traço do nome, sublinhado dos campos, legenda, seta no gráfico, rótulo na ponta), de modo que quem assiste de longe liga o número digitado à seta desenhada sem ler nada. O amarelo do marca-texto é o único gesto "à mão" do sistema: grifa a resposta e o passo que o usuário está examinando, e o mesmo grifo aparece no gráfico sobre o componente correspondente. Quando a resposta chega, o grifo corre sob ela no mesmo tempo em que a seta do resultado se desenha no plano.

O acabamento é o de uma ferramenta de trabalho, não o de um rascunho: fios de 1px, superfícies chapadas, controles de 44px, tipografia Atkinson Hyperlegible pensada para leitura a distância, números com algarismos tabulares e fórmulas tipografadas em KaTeX. A conta e a solução são escritas numa folha pautada com margem vermelha, como no caderno: a operação é o próprio sinal da conta, os vetores ficam em coluna entre parênteses e as ações são palavras sublinhadas, não botões com caixa. O quadriculado existe apenas dentro do gráfico, onde é instrumento de medida. A densidade é a de um caderno de estudo: três colunas de trabalho simultâneas no desktop, cada uma rolando por conta própria, sem cartões empilhados nem decoração.

O tema escuro é a mesma folha transposta para uma lousa azul-noite: as superfícies escurecem, as canetas clareiam para manter contraste e o grifo deixa de ser uma faixa opaca para virar um traço luminoso sob o texto. Na lousa, o que sobe da folha fica mais claro, não mais sombreado. O usuário escolhe entre seguir o sistema, claro e escuro.

**Key Characteristics:**
- Uma caneta por vetor, idêntica na entrada, na legenda, no gráfico e na conta.
- Marca-texto amarelo como assinatura: grifa a resposta e liga cada passo ao componente no gráfico.
- Fios de 1px e camadas tonais no lugar de sombras.
- Folha pautada com margem nas colunas da conta e da solução; quadriculado só dentro do gráfico, com passo "redondo" (1, 2 ou 5 × 10ⁿ).
- A interface é escrita, não montada: sinal da conta como escolha, vetor em coluna, ações sublinhadas, "Solução." e "Resposta." em prosa.
- Fórmulas sempre em KaTeX; números digitados com algarismos tabulares.
- Claro (caderno) e escuro (lousa) com os mesmos papéis de cor, mais a opção de seguir o sistema.

## Colors

Uma folha neutra levemente azulada, tinta azul-preta e cinco canetas cujo significado é sempre "este vetor", mais um marca-texto amarelo reservado para o que está sendo explicado.

### Primary
- **Caneta Azul** (#2747C4 claro / #8EA4FF escuro): identidade do primeiro vetor (a⃗). Traço ao lado do nome, sublinhado de 3px dos campos, seta, ponta e rótulo no gráfico, item da legenda. Também é a cor do anel de foco (`foco`) e do cursor de texto, o único uso da caneta azul fora do vetor.

### Secondary
- **Caneta Verde** (#0F7F55 / #4FD1A0): identidade do segundo vetor (b⃗), com exatamente os mesmos pontos de aplicação da caneta azul.
- **Caneta Roxa** (#8238B0 / #CDA2FF) e **Caneta Grafite** (#57514B / #CFC7BC): terceiro e quarto vetores, prontas para operações com mais entradas. A grafite é um cinza quente, escolhido para não competir com o âmbar do aviso.

### Tertiary
- **Caneta Vermelha** (#C9303D / #FF7A84): o vetor resultado no gráfico e na legenda. Em operações de resultado vetorial ela existe desde o início, recolhida na origem, e se desenha até a ponta quando a resposta chega.
- **Marca-texto** (#FCE45C): faixa do grifo da resposta e do passo ativo no tema claro.
- **Marca-texto Forte** (#F2CF1D / #E8CF4A): grifo no gráfico (projeção do componente), círculo do número do passo ativo, fundo da seleção de texto e traço luminoso do grifo no tema escuro. Texto sobre ele usa sempre a **Tinta sobre Marca-texto** (#161D2B), escura nos dois temas.

### Neutral
- **Papel** (#F4F6F9 / #0F141D): fundo da página e da coluna do gráfico.
- **Superfície** (#FFFFFF / #151C28): a folha das colunas de entradas e de resultado, barra superior e a lista de operações.
- **Pauta** (#D6E3F0 / #1F2A3A) e **Margem** (#E6A7A7 / #6B3440): linhas da folha a cada 2rem (`linha`) e a margem vertical a 2.5rem da borda (`margem-folha`). Exclusivas das colunas da conta e da solução.
- **Superfície Afundada** (#EEF1F6 / #0B1018): o fundo das teclas `kbd` na ajuda e de botões desabilitados.
- **Superfície Elevada** (#E6EAF0 / #232D3D): o que sobe da folha: foco e hover na lista de operações e barras de esqueleto do carregamento. No escuro ela é mais clara que a superfície, porque na lousa elevar é clarear.
- **Papel do Gráfico** (#FFFFFF / #121A26): fundo da tela do gráfico.
- **Grade** (#E1EAF4 / #1C2635) e **Grade Forte** (#C3D5E8 / #2A384C): linhas secundárias e principais do quadriculado; exclusivas do gráfico.
- **Tinta** (#161D2B / #E9EDF4): texto principal, títulos, valores digitados, parênteses das colunas e ações escritas.
- **Tinta Suave** (#4A5468 / #B0BACB): rótulos de seção, descrições, eixo zero e números dos eixos do gráfico.
- **Tinta Fraca** (#5C6579 / #8C97AA): dicas, índices dos componentes, descrições dos passos, rodapé do gráfico, números das contas.
- **Fio** (#DDE2EA / #253043): divisórias de 1px entre colunas, passos e seções.
- **Fio Forte** (#C5CCD8 / #34425A): contorno dos botões dos avisos e da lista de operações; barra de rolagem.

### Estados
- **Erro** (#9C1C55 / #FF8FC2) sobre **Fundo de Erro** (#FBEAF1 / #3A1529): um carmim-framboesa, deliberadamente afastado da caneta vermelha. Campos inválidos e aviso "Não foi possível calcular".
- **Aviso** (#8A5A00 / #F2C766) sobre **Fundo de Aviso** (#FFF4D6 / #33280D): incompatibilidade de dimensão, sempre com a ação que resolve.

### Temas
O `<html>` recebe sempre o tema efetivo em `data-tema` ("claro" ou "escuro"), resolvido antes da primeira pintura; "seguir o sistema" é apenas uma escolha que se converte em um dos dois. Os valores claros vivem em `:root` e cada valor escuro é definido uma única vez em `:root[data-tema="escuro"]`. O gráfico lê as cores dos mesmos tokens e é redesenhado quando o tema muda.

### Named Rules
**The Caneta-por-Vetor Rule.** A cor de caneta significa "este vetor" e nada mais. Cada vetor de entrada recebe a caneta do seu índice (`--vetor-0` a `--vetor-3`) e o resultado recebe a vermelha; a cor nunca é usada para decorar, agrupar ou indicar estado de interface. A única exceção é o foco, que empresta a caneta azul.

**The Erro-não-é-Resultado Rule.** O erro usa carmim-framboesa, nunca a vermelha do resultado. Uma resposta correta e uma falha não podem ter a mesma cor.

**The Seleção-é-Escrita Rule.** O que está escolhido aparece escrito na folha (a conta da operação, "vetores em ℝ²"), sublinhado em pontilhado como lugar de troca; na lista aberta, a opção atual ganha peso 700 e o grifo. Nunca uma caneta: a cor continua livre para identificar vetores.

**The Grifo-Único Rule.** O amarelo do marca-texto só marca o que está sendo explicado agora: a resposta, o passo ativo e a projeção desse passo no gráfico (e a seleção de texto do próprio usuário). Não serve como cor de destaque, de alerta ou de fundo.

## Typography

**Display Font:** KaTeX_Main (via KaTeX), com Times New Roman e serif como reserva
**Body Font:** Atkinson Hyperlegible Next (com Segoe UI, system-ui, sans-serif)
**Label/Mono Font:** Atkinson Hyperlegible Mono (com ui-monospace, Cascadia Mono, monospace)

**Character:** Uma sans de alta legibilidade, desenhada para baixa visão, carrega toda a interface e aguenta projeção; a matemática é composta em KaTeX, como num livro, e os números digitados usam a irmã mono da mesma família, com algarismos de largura fixa. O zero cortado da Atkinson é mantido de propósito: separa 0 de O nos números digitados.

### Hierarchy
- **Display** (400, clamp(1.75rem, 1.2rem + 1.4vw, 2.5rem), 1.3): a resposta grifada, em KaTeX. É o maior texto da tela e o único display.
- **Headline** (800, 1.375rem, 1.2, -0.01em): título da operação no painel de resultado e título do gráfico ("Plano ℝ²", "Espaço ℝ³"). Também o tamanho do nome do vetor (a⃗, b⃗) nas entradas.
- **Title** (800, 1.0625rem, 1.15, -0.01em): nome do produto na barra superior.
- **Body** (400, 1.0625rem, 1.5, algarismos tabulares): texto corrido, contas dos passos, opções de dimensão. A descrição da operação limita-se a 42ch.
- **Body-sm** (400 ou 500, 0.9375rem): ações escritas, "vetores em", fórmula geral, legenda do gráfico, legenda da figura e contas anteriores.
- **Label** (700, 0.9375rem, sem caixa alta): rótulos de seção ("Dimensão", "Passo a passo", "Histórico", "Escalar k"), em tinta suave.
- **Caption** (400, 0.8125rem): mensagens de erro de campo, "só em ℝⁿ" na lista de operações, dica das contas. O que precisa ser lido do fundo da sala (índices a₁…aₙ, descrição de cada passo, dica do passo a passo, rodapé do gráfico, legenda da dimensão) usa Body-sm (0.9375rem).
- **Número** (Atkinson 500, 1.25rem `texto-numero`, algarismos tabulares, centralizado): valores digitados nos campos dos vetores e do escalar. A mono fica só nas teclas `kbd` da ajuda.
- **Fórmula** (KaTeX, 1.08em `escala-katex` do contexto): toda notação matemática, inclusive o sinal da conta, a lista de operações, legenda e contas anteriores.

### Named Rules
**The Matemática-é-KaTeX Rule.** Toda notação matemática (vetores com seta, índices, ℝⁿ, símbolos de operação, tuplas) é composta em KaTeX, nunca imitada com a fonte de interface. Números que o usuário digita ficam na fonte da interface com algarismos tabulares; números que a conta mostra ficam em KaTeX.

**The Sem-Caixa-Alta Rule.** Rótulos de seção ganham hierarquia pelo peso (700) e pela tinta suave, não por caixa alta ou espaçamento aberto.

## Layout

O modelo espacial é uma mesa de trabalho de altura fixa: barra superior de 3.75rem (60px) e, abaixo, uma grade de três colunas que ocupa exatamente o resto da janela (100dvh − barra). Entradas à esquerda (minmax(18rem, 21rem)), gráfico no centro com toda a sobra (minmax(0, 1fr)) e conta à direita (minmax(21rem, 26rem)). Cada coluna rola de forma independente; as colunas laterais são folhas pautadas e se separam do gráfico por fios de 1px. O gráfico é sempre a maior área da tela.

O ritmo segue uma escala de 4px: 4, 8, 12, 16, 24 e 32px (`esp-1` a `esp-6`). Os painéis têm recuo interno de 24px; grupos dentro de um painel (dimensão, vetores, ações; operação, resposta, passos) ficam a 32px; vetores entre si a 24px; campos de um mesmo vetor a 8px. Os componentes de um vetor descem em coluna, um por linha da pauta, e os vetores ficam lado a lado quando cabem; dimensões altas crescem para baixo, sem rolagem lateral.

Na folha, a medida é a linha da pauta (2rem, `linha`): campos, ações escritas e contas anteriores ocupam uma linha, e os blocos se separam por uma linha inteira. Botões dos avisos e opções da lista de operações têm 44px (`altura-md`). Com ponteiro grosso (`pointer: coarse`), nenhum alvo de toque fica abaixo de 44px: campos, ações escritas, contas anteriores e o botão ± sobem para `altura-md`.

Comportamento responsivo:
- **Acima de 75rem:** três colunas.
- **Até 75rem:** duas colunas. Entradas à esquerda ocupando toda a altura; gráfico (mínimo 26rem) em cima e conta embaixo, à direita. Nada rola na horizontal.
- **Até 62rem:** a legenda do gráfico desce para uma linha própria abaixo do título.
- **Até 48rem:** uma coluna na ordem conta → solução → gráfico (mínimo 26rem) → contas anteriores. A barra deixa de ser fixa, esconde o subtítulo e encurta "ajuda e atalhos" para "ajuda"; os vetores ficam um sob o outro.
- **Projetor (60–75rem de largura e até 50rem de altura, como 1024×768):** volta às três colunas (entradas 15–17rem, gráfico, conta 17–20rem), para a resposta ficar acima da dobra em vez de descer para baixo do gráfico. A tela inteira cabe na altura (cada coluna rola sozinha) e o gráfico fica com toda a altura que sobra.
- **Até 30rem:** o gráfico usa cerca de 5 divisões de grade em vez de 10, para que os números dos eixos não se amontoem.
- **Toque, entre 48rem e 75rem:** a coluna de entradas alarga até 22rem, para caber os vetores com o botão ±.
- **Toque com a página rolando (até 75rem):** o gráfico não captura o dedo até a pessoa pedir (ver Gráfico).

Dentro do gráfico, a escala é sempre 1:1 (os eixos x e y compartilham a unidade; a caixa 3D tem lados proporcionais às extensões). A faixa de cada eixo inclui a origem e os vetores com 1 unidade de folga, e o passo da grade é o menor valor "redondo" (1, 2 ou 5 × 10ⁿ) que dá cerca de 10 divisões. No 2D há linhas secundárias na metade do passo.

## Elevation & Depth

O sistema é plano. Não há sombras: a profundidade vem de camadas tonais e de fios de 1px. O papel fica atrás; as colunas de entradas e de resultado sobem um tom para a superfície; o que deve parecer rebaixado (teclas da ajuda, botão desabilitado) desce para a superfície afundada; o que sobe da folha (hover na lista de operações, esqueletos) usa a superfície elevada. A única sombra é a curta da lista de operações aberta, porque ela flutua sobre a folha. No claro, elevada e afundada são ambas um pouco mais escuras que a superfície; no escuro, a afundada escurece e a elevada clareia, como giz sobre a lousa. A tela do gráfico fica em papel de gráfico, sem contorno, recuada 24px das bordas da coluna. A barra superior se separa do conteúdo apenas pelo fio inferior, mesmo quando fixa. A barra de ferramentas do Plotly fica transparente, com ícones em tinta fraca que escurecem para tinta no hover.

### Named Rules
**The Fio-não-Sombra Rule.** Separação é feita com fio de 1px ou mudança de tom de superfície. Uma superfície nova escolhe entre papel, superfície, superfície afundada e superfície elevada; não ganha sombra para se destacar.

**The Pauta-e-Quadriculado Rule.** A folha pautada é onde se escreve (conta, solução, contas anteriores); o quadriculado é instrumento de medida e existe somente dentro do gráfico. Nenhum outro fundo ganha textura.

## Shapes

Quase nada tem canto, porque quase nada tem caixa: a folha, os campos e as ações são linhas. 6px (`sm`) para os botões dos avisos, a lista de operações e o esqueleto de carregamento; 10px (`md`) para os avisos e o aviso de desfazer. Pílula (999px) só no selo "Explorar o gráfico".

O campo de componente é só o traço da caneta: sem contorno nem fundo, uma base reta de 2px na cor do vetor. Os parênteses da coluna são arcos de 2px em tinta. A margem da folha é um fio de 1.5px. As amostras de caneta (ao lado do nome do vetor e na legenda) são traços de 4px de altura com 2px de raio, 1.375rem e 1.125rem de largura. Os passos são numerados por extenso, "(1)", "(2)", como num livro.

O grifo é a única forma desenhada "à mão": uma faixa com raios irregulares (`rounded.grifo`: 0.2em 0.35em 0.25em 0.3em, fora da escala de propósito), girada −0.6°, que cobre a metade inferior do texto (do 48% da altura até a base) no tema claro e vira um traço de 20% da altura sob a linha no tema escuro.

Os ícones são traços de linha num quadro de 24px, espessura 1.75, pontas e junções arredondadas, sem preenchimento, exibidos a 18px dentro dos botões e a 20px nos avisos. O ícone do produto é um quadrado de tinta (raio 7 num quadro de 32) com uma seta na caneta azul da lousa sobre um traço na caneta verde da lousa, os mesmos tokens do tema escuro.

## Components

### Buttons
A interface quase não tem botões com caixa: o que se faz na folha é escrito.
- **Ação escrita (`link-acao`):** palavra em 0.9375rem, tinta, sublinhado de 1px a 55% e afastado 0.3em; no hover o sublinhado engrossa para 2px na cor cheia. Altura mínima de uma linha da pauta (2rem; 44px no toque). Usada em "trocar a e b · apagar · usar exemplo", "copiar LaTeX", "limpar", "ajuda e atalhos" e "tema claro/escuro/segue o sistema".
- **Botão padrão (`botao`):** fica para dentro dos avisos ("Usar dimensão 3", "Tentar de novo"), para o diálogo de ajuda e para "Concluir" no gráfico: superfície, contorno de fio forte, 6px, 44px.
- **Ícone discreto:** só o "centralizar a vista" do gráfico, quadrado de 44px com `aria-label`.
- **Foco:** anel global de 2px na cor de foco, afastado 2px.

### Chips
- **Dimensão:** escrita na folha, "vetores em ℝ²". É um `<select>` nativo sem caixa, sublinhado em pontilhado de 2px (sólido no hover), com uma divisa desenhada à direita; a largura acompanha o texto. As opções vêm agrupadas em "viram desenho" (2 e 3) e "viram barras por componente" (4 a 8), para a fronteira continuar à vista.

### Cards / Containers
- **Corner Style:** 10px para a tela do gráfico e os avisos; 6px para a caixa da fórmula geral.
- **Background:** colunas em superfície sobre papel; tela do gráfico em papel de gráfico; caixa da fórmula em superfície afundada com texto em tinta suave.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** fio de 1px na tela do gráfico; avisos têm contorno na própria cor do texto a 30% de opacidade.
- **Internal Padding:** colunas 24px; avisos 16px com ícone de alerta de 20px à esquerda, título em 700, texto explicativo em tinta e, quando houver, um botão padrão que resolve o problema.

### Inputs / Fields
Os vetores são escritos em coluna, como no quadro: "a⃗ =" na caneta do vetor e os componentes entre parênteses, um por linha da pauta.
- **Style:** cada campo é só o traço da caneta: 3rem de largura, uma linha (2rem) de altura, base de 2px na cor do vetor, valor centralizado em Atkinson 1.25rem com algarismos tabulares, sem contorno nem fundo. Hover tinge o fundo com 6% da caneta. O escalar é a linha "k = __" com base em tinta suave. Ao receber foco o conteúdo é selecionado inteiro. Os vetores ficam lado a lado quando cabem.
- **Focus:** anel de 2px na cor da caneta do vetor, afastado 1px.
- **Error:** campo inválido ganha base e texto na cor de erro sobre fundo de erro; uma mensagem em 0.8125rem e cor de erro aparece abaixo da coluna. Vírgula e ponto são aceitos como separador decimal, e o menos tipográfico (−) vale como sinal.
- **Botão ± (toque):** o teclado decimal do iPhone não tem a tecla de menos, então em `pointer: coarse` cada campo ganha à direita um ± de 44px, sem caixa, em tinta suave. Ele troca o sinal sem tirar o foco do campo e fica fora da ordem de tabulação. Com mouse ele não aparece.
- **Prevenção e atalhos:** letras e símbolos que nunca formam número não entram no campo. Colar "(2; 3; 1)", "2, 3, 1" ou colunas de planilha distribui os valores pelos componentes seguintes (";" ou vírgula seguida de espaço separam; a vírgula colada ao número continua decimal). Enter avança para o próximo campo. Ao sair do campo, o hífen inicial vira o menos tipográfico (−).
- **Diagnóstico:** a mensagem nomeia o componente em KaTeX e diz o que fazer: "a₂ não é um número: use dígitos e vírgula ou ponto, como −1,5" ou "Preencha a₂". Enquanto falta algo, a solução diz exatamente o que completar ("Para ver a solução, complete a₂, b₁").
- **Números enormes:** a partir de 10¹⁵ em valor absoluto, a conta e a legenda escrevem o número em notação científica com 4 casas (1,35 × 10²⁰), entre parênteses quando é operando. Se a conta passa do maior número representável, o aviso de erro explica e pede componentes menores.

### Navigation
- **Barra superior:** 60px, superfície com fio inferior, fixa no topo no desktop. Só o nome em Title e "álgebra linear" em Body-sm e tinta fraca, na mesma linha; à direita, "ajuda e atalhos" e o tema como ações escritas. Sem ícones nem abas.
- **Escolha da operação, no sinal da conta:** na folha de entradas, abaixo da dimensão, a conta da operação atual em KaTeX no tamanho Headline (vinda do catálogo, como `a⃗ · b⃗`), sublinhada em pontilhado com uma divisa: é um botão (`aria-haspopup="listbox"`). Abaixo, o nome em itálico e tinta suave ("Produto escalar", e ", só em ℝ³" quando não vale na dimensão atual).
- **Lista de operações:** abre logo abaixo do sinal, em superfície com fio forte, raio 6px e uma sombra curta (a única do sistema, porque a lista flutua sobre a folha). Cada opção tem 44px: símbolo em KaTeX e tinta suave numa coluna de 3.5rem e o nome; a atual em 700 com grifo. Operações que não valem na dimensão atual continuam na lista, com "só em ℝⁿ" em Caption itálico. ↓ no sinal abre e foca a atual; setas, Home e End percorrem; Enter ou espaço escolhem; Esc fecha e devolve o foco ao sinal; tocar fora fecha. Alt+1…n escolhe pela posição de qualquer lugar da tela.

### Resposta Grifada
A assinatura do sistema. Depois das contas vem "Resposta." em 700 e a expressão em KaTeX no tamanho Display, grifada com marca-texto. O grifo é desenhado da esquerda para a direita (clip-path, 520ms, curva de saída cubic-bezier(0.16, 1, 0.3, 1)) toda vez que a resposta muda; enquanto um novo cálculo está em andamento, a resposta anterior fica a 60% de opacidade em vez de sumir. A resposta fica numa linha só: quando não cabe na coluna (produto vetorial com decimais, dimensão 8), a fonte diminui até 60% do Display, e só abaixo disso sobra rolagem horizontal. Nenhuma fórmula mostra rolagem vertical. A resposta em si não é região viva: o painel tem uma região oculta (`aria-live="polite"`) que anuncia "Operação: valor" uma única vez, 900ms depois que a digitação para.

### Copiar LaTeX
Logo abaixo da resposta, a ação escrita "copiar LaTeX" leva a expressão para um relatório; vira "LaTeX copiado" por 2s.

### Passo a Passo
A solução é escrita como num livro, na folha pautada: "**Solução.**" seguido da descrição da operação (do catálogo), "Em geral, …" com a fórmula geral em tinta suave e, abaixo, as contas numeradas "(1)", "(2)"… Cada conta tem a descrição do passo em itálico e tinta suave e a conta em KaTeX numa linha só. Contas que se referem a um componente aceitam hover e foco por teclado; ao ativar, o número fica em tinta e 700 e a conta recebe o mesmo grifo da resposta, enquanto o gráfico grifa aquele componente. Cada conta focável é nomeada pela própria descrição e conta (`aria-labelledby`). Uma dica em Caption explica o gesto ("Passe o mouse" com ponteiro, "Toque" em telas de toque). No celular, tocar numa conta rola a página até o gráfico. O produto escalar termina com o ângulo (cos θ e θ), o mesmo θ desenhado no gráfico.

### Gráfico
Coluna central em papel de gráfico, sem moldura em volta da tela, com cabeçalho (título Headline + ℝⁿ em KaTeX, legenda com amostras de caneta e a tupla de cada vetor em KaTeX, botão discreto de centralizar), a tela do gráfico e um rodapé de dica em Caption. A legenda só lista vetores já calculados.
- **Vetores no plano (2D):** cada vetor é um único traço: linha de 5px na cor da caneta, ponta de seta orientada pelo próprio segmento (22px) e rótulo em negrito de 17px na mesma cor, logo além da ponta.
- **Vetores no espaço (3D):** linha de 7px, cone na ponta (7% do maior vetor) e rótulo em negrito de 17px um pouco além dela.
- **Referência no espaço, como no livro:** a caixa some (sem paredes, grade nem números nas bordas). O chão é o plano xy em z = 0, tingido em grade forte a 20% e quadriculado no passo da grade; os eixos x, y e z saem da origem em tinta suave (3px), com cone e o nome em itálico na ponta positiva, e os números escritos ao longo de cada eixo. Cada vetor fora do chão ganha a sombra no plano xy (traço de 2px na sua caneta, a 35%) e a altura pontilhada da ponta até a sombra, para que se veja se ele sobe ou desce; a ponta diz as coordenadas ("c (6; 4; 3)").
- **O resultado se desenha:** no 2D, quando a resposta chega, a seta vermelha cresce da origem até a ponta em 520ms com saída cúbica, o mesmo tempo do grifo da resposta. Mudanças posteriores nos valores também transitam. Com `prefers-reduced-motion`, a transição é desligada.
- **Eixos e grade:** no 2D, cada eixo termina numa seta, como no caderno (presa à borda do desenho e à linha do zero). Grade principal em grade forte, secundária em grade (2D, metade do passo), eixo zero em tinta suave com 1.5px, títulos de eixo de 14px e números em tinta suave; fonte da interface a 13px; dicas de hover a 14px com a tupla do vetor.
- **Grifo no gráfico:** ao ativar um passo, a projeção do vetor sobre o eixo daquele componente é traçada em marca-texto forte (12px de espessura a 75% no 2D; 16px a 80% no 3D) e uma linha tracejada de 2.5px na cor da caneta liga a ponta do vetor à projeção, igual no 2D e no 3D.
- **Dimensão maior que 3:** barras agrupadas por componente, uma cor de caneta por vetor, e o componente ativo marcado por uma faixa vertical de marca-texto forte a 45%.
- **Vista:** a câmera e o zoom do usuário são preservados entre recálculos; o botão de centralizar restaura a vista inicial (câmera 3D em x 1.3, y 1.15, z 0.75). Arrastar move (2D) ou gira (3D). A roda só aproxima no layout de três colunas fixas; quando a página rola, a roda rola a página e o zoom fica na barra de ferramentas do gráfico.
- **Construção geométrica:** além dos vetores na origem, o gráfico desenha a construção que explica a operação, escolhida pelo catálogo (`construcao`) e explicada em uma frase (`explicacao`) como legenda de figura abaixo do desenho ("**Figura 1.** …", Body-sm em tinta suave). Traços finos (2px), tracejados na cor da caneta envolvida: soma, b na ponta de a e a na ponta de b (paralelogramo); subtração, −b pontilhado a partir da origem, −b na ponta de a e c ligando a ponta de b à de a; escalar, a reta de a pontilhada; produto escalar, a sombra de b sobre a como faixa translúcida por baixo dos vetores, a queda perpendicular tracejada ("proj") e o arco do ângulo com "θ ≈ 42,3°" (uma casa decimal); módulo, os catetos dos componentes; produto vetorial, o plano de a e b sombreado (14%) com contorno tracejado e o esquadro do ângulo reto entre c e a. Produto misto (três vetores, a terceira caneta é a roxa): as nove arestas tracejadas do paralelepípedo de a, b e c, com a base de a e b sombreada; o passo a passo faz b × c por componente, o produto escalar com a, a conferência por Sarrus e os volumes do paralelepípedo e do tetraedro. No plano, cada construção emite sempre o mesmo número de traços, para não interromper a animação do resultado (o 3D não anima).
- **Legenda:** o resultado diz de onde veio (c⃗ = a⃗ + b⃗ = (6; 4)). Um vetor incompleto não some: fica na legenda a 75%, com amostra tracejada e o que falta ("b⃗: falta b₂"). Um resultado impossível na dimensão atual também fica, do mesmo jeito ("c⃗: só em ℝ³"), e a explicação da construção some: ela só aparece quando a construção está de fato desenhada.
- **Notação no texto:** descrições e explicações do catálogo marcam a notação entre cifrões ("Coloque $\vec{b}$ na ponta de $\vec{a}$"); o frontend compõe esses trechos em KaTeX, para a frase usar a mesma notação dos campos e da conta.
- **Rótulos da construção:** o θ fica no meio do arco e o "proj" no meio da queda, ambos empurrados para longe da origem; nas pontas eles cairiam sobre as setas.
- **Teclado:** o gráfico entra na ordem de tabulação (grupo com a descrição dos vetores). Com foco, as setas movem a vista no 2D ou giram a câmera no 3D, + e − aproximam e afastam e 0 centraliza; uma etiqueta em superfície, no canto inferior esquerdo, mostra essas teclas só enquanto o foco veio do teclado; o rodapé repete o resumo ("pelo teclado: setas, + e − e 0"). A barra do Plotly vira botões nomeados em português, alcançáveis por Tab.
- **Toque:** com ponteiro grosso e a página rolando, um botão transparente cobre a figura e deixa o dedo rolar a página; nele fica o selo "Explorar o gráfico" (pílula de 44px em superfície, ícone de mover). Tocar libera girar e mover, mostra a barra do Plotly, acende a moldura com um anel de 2px na cor de foco e troca o selo por um botão "Concluir", que devolve a rolagem.
- **Carregamento:** o Plotly (4,5 MB) baixa em paralelo e não segura a montagem; até ele chegar, a tela mostra "Preparando o gráfico…". Se a rede falhar, aparece "Não foi possível carregar o gráfico. A conta e o passo a passo continuam funcionando." com "Tentar de novo".

### Histórico
"Contas anteriores", na mesma folha da solução e indo até o pé da coluna. Até 8 contas; cada uma é uma linha da pauta: o nome da operação e ℝⁿ sublinhados em Body-sm e tinta suave, seguidos da expressão em KaTeX com reticências. Tocar reabre a conta; "limpar" é uma ação escrita. Estado vazio em texto corrido explica para que serve a lista.

### Desfazer
Ações que apagam dados (apagar, usar exemplo, trocar, reabrir uma conta anterior, limpar as contas, e diminuir a dimensão quando os componentes que saem estavam preenchidos) não pedem confirmação: mostram por 8s um aviso no pé da tela, em tinta com texto em superfície (raio 10px), com o que aconteceu ("Campos apagados.", "Dimensão 2: a₃ e b₃ saíram da conta."; acima de 4 componentes, só quantos), o botão "Desfazer" sublinhado e um botão de fechar. Ctrl+Z faz o mesmo quando o foco não está num campo de texto.

### Ajuda
A ação "ajuda e atalhos" na barra (também a tecla ?) abre um `<dialog>` modal de até 44rem: como usar em três passos, notação, o que cada operação mostra (vindo do catálogo) e os atalhos em `kbd` (mono, superfície afundada, base de 2px; o intervalo de Alt+1…n acompanha o catálogo). Na lista de operações da ajuda, o símbolo fica sobre o nome. Termina com a orientação de preferir o tema claro no projetor. Esc ou o botão de fechar devolvem o foco (à ação de ajuda quando a ajuda foi aberta pela tecla).

### Carregamento
Sem spinners. Antes do primeiro resultado aparecem barras de esqueleto em superfície elevada (a primeira com 44px de altura e 75% da largura, no lugar da resposta), pulsando entre 100% e 45% de opacidade em 1.2s. Com `prefers-reduced-motion`, todas as animações e transições caem para 1ms.

## Do's and Don'ts

### Do:
- **Do** dar a cada vetor a sua caneta (`--vetor-N`) e aplicá-la em todos os lugares onde ele aparece: nome do vetor, traço dos campos, anel de foco dos campos, legenda, seta e rótulo no gráfico.
- **Do** reservar a caneta vermelha (`--resultado`) para o vetor resultado e o carmim-framboesa (`--erro`) para erros.
- **Do** escrever na folha o que está escolhido (a conta da operação, "vetores em ℝ²"), sublinhado em pontilhado como lugar de troca, e escrever as ações como palavras sublinhadas.
- **Do** compor toda notação matemática em KaTeX (`--escala-katex`) e os valores digitados em Atkinson com algarismos tabulares (`--texto-numero`).
- **Do** separar áreas com fio de 1px (`--fio`) ou com os tons de superfície (papel, superfície, afundada, elevada).
- **Do** tirar alturas de controle da escala `--altura-xs` a `--altura-xl`, com a linha da pauta (`--linha`) como medida na folha e 44px (`--altura-md`) como mínimo de toque.
- **Do** limitar transições de estado a cor e fundo em 140ms (`--duracao-rapida`); os únicos movimentos de entrada são o grifo e o desenho do vetor resultado, ambos em 520ms (`--duracao-grifo`).
- **Do** oferecer "Desfazer" (aviso de 8s e Ctrl+Z) em toda ação que apaga dados, em vez de confirmação modal.
- **Do** dar a cada operação nova uma construção do catálogo e uma explicação de uma frase; o gráfico explica, não só mostra.
- **Do** garantir 44px para todo alvo em `pointer: coarse` e oferecer o botão ± onde se digitam números.
- **Do** definir cada novo token de cor duas vezes: o valor claro em `:root` e o escuro em `:root[data-tema="escuro"]`.

### Don't:
- **Don't** usar uma cor de caneta para decorar, agrupar ou sinalizar estado de interface; o foco é a única exceção e usa a caneta azul.
- **Don't** usar o vermelho da caneta de resultado para erro, nem o carmim do erro em um vetor.
- **Don't** usar o amarelo do marca-texto como cor de destaque genérica, botão ou alerta; ele grifa apenas a resposta, o passo ativo e a projeção desse passo.
- **Don't** levar o quadriculado para fora do gráfico nem a pauta para fora das colunas da conta e da solução.
- **Don't** voltar a pôr caixas com borda e raio em volta de campos, ações e passos; na folha, tudo é escrito.
- **Don't** adicionar sombras para destacar superfícies; a única é a da lista de operações, que flutua sobre a folha. Profundidade é tonal, e no escuro elevar é clarear.
- **Don't** escrever rótulos em caixa alta com espaçamento aberto; a hierarquia vem do peso.
- **Don't** imitar fórmulas com a fonte de interface ou com caracteres Unicode soltos quando o KaTeX está disponível.
- **Don't** deixar uma superfície de arrastar (o gráfico) capturar o dedo numa página que rola; ela espera um toque explícito em "Explorar o gráfico".
- **Don't** esconder operações indisponíveis nem apagá-las com opacidade; elas ficam na lista, legíveis, com "só em ℝⁿ" dizendo onde valem.
