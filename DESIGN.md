---
name: Vazio ilimitado
description: O portfólio do João como uma expansão de domínio, em vazio, tinta branca e uma abertura pintada como anime.
colors:
  vazio: "#05050a"
  tinta: "#eef0f5"
  texto: "#c9ccd6"
  apagado: "#9097a8"
  fio: "rgb(238 240 245 / 0.2)"
  seis-olhos: "#4fc3ff"
  ipex-roxo: "#8257f5"
  ipex-fundo: "#050509"
  ipex-papel: "#f2f2f7"
  brasa: "#ff8a4a"
  pele-mao: "#ead9d0"
  sombra-mao: "#6f5b6d"
  pele-rosto: "#514a5b"
  iris-ciano: "#3cc9d4"
typography:
  display:
    fontFamily: "Noto Serif Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.75rem, min(14.5vw, 17svh), 10.5rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62.5"
  headline:
    fontFamily: "Noto Serif Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 6vw, 5.25rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62.5"
  title:
    fontFamily: "Noto Serif Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.375rem, 2.6vw, 2.125rem)"
    fontWeight: 700
    lineHeight: 1.1
    fontVariation: "'wdth' 62.5"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0.05em"
spacing:
  margem: "clamp(20px, 5.5vw, 88px)"
  largura: "1240px"
  borda: "1.5px"
components:
  acao:
    textColor: "{colors.tinta}"
    typography: "{typography.body}"
    padding: "0 0 5px"
  chip:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.vazio}"
    typography: "{typography.label}"
    padding: "9px 12px 10px"
  caixa:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.vazio}"
    padding: "0.04em 0.2em 0.08em"
  painel:
    backgroundColor: "{colors.vazio}"
    textColor: "{colors.texto}"
    width: "min(100%, 54rem)"
    padding: "clamp(64px, 6.5vw, 84px) clamp(22px, 4vw, 52px) clamp(64px, 7vw, 92px)"
  pular:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.vazio}"
    padding: "10px 14px"
---

# Design System: Vazio ilimitado

## Overview

**Creative North Star: "A expansão de domínio"**

O site abre como o Vazio Ilimitado do Gojo: o selo da mão, os olhos, e um X rasgado para o espaço. Depois o visitante cai em direção a um buraco negro e encontra cada projeto no caminho. O fundo é vazio absoluto. O segundo material é tinta branca, numa linguagem de mangá: réguas de 1.5px, painéis abertos, caixas de legenda que quebram a borda, respingo. Nada brilha como enfeite. Quando a página precisa de profundidade, ela usa o próprio espaço (WebGL, lente gravitacional), não sombra de interface.

A abertura é a única parte pintada, e segue a célula de anime que o João fixou com a referência do estúdio MAPPA. É desenho original em SVG, sem frame do anime. A mão direita vem pela esquerda com o indicador e o médio cruzados, pintada em pele chapada, sombra dura e uma borda de luz quente das brasas. O close dos olhos tem pele malva, a esclera na sombra da pálpebra, uma meia-lua acesa embaixo da íris ciano e mechas brancas e azul-acinzentadas caindo na diagonal. Fora da abertura, a página volta a ser só vazio e tinta.

O movimento tem três verbos. Tinta: traço que se desenha, hachura que varre, respingo que cresce. Gravidade: tudo acelera para o centro, sem quique. Lente: o céu entorta enquanto a câmera cai.

**Key Characteristics:**
- Vazio #05050a em tela cheia, tinta branca como segundo material.
- Cor rara e com dono: azul só nos Seis Olhos, laranja só nas brasas do selo, roxo só na iPEX.
- Serifada condensada em peso pesado para nomes e títulos, Archivo para prosa, mono para rótulos.
- Cantos retos e réguas finas. Nenhum raio, nenhuma sombra de interface.
- Abertura pintada como célula de anime: cor chapada, sombra dura, traço escuro.

## Colors

Uma paleta de vazio e tinta, com três acentos que só existem nos lugares a que pertencem.

### Primary
- **Tinta Branca** (tinta): tudo que é desenho e texto forte. Réguas, painéis, o nome, o chip, a caixa de legenda e a tinta que inunda a tela na abertura.

### Secondary
- **Azul dos Seis Olhos** (seis-olhos): a íris, o anel do Infinito em volta do ponteiro, e o anel de foco do teclado. Em nenhum outro lugar.
- **Ciano da Íris** (iris-ciano): o meio-tom da íris pintada no close. Vem acompanhado de um halo ciano, que faz parte do desenho e não da interface.

### Tertiary
- **Roxo iPEX** (ipex-roxo): os dois quadrados da marca da iPEX. Só isso.
- **Brasa** (brasa): as brasas do selo e a luz quente que elas jogam na mão. Acende na entrada da mão e apaga quando ela desce.

### Neutral
- **Vazio** (vazio): o fundo de tudo, e o texto sobre tinta branca.
- **Texto** (texto): prosa sobre o vazio, com contraste acima de 4.5:1.
- **Apagado** (apagado): metadados e notas secundárias.
- **Fio** (fio): divisórias de 1px entre itens de lista.
- **Papel iPEX** (ipex-papel) e **Fundo iPEX** (ipex-fundo): a superfície da seção da iPEX, nas cores da marca dela.
- **Pele da Mão** (pele-mao), **Sombra da Mão** (sombra-mao) e **Pele do Rosto** (pele-rosto): os tons de célula da abertura, pintados chapados: a mão clara com sombra lilás de borda dura, o rosto malva.

### Named Rules
**The Owned Color Rule.** Cada acento tem um dono. Azul é dos Seis Olhos, laranja é das brasas, roxo é da iPEX. Um acento fora do seu dono é bug.

**The Cel Rule.** A abertura é pintada como célula: um tom base chapado, sombra dura e luz de borda. Degradê de aerógrafo só entra como camada de composição por cima (o calor das brasas, o halo da íris), nunca como volume.

## Typography

**Display Font:** Noto Serif Display, eixo de largura em 62.5 (fallback: Georgia)
**Body Font:** Archivo (fallback: system-ui)
**Label/Mono Font:** JetBrains Mono (fallback: ui-monospace, Consolas)

**Character:** uma serifada de título condensada e pesada, que parece entalhada, contra uma sem-serifa de grotesca limpa. O mono só aparece onde o dado é dado de verdade: pilha, repositório, registro.

### Hierarchy
- **Display** (800, clamp de 2.75rem a 10.5rem, 0.86): o nome na abertura da página, em duas linhas que se mantêm até 320px.
- **Headline** (700, clamp de 2.5rem a 5.25rem, 1.06): o título de cada painel de projeto, até 14ch.
- **Title** (700, clamp de 1.375rem a 2.125rem, 1.1): subtítulos e a lista "também".
- **Body** (400, 1.0625rem, 1.6): prosa, até perto de 65ch.
- **Label** (500, 0.75rem, 0.05em): chips, etiquetas, registros e a coluna de meta.

### Named Rules
**The Real Data Rule.** Mono só para dado real (stack, repositório, registro). Mono como fantasia é proibido.

## Layout

Coluna única centrada em até 1240px, com margem lateral fluida de 20px a 88px. A abertura é um trilho de 500svh com um palco grudado na tela: a rolagem, ou segurar o mouse ou o espaço, avança a cena. O painel dos olhos tem proporção 5:2 no desktop e 2:1 abaixo de 700px. Os olhos ficam cortados pelas bordas, e a mão fica um pouco à esquerda do centro, entre eles. Na queda, os painéis de projeto passam um por vez, com o vão aberto entre eles para a lente aparecer.

## Elevation & Depth

Não tem sombra de interface. A profundidade vem do espaço: a cena WebGL atrás de tudo (céu, X, tinta, buraco negro com lente) e a sobreposição de planos na abertura (a mão na frente do painel dos olhos, o painel na frente do X). Dentro dos desenhos, a sombra é pintada como célula (sombra dura, sombra projetada de um dedo no outro), nunca como `box-shadow`.

### Named Rules
**The Space-Is-Depth Rule.** Se precisa parecer mais perto ou mais longe, use o espaço ou a ordem dos planos, nunca uma sombra.

## Shapes

Cantos retos em tudo. As formas são réguas de tinta: a borda de 1.5px dos painéis, o fio de 1px nas listas, a caixa de legenda que quebra a régua de baixo do painel. Nos desenhos, a linguagem é de traço com peso variável: mechas de cabelo que afinam até a ponta seca, cílios em lasca, contorno mais grosso do lado da sombra.

## Components

### Ação (link de texto)
- **Character:** um link com sublinhado de tinta, sem botão.
- **Default:** tinta branca, Archivo 600 em 0.9375rem, sublinhado de 1px desenhado por fundo.
- **Hover / Focus:** o sublinhado engrossa para 2px em 180ms. O foco ganha o anel azul dos Seis Olhos (2px, afastado 3px).

### Chips
- **Style:** bloco de tinta branca com texto no vazio, mono 0.75rem, encostado no canto de cima à direita do painel.

### Cards / Containers
- **Painel:** vazio com borda de 1.5px em tinta branca, cantos retos, até 54rem. O título e a legenda ficam dentro. Entre um painel e outro, o vão fica aberto.
- **Caixa de legenda:** texto no vazio sobre tinta branca, quebrando a régua de baixo do painel.

### Navigation
- **Topo:** J.P.M. à esquerda, os links à direita em Archivo 500. No hover, o sublinhado aparece em tinta. "Pular a abertura" fica escondido até receber foco e então aparece como bloco de tinta.

### A abertura (assinatura)
O selo (`Selo.tsx`, `mao-forma.ts`) e o painel dos olhos (`Olhos.tsx`, `olho-forma.ts`), controlados pelo `Vazio.tsx`:
- a poeira vira brasa enquanto a mão sobe pela esquerda;
- o contorno da mão se desenha em luz quente e a pintura acende de baixo para cima;
- o painel abre com os olhos fechados, e as pálpebras sobem em dois tempos (entreaberto, pausa, arregalado);
- a íris acende, o X nasce atrás, a mão desce e o painel fecha;
- o X gira mostrando só céu, a tinta branca inunda a tela e recua, e o disco de acreção aparece.

Com movimento reduzido, sem JavaScript ou sem WebGL, tudo isso vira uma prancha parada com os olhos abertos e a mão pintada.

## Do's and Don'ts

### Do:
- **Do** manter o vazio (#05050a) em tela cheia e usar a tinta branca (#eef0f5) como o segundo material.
- **Do** dar a cada acento o seu dono: azul só nos Seis Olhos e no foco, laranja só nas brasas do selo, roxo só na iPEX.
- **Do** pintar a abertura como célula: base chapada, sombra dura, luz de borda e traço escuro com peso variável.
- **Do** desenhar a mão e os olhos do zero, seguindo a referência do anime sem copiar frame.
- **Do** manter a prancha parada completa para movimento reduzido, sem JS e sem WebGL.

### Don't:
- **Don't** colocar frame, captura ou traçado do anime no site.
- **Don't** usar degradê de aerógrafo como volume na pintura nem como enfeite de interface.
- **Don't** usar sombra, vidro ou brilho como enfeite de interface. O halo da íris é desenho.
- **Don't** arredondar cantos nem trocar as réguas de tinta por cartões.
- **Don't** mostrar o título do domínio na abertura. A referência é estética, não texto.
- **Don't** deixar o disco de acreção aparecer dentro do X. Ali dentro é só céu.
