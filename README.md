# jp-portfolio

Portfólio de projetos feitos e lançados por mim. Next.js 15, TypeScript,
sem framework de CSS.

```bash
npm install && npm run dev
```

Abre em http://localhost:3000.

## A ideia do design: Vazio ilimitado

O site é uma expansão de domínio. Abre com o nome sobre o vazio, e a poeira
desvia do ponteiro sem nunca encostar nele, que é o Infinito. Rolando, ou
segurando o mouse ou o espaço, a abertura começa direto no X:

1. um X rasga a cortina de riscas a partir do centro, sem contorno: o que
   desenha o X é o céu aparecendo por dentro dele;
2. a poeira é puxada para o rasgo, e o X gira acelerando até virar céu;
3. a tinta branca inunda a tela e recua para o espaço.

Daí em diante a página cai em direção a um buraco negro, e os projetos passam
como painéis de mangá durante a queda. No fim há duas portas: falar comigo ou
contratar a iPEX.

O X, a tinta e o espaço são WebGL. Nenhum frame do anime vai para o site.

Regra: **azul dos Seis Olhos só no anel do Infinito e no foco, roxo só nos dois
quadrados da iPEX.** Todo o resto é vazio e tinta branca.

O sistema completo está em [DESIGN.md](DESIGN.md), e o contexto do produto em
[PRODUCT.md](PRODUCT.md).

## Onde mexer

| Quero mudar | Arquivo |
| --- | --- |
| Textos, projetos, contato | `content/projetos.ts` |
| Cor, tipo, medidas, duração da abertura (`--trilho`) | `app/globals.css` (tudo no `:root`) |
| A home | `app/page.tsx` |
| O estudo de caso do I.V.E. | `app/trabalho/ive/page.tsx` |
| O tempo de cada etapa da abertura, o segurar, a queda | `components/Vazio.tsx` (o bloco comentado acima de `montar`) |
| Buraco negro, X, tinta, poeira | `components/vazio-gl.ts` (os shaders) |
| O logo e as órbitas da iPEX | `components/Ipex.tsx` |

### O que falta preencher

Tudo entre `[colchetes]` em `content/projetos.ts` está esperando texto real:

- o problema, a decisão e o resultado do caso de EFD;
- a história de concorrência da lista de presentes (Chá de casa nova);
- a linha do hardware.

### O que não entra aqui

Do caso fiscal não sai código nem dado de cliente: só arquitetura, decisão e
resultado. Os números da linha `|M200|...` são ilustrativos e estão marcados
como tal na própria página.

## Tipografia

| Papel | Fonte | Onde |
| --- | --- | --- |
| Display | Noto Serif Display, condensada | nome, títulos |
| Texto | Archivo | prosa, descrições, logo da iPEX |
| Dados | JetBrains Mono | rótulos, pilha, repositórios, registros |

Carregadas por `next/font/google`, sem requisição externa em runtime.

## Acessibilidade

- Foco visível em tudo que é focável. O link "Pular a abertura" leva direto
  aos projetos.
- Espaço: segurar toca a abertura, e um toque curto rola a página como sempre.
  Fora da abertura, e em links e campos, o espaço funciona normalmente.
- Com `prefers-reduced-motion`, nada é animado. A abertura vira uma prancha
  parada logo depois do nome, e o fundo troca de cena conforme a rolagem.
- Sem WebGL ou sem JavaScript, a prancha aparece parada e todo o conteúdo
  continua lá.
- Contraste de pelo menos 4.5:1 nos textos sobre o vazio.

## Deploy

Vercel, projeto novo apontando pra este repositório. Build padrão do Next.js,
sem variável de ambiente.
