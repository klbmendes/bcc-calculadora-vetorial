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
  trilho-abas:
    backgroundColor: "{colors.superficie-afundada}"
    rounded: "{rounded.md}"
    padding: "3px"
  aba-operacao:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    height: "2.5rem"
    padding: "0 0.75rem"
  aba-operacao-ativa:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.superficie}"
  aba-operacao-indisponivel:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-fraca}"
  aba-operacao-compacta:
    typography: "{typography.caption}"
    height: "3.5rem"
    padding: "0.25rem 0.5rem"
  selo-restricao:
    backgroundColor: "{colors.superficie-elevada}"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.caption}"
    rounded: "{rounded.pilula}"
    padding: "1px 6px"
  opcao-dimensao:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.numero}"
    height: "2.5rem"
  opcao-dimensao-ativa:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.superficie}"
  opcao-dimensao-toque:
    height: "2.75rem"
  campo-vetor:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.tinta}"
    typography: "{typography.numero}"
    rounded: "6px 6px 0 0"
    height: "3rem"
    padding: "0 0.5rem"
  campo-vetor-invalido:
    backgroundColor: "{colors.erro-fundo}"
  botao-sinal:
    backgroundColor: "{colors.superficie-afundada}"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.formula}"
    rounded: "0 6px 0 0"
    height: "3rem"
    width: "2.75rem"
  formula-operacao:
    backgroundColor: "{colors.superficie-afundada}"
    textColor: "{colors.tinta-suave}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1rem"
  resposta-grifada:
    backgroundColor: "{colors.marca-texto}"
    textColor: "{colors.tinta}"
    typography: "{typography.display}"
  numero-passo:
    backgroundColor: "{colors.superficie-elevada}"
    textColor: "{colors.tinta-fraca}"
    rounded: "{rounded.circulo}"
    size: "1.5rem"
  numero-passo-ativo:
    backgroundColor: "{colors.marca-texto-forte}"
    textColor: "{colors.sobre-marca-texto}"
  esqueleto:
    backgroundColor: "{colors.superficie-elevada}"
    rounded: "{rounded.sm}"
    height: "1.25rem"
  tela-grafico:
    backgroundColor: "{colors.papel-grafico}"
    rounded: "{rounded.md}"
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
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  item-historico-hover:
    backgroundColor: "{colors.superficie-elevada}"
---

# Design System: Calculadora Vetorial

## Overview

**Creative North Star: "O Caderno Quadriculado"**

A tela é a folha de caderno de quem estuda Álgebra Linear, passada a limpo. Papel neutro, tinta azul-preta, e cada vetor escrito com a sua caneta: azul para o primeiro, verde para o segundo, roxa e grafite para os seguintes, vermelha para o resultado. A mesma cor acompanha o vetor em todo lugar onde ele aparece (traço do nome, sublinhado dos campos, legenda, seta no gráfico, rótulo na ponta), de modo que quem assiste de longe liga o número digitado à seta desenhada sem ler nada. O amarelo do marca-texto é o único gesto "à mão" do sistema: grifa a resposta e o passo que o usuário está examinando, e o mesmo grifo aparece no gráfico sobre o componente correspondente. Quando a resposta chega, o grifo corre sob ela no mesmo tempo em que a seta do resultado se desenha no plano.

O acabamento é o de uma ferramenta de trabalho, não o de um rascunho: fios de 1px, superfícies chapadas, controles de 44px, tipografia Atkinson Hyperlegible pensada para leitura a distância, números com algarismos tabulares e fórmulas tipografadas em KaTeX. O quadriculado existe apenas dentro do gráfico, onde é instrumento de medida; fora dele o papel é liso. A densidade é a de um caderno de estudo: três colunas de trabalho simultâneas no desktop, cada uma rolando por conta própria, sem cartões empilhados nem decoração.

O tema escuro é a mesma folha transposta para uma lousa azul-noite: as superfícies escurecem, as canetas clareiam para manter contraste e o grifo deixa de ser uma faixa opaca para virar um traço luminoso sob o texto. Na lousa, o que sobe da folha fica mais claro, não mais sombreado. O usuário escolhe entre seguir o sistema, claro e escuro.

**Key Characteristics:**
- Uma caneta por vetor, idêntica na entrada, na legenda, no gráfico e na conta.
- Marca-texto amarelo como assinatura: grifa a resposta e liga cada passo ao componente no gráfico.
- Fios de 1px e camadas tonais no lugar de sombras.
- Quadriculado só dentro do gráfico, com passo "redondo" (1, 2 ou 5 × 10ⁿ).
- Fórmulas sempre em KaTeX; números digitados em fonte mono tabular.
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
- **Superfície** (#FFFFFF / #151C28): colunas de entradas e de resultado, barra superior, botões e campos.
- **Superfície Afundada** (#EEF1F6 / #0B1018): o que fica rebaixado na folha: trilho das abas, caixa da fórmula geral e o fundo de botões desabilitados.
- **Superfície Elevada** (#E6EAF0 / #232D3D): o que sobe da folha: discos de número dos passos, barras de esqueleto do carregamento, selo de restrição das abas. No escuro ela é mais clara que a superfície, porque na lousa elevar é clarear.
- **Papel do Gráfico** (#FFFFFF / #121A26): fundo da tela do gráfico e das faces da caixa 3D.
- **Grade** (#E1EAF4 / #1C2635) e **Grade Forte** (#C3D5E8 / #2A384C): linhas secundárias e principais do quadriculado; exclusivas do gráfico.
- **Tinta** (#161D2B / #E9EDF4): texto principal, títulos e preenchimento do estado selecionado (aba ativa, dimensão ativa).
- **Tinta Suave** (#4A5468 / #B0BACB): rótulos de seção, descrições, eixo zero e números dos eixos do gráfico.
- **Tinta Fraca** (#5C6579 / #8C97AA): dicas, índices dos componentes, descrições dos passos, rodapé do gráfico, abas indisponíveis.
- **Fio** (#DDE2EA / #253043): divisórias de 1px entre colunas, passos e seções.
- **Fio Forte** (#C5CCD8 / #34425A): contorno de botões, campos e do seletor de dimensão; contorno tracejado das abas indisponíveis; barra de rolagem.

### Estados
- **Erro** (#9C1C55 / #FF8FC2) sobre **Fundo de Erro** (#FBEAF1 / #3A1529): um carmim-framboesa, deliberadamente afastado da caneta vermelha. Campos inválidos e aviso "Não foi possível calcular".
- **Aviso** (#8A5A00 / #F2C766) sobre **Fundo de Aviso** (#FFF4D6 / #33280D): incompatibilidade de dimensão, sempre com a ação que resolve.

### Temas
O `<html>` recebe sempre o tema efetivo em `data-tema` ("claro" ou "escuro"), resolvido antes da primeira pintura; "seguir o sistema" é apenas uma escolha que se converte em um dos dois. Os valores claros vivem em `:root` e cada valor escuro é definido uma única vez em `:root[data-tema="escuro"]`. O gráfico lê as cores dos mesmos tokens e é redesenhado quando o tema muda.

### Named Rules
**The Caneta-por-Vetor Rule.** A cor de caneta significa "este vetor" e nada mais. Cada vetor de entrada recebe a caneta do seu índice (`--vetor-0` a `--vetor-3`) e o resultado recebe a vermelha; a cor nunca é usada para decorar, agrupar ou indicar estado de interface. A única exceção é o foco, que empresta a caneta azul.

**The Erro-não-é-Resultado Rule.** O erro usa carmim-framboesa, nunca a vermelha do resultado. Uma resposta correta e uma falha não podem ter a mesma cor.

**The Seleção-é-Tinta Rule.** O estado selecionado (aba de operação, dimensão) é preenchido com a tinta e texto em superfície, nunca com uma caneta. Assim a cor continua livre para identificar vetores.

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
- **Body-sm** (400 ou 500, 0.9375rem): botões e abas (500; aba ativa 700), descrições, caixa da fórmula geral, legenda do gráfico, expressões do histórico.
- **Label** (700, 0.9375rem, sem caixa alta): rótulos de seção ("Dimensão", "Passo a passo", "Histórico", "Escalar k"), em tinta suave.
- **Caption** (400, 0.8125rem): subtítulo da barra, mensagens de erro de campo, selo de restrição (500), abas compactas. O que precisa ser lido do fundo da sala (índices a₁…aₙ, descrição de cada passo, dica do passo a passo, rodapé do gráfico, legenda da dimensão) usa Body-sm (0.9375rem).
- **Número** (mono 400, 1.25rem `texto-numero`, centralizado): valores digitados nos campos dos vetores e do escalar. A mono também numera os passos (0.8125rem) e as opções de dimensão (1.0625rem).
- **Fórmula** (KaTeX, 1.08em `escala-katex` do contexto): toda notação matemática, inclusive símbolos das abas, legenda, índices e histórico.

### Named Rules
**The Matemática-é-KaTeX Rule.** Toda notação matemática (vetores com seta, índices, ℝⁿ, símbolos de operação, tuplas) é composta em KaTeX, nunca imitada com a fonte de interface. Números que o usuário digita ficam na mono; números que a conta mostra ficam em KaTeX.

**The Sem-Caixa-Alta Rule.** Rótulos de seção ganham hierarquia pelo peso (700) e pela tinta suave, não por caixa alta ou espaçamento aberto.

## Layout

O modelo espacial é uma mesa de trabalho de altura fixa: barra superior de 3.75rem (60px) e, abaixo, uma grade de três colunas que ocupa exatamente o resto da janela (100dvh − barra). Entradas à esquerda (minmax(18rem, 21rem)), gráfico no centro com toda a sobra (minmax(0, 1fr)) e conta à direita (minmax(21rem, 26rem)). Cada coluna rola de forma independente; as colunas laterais ficam em superfície e são separadas do papel por fios de 1px. O gráfico é sempre a maior área da tela.

O ritmo segue uma escala de 4px: 4, 8, 12, 16, 24 e 32px (`esp-1` a `esp-6`). Os painéis têm recuo interno de 24px; grupos dentro de um painel (dimensão, vetores, ações; operação, resposta, passos) ficam a 32px; vetores entre si a 24px; campos de um mesmo vetor a 8px. Espaços de 2–3px aparecem só dentro de grupos compactos (trilho das abas, lista do histórico, rótulo sobre o campo). Os campos de componente formam uma grade auto-fit de no mínimo 4.25rem (5.75rem em telas de toque, por causa do botão ±), de modo que dimensões altas quebram em linhas sem rolagem lateral.

As alturas de controle formam uma escala própria: 36px (`altura-xs`, ações miúdas como "Limpar"), 40px (`altura-sm`, abas e opções de dimensão), 44px (`altura-md`, botões; mínimo para qualquer botão principal), 48px (`altura-lg`, campos de número) e 56px (`altura-xl`, abas empilhadas em tablet e celular). Com ponteiro grosso (`pointer: coarse`), nenhum alvo de toque fica abaixo de 44px: abas, opções de dimensão, "Limpar" e o botão ± sobem para `altura-md`.

Comportamento responsivo:
- **Acima de 82rem:** três colunas; todas as abas mostram símbolo e nome em uma linha.
- **Entre 75rem e 82rem:** três colunas; abas inativas mostram só o símbolo, a ativa mostra o nome.
- **Até 75rem:** duas colunas. Entradas à esquerda ocupando toda a altura; gráfico (mínimo 26rem) em cima e conta embaixo, à direita. A barra superior deixa de ser fixa e as abas descem para uma segunda linha, como grade auto-fit de colunas com no mínimo 8.5rem (seis numa linha no tablet), cada aba com o símbolo sobre o nome. Nada rola na horizontal.
- **Até 62rem:** a legenda do gráfico desce para uma linha própria abaixo do título.
- **Até 48rem:** uma coluna na ordem entradas → resposta e passo a passo → gráfico (mínimo 26rem) → histórico. As abas viram uma grade 3 × 2.
- **Projetor (60–75rem de largura e até 50rem de altura, como 1024×768):** volta às três colunas (entradas 15–17rem, gráfico, conta 17–20rem), para a resposta ficar acima da dobra em vez de descer para baixo do gráfico. A tela inteira cabe na altura (cada coluna rola sozinha) e a barra superior vira uma linha só: marca sem subtítulo, as seis operações lado a lado (símbolo sobre o nome) e as ações. O gráfico fica com toda a altura que sobra.
- **Até 30rem:** o gráfico usa cerca de 5 divisões de grade em vez de 10, para que os números dos eixos não se amontoem.
- **Toque, entre 48rem e 75rem:** a coluna de entradas alarga até 22rem, para caber três campos com o botão ± por linha.
- **Toque com a página rolando (até 75rem):** o gráfico não captura o dedo até a pessoa pedir (ver Gráfico).

Dentro do gráfico, a escala é sempre 1:1 (os eixos x e y compartilham a unidade; a caixa 3D tem lados proporcionais às extensões). A faixa de cada eixo inclui a origem e os vetores com 1 unidade de folga, e o passo da grade é o menor valor "redondo" (1, 2 ou 5 × 10ⁿ) que dá cerca de 10 divisões. No 2D há linhas secundárias na metade do passo.

## Elevation & Depth

O sistema é plano. Não há sombras: a profundidade vem de camadas tonais e de fios de 1px. O papel fica atrás; as colunas de entradas e de resultado sobem um tom para a superfície; o que deve parecer rebaixado (trilho das abas, caixa da fórmula, botão desabilitado) desce para a superfície afundada; o que sobe da folha (hover, discos de número, esqueletos, selos) usa a superfície elevada. No claro, elevada e afundada são ambas um pouco mais escuras que a superfície; no escuro, a afundada escurece e a elevada clareia, como giz sobre a lousa. A tela do gráfico é um retângulo em papel de gráfico com contorno de fio e cantos de 10px, recuado 24px das bordas da coluna. A barra superior se separa do conteúdo apenas pelo fio inferior, mesmo quando fixa. A barra de ferramentas do Plotly fica transparente, com ícones em tinta fraca que escurecem para tinta no hover.

### Named Rules
**The Fio-não-Sombra Rule.** Separação é feita com fio de 1px ou mudança de tom de superfície. Uma superfície nova escolhe entre papel, superfície, superfície afundada e superfície elevada; não ganha sombra para se destacar.

**The Quadriculado-só-no-Gráfico Rule.** A grade quadriculada é instrumento de medida e existe somente dentro da tela do gráfico. Fundos de página, painéis e cartões são lisos.

## Shapes

Cantos suaves e consistentes: 6px (`sm`) para tudo que se aperta ou digita (botões, abas, campos, itens do histórico, caixa da fórmula, esqueleto de carregamento) e 10px (`md`) para recipientes (trilho das abas, tela do gráfico, avisos). Pílula (999px) só nos selos: o de restrição das abas e o "Explorar o gráfico". O seletor de dimensão é um bloco único de 6px com divisórias internas de 1px, não botões soltos.

O campo de componente tem a forma de uma linha de caderno: contorno de fio forte com cantos arredondados só no topo (6px 6px 0 0) e uma base reta de 3px na cor da caneta do vetor. As amostras de caneta (ao lado do nome do vetor e na legenda) são traços de 4px de altura com 2px de raio, 1.375rem e 1.125rem de largura. Os números dos passos são círculos de 1.5rem. Uma aba indisponível ganha um contorno tracejado de 1px recuado 4px para dentro, como uma lacuna a preencher.

O grifo é a única forma desenhada "à mão": uma faixa com raios irregulares (`rounded.grifo`: 0.2em 0.35em 0.25em 0.3em, fora da escala de propósito), girada −0.6°, que cobre a metade inferior do texto (do 48% da altura até a base) no tema claro e vira um traço de 20% da altura sob a linha no tema escuro.

Os ícones são traços de linha num quadro de 24px, espessura 1.75, pontas e junções arredondadas, sem preenchimento, exibidos a 18px dentro dos botões e a 20px nos avisos. O ícone do produto é um quadrado de tinta (raio 7 num quadro de 32) com uma seta na caneta azul da lousa sobre um traço na caneta verde da lousa, os mesmos tokens do tema escuro.

## Components

### Buttons
Ferramentas discretas de mesa: contorno fino, sem cor, o texto diz a ação.
- **Shape:** cantos suaves (6px), altura mínima de 44px (`altura-md`), padding horizontal de 16px, ícone de 18px a 8px do rótulo.
- **Primary:** não existe botão preenchido. O botão padrão é superfície com contorno de fio forte, texto 0.9375rem peso 500 em tinta. Nas ações das entradas (Trocar, Zerar, Exemplo) os botões crescem para dividir a linha.
- **Hover / Focus:** hover troca o fundo para superfície elevada (clareia no escuro) e o contorno para tinta fraca, em 140ms. Foco por teclado é o anel global de 2px na cor de foco, afastado 2px.
- **Disabled:** contorno em fio, fundo em superfície afundada e texto em tinta fraca; nunca só opacidade.
- **Discreto:** sem contorno e sem fundo, texto em tinta suave que escurece para tinta no hover. Usado para ações secundárias de ícone (tema, centralizar a vista) e para "Limpar" no histórico (36px, 44px no toque, 0.8125rem).
- **Ícone:** quadrado de 44px com o ícone centralizado; sempre com `aria-label` e `title`.
- **Tema:** botão discreto de ícone que percorre sistema → claro → escuro. O ícone mostra a escolha atual (monitor, sol, lua) e o rótulo diz a atual e a próxima ("Tema: segue o sistema. Mudar para claro").

### Chips
- **Seletor de dimensão:** bloco segmentado (2…N) em mono, 40px de altura (44px no toque), contorno de fio forte e divisórias de fio. Opção inativa em tinta suave sobre superfície; hover em superfície elevada; a selecionada é preenchida de tinta com texto em superfície e peso 500. Foco desenha o anel de 2px por dentro da borda, para não vazar do bloco, com uma faixa de 4px na cor da superfície entre o anel e o preenchimento: assim ele continua visível sobre a opção marcada, que é onde o foco do teclado sempre cai. Setas do teclado percorrem as opções (radiogroup). Um fio de 2px em fio forte separa as dimensões que viram desenho das que viram barras, e uma legenda em Body-sm abaixo do bloco diz isso por extenso ("2 e 3 viram desenho; de 4 a 8, barras por componente").
- **Selo de restrição:** pílula pequena dentro da aba indisponível, "só em ℝⁿ" com ℝⁿ em KaTeX, em superfície elevada e tinta suave, 0.8125rem peso 500, padding 1px × 6px. Na aba selecionada, o selo passa a superfície a 18% com texto em superfície. Leva também o texto equivalente para leitores de tela.

### Cards / Containers
- **Corner Style:** 10px para a tela do gráfico e os avisos; 6px para a caixa da fórmula geral.
- **Background:** colunas em superfície sobre papel; tela do gráfico em papel de gráfico; caixa da fórmula em superfície afundada com texto em tinta suave.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** fio de 1px na tela do gráfico; avisos têm contorno na própria cor do texto a 30% de opacidade.
- **Internal Padding:** colunas 24px; caixa da fórmula 12px × 16px; avisos 16px com ícone de alerta de 20px à esquerda, título em 700, texto explicativo em tinta e, quando houver, um botão padrão que resolve o problema.

### Inputs / Fields
Campos de componente que parecem linhas de caderno preenchidas com a caneta do vetor.
- **Style:** 48px de altura (`altura-lg`), superfície, contorno de fio forte com base reta de 3px na cor da caneta, valor centralizado em mono 1.25rem. Acima de cada campo, o índice (a₁, a₂…) em KaTeX 0.8125rem e tinta fraca. O escalar k usa o mesmo campo com base em tinta suave e largura máxima de 10rem. Ao receber foco o conteúdo é selecionado inteiro.
- **Focus:** anel de 2px na cor da caneta do vetor, afastado 1px. Hover escurece o contorno para tinta fraca, mantendo a base colorida.
- **Error / Disabled:** campo inválido ganha contorno de erro e fundo de erro; uma única mensagem em 0.8125rem e cor de erro aparece abaixo do grupo ("Digite um número em cada componente."). Vírgula e ponto são aceitos como separador decimal, e o menos tipográfico (−), comum ao colar de uma fórmula, vale como sinal.
- **Botão ± (toque):** o teclado decimal do iPhone não tem a tecla de menos, então em `pointer: coarse` cada campo ganha à direita um botão ± de 44 × 48px em superfície afundada, com a mesma base de 3px na caneta e o símbolo em KaTeX. Ele troca o sinal sem tirar o foco do campo (o teclado continua aberto) e fica fora da ordem de tabulação. Com mouse ele não aparece.
- **Prevenção e atalhos:** letras e símbolos que nunca formam número não entram no campo. Colar "(2; 3; 1)", "2, 3, 1" ou colunas de planilha distribui os valores pelos componentes seguintes (";" ou vírgula seguida de espaço separam; a vírgula colada ao número continua decimal). Enter avança para o próximo campo. Ao sair do campo, o hífen inicial vira o menos tipográfico (−), que não fica solto na fonte mono.
- **Diagnóstico:** a mensagem nomeia o componente em KaTeX e diz o que fazer: "a₂ não é um número: use dígitos e vírgula ou ponto, como −1,5" ou "Preencha a₂". Enquanto falta algo, o painel da conta lista exatamente o que completar ("Para ver a resposta, complete a₂, b₁").
- **Números enormes:** a partir de 10¹⁵ em valor absoluto, a conta e a legenda escrevem o número em notação científica com 4 casas (1,35 × 10²⁰), entre parênteses quando é operando. Se a conta passa do maior número representável, o aviso de erro explica e pede componentes menores.

### Navigation
- **Barra superior:** 60px, superfície com fio inferior, fixa no topo no desktop. Ícone do produto (28px) e nome em Title, com subtítulo "Álgebra Linear" em Caption e tinta fraca; abas centralizadas; botão de tema à direita.
- **Escolha da operação:** semanticamente um grupo de opções (`radiogroup`), porque trocar de operação muda a tela inteira; Alt+1…6 escolhe pela posição (`aria-keyshortcuts`). Visualmente, um trilho em superfície afundada (raio 10px, recuo 3px, 2px entre abas). Cada aba tem 40px de altura (44px no toque), símbolo da operação em KaTeX (tinta fraca) seguido do nome em 0.9375rem peso 500 e tinta suave; hover escurece o texto para tinta. A aba ativa é preenchida de tinta, texto em superfície e peso 700. Foco: anel de 2px na cor de foco, afastado 2px. Setas percorrem as opções.
- **Aba indisponível:** operação que não vale na dimensão atual continua visível, clicável e com opacidade plena: texto em tinta fraca, contorno tracejado de 1px em fio forte recuado 4px e o selo "só em ℝⁿ". Se for a aba selecionada, o tracejado passa a superfície a 45%.
- **Entre 75 e 82rem:** o nome continua visível, em Caption, abaixo do símbolo (reconhecer em vez de lembrar).
- **Abas compactas:** até 75rem, cada aba tem 56px de altura, símbolo sobre o nome, 0.8125rem, numa grade sem rolagem (uma linha no tablet, 3 × 2 no celular).

### Resposta Grifada
A assinatura do sistema. A resposta da operação é composta em KaTeX no tamanho Display e grifada com marca-texto. O grifo é desenhado da esquerda para a direita (clip-path, 520ms, curva de saída cubic-bezier(0.16, 1, 0.3, 1)) toda vez que a resposta muda; enquanto um novo cálculo está em andamento, a resposta anterior fica a 60% de opacidade em vez de sumir. A resposta fica numa linha só: quando não cabe na coluna (produto vetorial com decimais, dimensão 8), a fonte diminui até 60% do Display, e só abaixo disso sobra rolagem horizontal. Nenhuma fórmula mostra rolagem vertical. A resposta em si não é região viva: o painel tem uma região oculta (`aria-live="polite"`) que anuncia "Operação: valor" uma única vez, 900ms depois que a digitação para, em vez de repetir cada recálculo.

### Copiar LaTeX
Abaixo da resposta, um botão discreto "Copiar LaTeX" (ícone de cópia, 44px como todo alvo) leva a expressão para um relatório; vira "Copiado" com o ícone de confirmação por 2s.

### Passo a Passo
Lista numerada com fio entre os itens: número em disco mono (superfície elevada, tinta fraca), descrição do passo em Caption e a conta em KaTeX abaixo. Passos que se referem a um componente aceitam hover e foco por teclado; ao ativar, o fundo do item vai para superfície elevada, o disco vira marca-texto forte e a conta recebe o mesmo grifo da resposta. Ao mesmo tempo, o gráfico grifa aquele componente (ver abaixo). Cada passo focável é nomeado pela própria descrição e conta (`aria-labelledby`). Uma dica abaixo da lista explica o gesto ("Passe o mouse" com ponteiro, "Toque" em telas de toque). No celular, onde o gráfico fica abaixo da conta, tocar num passo rola a página até o gráfico. O produto escalar termina com o ângulo (cos θ e θ), o mesmo θ desenhado no gráfico.

### Gráfico
Coluna central em papel, com cabeçalho (título Headline + ℝⁿ em KaTeX, legenda com amostras de caneta e a tupla de cada vetor em KaTeX, botão discreto de centralizar), a tela do gráfico e um rodapé de dica em Caption. A legenda só lista vetores já calculados.
- **Vetores no plano (2D):** cada vetor é um único traço: linha de 5px na cor da caneta, ponta de seta orientada pelo próprio segmento (22px) e rótulo em negrito de 17px na mesma cor, logo além da ponta.
- **Vetores no espaço (3D):** linha de 7px, cone na ponta (7% do maior vetor) e rótulo em negrito de 17px um pouco além dela.
- **O resultado se desenha:** no 2D, quando a resposta chega, a seta vermelha cresce da origem até a ponta em 520ms com saída cúbica, o mesmo tempo do grifo da resposta. Mudanças posteriores nos valores também transitam. Com `prefers-reduced-motion`, a transição é desligada.
- **Eixos e grade:** grade principal em grade forte, secundária em grade (2D, metade do passo), eixo zero em tinta suave com 1.5px, títulos de eixo de 14px e números em tinta suave; fonte da interface a 13px; dicas de hover a 14px com a tupla do vetor.
- **Grifo no gráfico:** ao ativar um passo, a projeção do vetor sobre o eixo daquele componente é traçada em marca-texto forte (12px de espessura a 75% no 2D; 16px a 80% no 3D) e uma linha tracejada de 2.5px na cor da caneta liga a ponta do vetor à projeção, igual no 2D e no 3D.
- **Dimensão maior que 3:** barras agrupadas por componente, uma cor de caneta por vetor, e o componente ativo marcado por uma faixa vertical de marca-texto forte a 45%.
- **Vista:** a câmera e o zoom do usuário são preservados entre recálculos; o botão de centralizar restaura a vista inicial (câmera 3D em x 1.3, y 1.15, z 0.75). Arrastar move (2D) ou gira (3D). A roda só aproxima no layout de três colunas fixas; quando a página rola, a roda rola a página e o zoom fica na barra de ferramentas do gráfico.
- **Construção geométrica:** além dos vetores na origem, o gráfico desenha a construção que explica a operação, escolhida pelo catálogo (`construcao`) e explicada em uma frase (`explicacao`) abaixo da legenda, ao lado de um traço tracejado em tinta suave. Traços finos (2px), tracejados na cor da caneta envolvida: soma, b na ponta de a e a na ponta de b (paralelogramo); subtração, −b pontilhado a partir da origem, −b na ponta de a e c ligando a ponta de b à de a; escalar, a reta de a pontilhada; produto escalar, a sombra de b sobre a como faixa translúcida por baixo dos vetores, a queda perpendicular tracejada ("proj") e o arco do ângulo com "θ ≈ 42°"; módulo, os catetos dos componentes; produto vetorial, o plano de a e b sombreado (14%) com contorno tracejado e o esquadro do ângulo reto entre c e a. Cada construção emite sempre o mesmo número de traços, para não interromper a animação do resultado.
- **Legenda:** o resultado diz de onde veio (c⃗ = a⃗ + b⃗ = (6; 4)). Um vetor incompleto não some: fica na legenda a 75%, com amostra tracejada e o que falta ("b⃗: falta b₂"). Um resultado impossível na dimensão atual também fica, do mesmo jeito ("c⃗: só em ℝ³"), e a explicação da construção some: ela só aparece quando a construção está de fato desenhada.
- **Notação no texto:** descrições e explicações do catálogo marcam a notação entre cifrões ("Coloque $\vec{b}$ na ponta de $\vec{a}$"); o frontend compõe esses trechos em KaTeX, para a frase usar a mesma notação dos campos e da conta.
- **Rótulos da construção:** o θ fica no meio do arco e o "proj" no meio da queda, ambos empurrados para longe da origem; nas pontas eles cairiam sobre as setas.
- **Teclado:** o gráfico entra na ordem de tabulação (grupo com a descrição dos vetores). Com foco, as setas movem a vista no 2D ou giram a câmera no 3D, + e − aproximam e afastam e 0 centraliza; uma etiqueta em superfície, no canto inferior esquerdo, mostra essas teclas só enquanto o foco veio do teclado; o rodapé repete o resumo ("pelo teclado: setas, + e − e 0"). A barra do Plotly vira botões nomeados em português, alcançáveis por Tab.
- **Toque:** com ponteiro grosso e a página rolando, um botão transparente cobre a figura e deixa o dedo rolar a página; nele fica o selo "Explorar o gráfico" (pílula de 44px em superfície, ícone de mover). Tocar libera girar e mover, mostra a barra do Plotly, acende a moldura com um anel de 2px na cor de foco e troca o selo por um botão "Concluir", que devolve a rolagem.
- **Carregamento:** o Plotly (4,5 MB) baixa em paralelo e não segura a montagem; até ele chegar, a tela mostra "Preparando o gráfico…". Se a rede falhar, aparece "Não foi possível carregar o gráfico. A conta e o passo a passo continuam funcionando." com "Tentar de novo".

### Histórico
Lista de até 8 cálculos logo abaixo do passo a passo, separada por um fio. Cada item é um botão de texto: nome da operação e dimensão em Body-sm e tinta fraca (legível do fundo da sala), a expressão em KaTeX numa linha com reticências; hover em superfície elevada. Estado vazio em texto corrido explica para que serve a lista.

### Desfazer
Ações que apagam dados (Zerar, Exemplo, Trocar, reabrir um cálculo do histórico, Limpar o histórico, e diminuir a dimensão quando os componentes que saem estavam preenchidos) não pedem confirmação: mostram por 8s um aviso no pé da tela, em tinta com texto em superfície (raio 10px), com o que aconteceu ("Campos zerados.", "Dimensão 2: a₃ e b₃ saíram da conta."; acima de 4 componentes, só quantos), o botão "Desfazer" sublinhado e um botão de fechar. Ctrl+Z faz o mesmo quando o foco não está num campo de texto.

### Ajuda
Um botão de ícone "?" na barra (também a tecla ?) abre um `<dialog>` modal de até 44rem: como usar em três passos, notação, o que cada operação mostra (vindo do catálogo) e os atalhos em `kbd` (mono, superfície afundada, base de 2px; o intervalo de Alt+1…n acompanha o catálogo). Na lista de operações, o símbolo fica sobre o nome, como nas abas compactas. Termina com a orientação de preferir o tema claro no projetor. Esc ou o botão de fechar devolvem o foco (ao botão "?" quando a ajuda foi aberta pela tecla).

### Carregamento
Sem spinners. Antes do primeiro resultado aparecem barras de esqueleto em superfície elevada (a primeira com 44px de altura e 75% da largura, no lugar da resposta), pulsando entre 100% e 45% de opacidade em 1.2s. Com `prefers-reduced-motion`, todas as animações e transições caem para 1ms.

## Do's and Don'ts

### Do:
- **Do** dar a cada vetor a sua caneta (`--vetor-N`) e aplicá-la em todos os lugares onde ele aparece: traço do nome, base de 3px dos campos, anel de foco dos campos, legenda, seta e rótulo no gráfico.
- **Do** reservar a caneta vermelha (`--resultado`) para o vetor resultado e o carmim-framboesa (`--erro`) para erros.
- **Do** marcar seleção com preenchimento de tinta e texto em superfície, como nas abas e no seletor de dimensão.
- **Do** compor toda notação matemática em KaTeX (`--escala-katex`) e os valores digitados em Atkinson Hyperlegible Mono (`--texto-numero`).
- **Do** separar áreas com fio de 1px (`--fio`) ou com os tons de superfície (papel, superfície, afundada, elevada).
- **Do** tirar alturas de controle da escala `--altura-xs` a `--altura-xl`, com 44px (`--altura-md`) como mínimo para botões, e os cantos em 6px (controles) ou 10px (recipientes).
- **Do** limitar transições de estado a cor e fundo em 140ms (`--duracao-rapida`); os únicos movimentos de entrada são o grifo e o desenho do vetor resultado, ambos em 520ms (`--duracao-grifo`).
- **Do** oferecer "Desfazer" (aviso de 8s e Ctrl+Z) em toda ação que apaga dados, em vez de confirmação modal.
- **Do** dar a cada operação nova uma construção do catálogo e uma explicação de uma frase; o gráfico explica, não só mostra.
- **Do** garantir 44px para todo alvo em `pointer: coarse` e oferecer o botão ± onde se digitam números.
- **Do** definir cada novo token de cor duas vezes: o valor claro em `:root` e o escuro em `:root[data-tema="escuro"]`.

### Don't:
- **Don't** usar uma cor de caneta para decorar, agrupar ou sinalizar estado de interface; o foco é a única exceção e usa a caneta azul.
- **Don't** usar o vermelho da caneta de resultado para erro, nem o carmim do erro em um vetor.
- **Don't** usar o amarelo do marca-texto como cor de destaque genérica, botão ou alerta; ele grifa apenas a resposta, o passo ativo e a projeção desse passo.
- **Don't** levar o quadriculado para fora do gráfico (fundos de página, painéis, cartões).
- **Don't** adicionar sombras para destacar superfícies; profundidade é tonal, e no escuro elevar é clarear.
- **Don't** escrever rótulos em caixa alta com espaçamento aberto; a hierarquia vem do peso.
- **Don't** imitar fórmulas com a fonte de interface ou com caracteres Unicode soltos quando o KaTeX está disponível.
- **Don't** deixar uma superfície de arrastar (o gráfico) capturar o dedo numa página que rola; ela espera um toque explícito em "Explorar o gráfico".
- **Don't** esconder operações indisponíveis nem apagá-las com opacidade; elas ficam legíveis em tinta fraca, com contorno tracejado e o selo que diz onde valem.
