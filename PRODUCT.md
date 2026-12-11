# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Duas pessoas chegam até o fim da página, e as duas são público principal (confirmado pelo João em 11/12/2026: "os dois"):

- **Quem contrata gente**: recrutador, tech lead ou cliente de freela avaliando o João para uma vaga ou um projeto. Chega por link do LinkedIn ou do GitHub, quer entender em poucos minutos o que ele constrói, com que cuidado, e como chamar.
- **Quem contrata a iPEX**: dono ou gestor de pequena e média empresa, com rotina administrativa pesada (planilha, portal, PDF, WhatsApp). Chega por indicação ou link direto, quer saber se a iPEX resolve o problema dele e como falar com ela.

## Product Purpose

Portfólio pessoal de João Pedro M. Medeiros (GitHub `jotapemm`), desenvolvedor em Foz do Iguaçu/PR: Python no backend, TypeScript/Next.js no frontend e engenharia de IA. Hoje ele automatiza dados fiscais (SPED, EFD-Contribuições, crédito de PIS/COFINS) num escritório de recuperação tributária e está abrindo a própria empresa, a iPEX, que produz a I.V.E como produto 01.

Sucesso: o visitante chega ao fim e escolhe uma das duas portas, falar com o João (e-mail, LinkedIn, GitHub) ou falar com a iPEX (site da empresa).

## Positioning

A mistura que outro portfólio não copia: automação Python sobre dado fiscal real, onde errar custa dinheiro; agentes de IA cujo limite é escrito em código, não em prompt; e produto Next.js de ponta a ponta. Ele diz o que não funciona antes de elogiar o próprio projeto, e agora é fundador de uma empresa em abertura.

## Operating Context

- O link circula em LinkedIn, GitHub e WhatsApp, e abre tanto no computador quanto no celular.
- O conteúdo mora em `content/projetos.ts`; o que está entre [colchetes] espera o texto real do João.
- O caso completo do I.V.E. tem página própria em `/trabalho/ive`.
- O site da iPEX está em https://idea-dft.pages.dev (Cloudflare Pages). Um domínio próprio ainda está em aberto.

## Capabilities and Constraints

- Next.js 15 (App Router), React 19, TypeScript, páginas estáticas. Publicação planejada na Vercel.
- Nunca entra código nem dado de cliente. No caso fiscal, só o problema, a decisão e o resultado.
- Valores de exemplo aparecem marcados como ilustrativos.
- Em aberto: os blocos PROBLEMA, DECISÃO e RESULTADO da Conferência de EFD, o segundo parágrafo do Chá de casa nova e a linha de Hardware.

## Brand Commitments

- Estética fixada pelo João para o portfólio: tema escuro que simula a Expansão de Domínio do Satoru Gojo (Vazio Ilimitado), com a estética do vídeo de referência em `../art refs/WhatsApp Video 2026-12-11 at 09.14.08.mp4`. O detalhe da direção mora no surface brief da home.
- As imagens do anime em `../art refs/` são só referência. Nenhum quadro do anime entra no site publicado.
- Voz: português do Brasil, "tu", frases curtas, sem número inventado.
- iPEX, conforme o `MARCA.md` do repositório `jotapemm/iPEX`: o nome é **iPEX.** (i minúsculo desenhado com pingo quadrado, PEX em maiúsculas, ponto final quadrado). No meio da frase é "a iPEX", sem ponto. O roxo `#8257f5` é a única cor da marca, e só no pingo e no ponto. A frase da casa é "Ideias com ponto final." A fonte é Archivo, com JetBrains Mono na voz técnica. A I.V.E é o produto 01 do laboratório, em desenvolvimento.

## Evidence on Hand

- `content/projetos.ts`:
  - I.V.E.: 34 testes, 0 chamadas de API nos testes, 2 motores (nuvem e local).
  - Conferência de EFD: "De 1 dia para 5 minutos."
  - Chá de casa nova.
  - Também: API UP HUB, Landing do I.V.E. e Hardware (este com texto ainda pendente).
  - O método, em três princípios.
  - O contato.
- O caso do I.V.E. em `app/trabalho/ive/page.tsx`: as quatro garantias, a tabela das duas rotas e "o que ainda não está bom".
- Repositórios públicos:
  - `project-ive`
  - `landing-page-ive`
  - `iPEX`, a página principal da empresa
  - `API-UP-HUB`
  - `isis-assist`, gestão de aluguéis residenciais
  - `Calc-CBS-IBS-IS`, publicado em calcrt.vercel.app
  - `lpcasanova`
- O README do perfil descreve o UP API Hub, o Isis-Assist e o I.V.E. com as próprias palavras do João.
- Ausências que nenhum trabalho futuro deve preencher inventando:
  - depoimentos
  - logos de clientes
  - métricas além das listadas
  - capturas de tela dos projetos
  - foto do João

## Product Principles

1. Provar com o artefato real. Repositório, número medido, decisão escrita. Nunca alegar.
2. O sigilo do cliente é inegociável, e mostrar só arquitetura e resultado é parte do valor.
3. Dizer o que não funciona, na mesma voz do resto.
4. Duas portas no fim, as duas sempre à mão: o João e a iPEX.
5. O espetáculo serve o conteúdo. Todo texto e todo link continuam alcançáveis e legíveis, com ou sem animação.

## Accessibility & Inclusion

- Quem pede menos movimento recebe a página inteira sem a animação.
- Tudo funciona pelo teclado.
- O conteúdo continua legível sem WebGL e sem JavaScript.
- `lang="pt-BR"` em todas as páginas.
