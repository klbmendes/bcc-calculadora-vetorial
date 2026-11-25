# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vue 3 via CDN (sem etapa de build), servido pelo `com.sun.net.httpserver.HttpServer` do JDK, que também expõe a API JSON sobre as classes Java existentes. Plotly.js via CDN para visualização. Sem Maven nem Gradle: o projeto compila com `javac` e roda com `java`. O Node (22 ou mais novo) entra só no desenvolvimento, para `npm test` (testes de `web/js` com `node --test` e do backend com o próprio JDK); nada é instalado nem empacotado.

## Users

- Professor(a) de Álgebra Linear avaliando o trabalho, frequentemente com a tela projetada em sala.
- Alunos de Ciência da Computação estudando operações vetoriais, que querem entender como cada resultado é obtido.

## Product Purpose

Calculadora de álgebra vetorial cuja lógica de cálculo é a implementação Java do aluno (`model.Vetor`, `service.CalculadoraVetorial`). O frontend existe para tornar essa lógica utilizável e demonstrável: entrar vetores, escolher a operação, ver o resultado, a conta montada passo a passo e a representação geométrica.

Sucesso: na demonstração, quem assiste entende o que foi calculado e por quê; no estudo, o aluno consegue reproduzir a conta à mão a partir do passo a passo.

## Positioning

O cálculo é feito pelo código Java do próprio trabalho, não por uma biblioteca: a interface mostra a conta montada a partir dos componentes digitados, ligando a fórmula, o número e a geometria na mesma tela.

## Capabilities and Constraints

- Operações atuais: soma, subtração, multiplicação por escalar, produto escalar, módulo, produto vetorial e produto misto.
- Dimensão dos vetores dinâmica (2 a N). Produto vetorial e produto misto exigem dimensão 3; soma, subtração e produto escalar exigem mesma dimensão. Essas regras já vivem no Java e suas mensagens de erro devem chegar ao usuário.
- Visualização geométrica apenas quando a dimensão é 2 ou 3.
- Nada hardcoded no frontend: o catálogo de operações (nome, símbolo, aridade, tipo de resultado) vem da API.
- Idioma da interface: português do Brasil.

## Evidence on Hand

- Código-fonte em `src/` (Java 23). Não há logo, marca, imagens ou textos institucionais; não inventar.

## Product Principles

1. A lógica pertence ao Java; o frontend apresenta, não recalcula.
2. Todo resultado vem acompanhado da conta que o produziu.
3. Legível a distância (projetor) sem perder densidade para estudo.
4. Erros de domínio (dimensão incompatível) são explicados, não escondidos.
5. Adicionar uma operação no Java deve exigir pouca ou nenhuma mudança no frontend.

## Accessibility & Inclusion

Contraste alto e tipografia grande o bastante para projeção; navegação completa por teclado nos campos de vetor.
