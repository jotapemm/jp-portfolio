# jp-portfolio

Portfólio de projetos feitos e lançados por mim. Next.js 15, TypeScript,
sem framework de CSS.

```bash
npm install && npm run dev
```

## A ideia do design: papel contínuo

O site é um relatório impresso. Faixas alternadas de papel e verde-pálido,
trilho de furos de arraste na margem esquerda, serrilha na dobra, e o
arquivo fecha no registro `|9999|` — que é o que encerra um arquivo SPED
de verdade.

A assinatura é o **marca-texto**: um traço de caneta risca a frase-chave
de cada projeto quando ela entra na tela. É o gesto de quem acha o crédito
na linha certa de um relatório, que é o trabalho que o código aqui descreve.

Regra: **uma marca por seção, nunca duas.** Se tudo é importante, nada é.

## Onde mexer

| Quero mudar | Arquivo |
| --- | --- |
| Textos, projetos, contato | `content/projetos.ts` |
| Cor, tipo, medidas | `app/globals.css` (tudo no `:root`) |
| A home | `app/page.tsx` |
| O estudo de caso do I.V.E. | `app/trabalho/ive/page.tsx` |
| O marca-texto | `components/Marca.tsx` |
| A faixa e o trilho de furos | `components/Secao.tsx` |

### O que falta preencher

Tudo entre `[colchetes]` em `content/projetos.ts` está esperando texto real:

- a cidade e o e-mail de contato;
- os números do caso de EFD (`de [X] horas para [Y] minutos`);
- o problema, a decisão e o resultado desse caso;
- a linha do hardware;
- a história de concorrência da lista de presentes.

### O que não entra aqui

Do caso fiscal não sai código nem dado de cliente — só arquitetura,
decisão e resultado. Os números da faixa escura (`|M200|...`) são
ilustrativos e estão marcados como tal na própria página.

## Tipografia

| Papel | Fonte | Onde |
| --- | --- | --- |
| Display | Familjen Grotesk | nome, títulos |
| Texto | Newsreader | prosa dos casos |
| Dados | Azeret Mono | rótulos, números, registros |

Carregadas por `next/font/google`, sem requisição externa em runtime.

## Acessibilidade

Foco visível em tudo que é focável, alvo de toque de 44 px nos links de
ação, contraste de 4.5:1 nos rótulos cinzas sobre os dois fundos, e
`prefers-reduced-motion` desliga a animação do marca-texto (ele aparece
pronto). Sem JavaScript o traço também aparece pronto, via `<noscript>`.

## Deploy

Vercel, projeto novo apontando pra este repositório. Build padrão do
Next.js, sem variável de ambiente.
