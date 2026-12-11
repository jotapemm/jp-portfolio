/**
 * Os projetos do portfólio.
 *
 * Tudo entre [colchetes] está esperando o texto real. Nada aqui
 * foi inventado: o que não está confirmado está marcado.
 *
 * Regra do caso fiscal: nunca entra código nem dado de cliente.
 * Só o problema, a decisão e o resultado.
 */

export type Numero = {
  valor: string;
  rotulo: string;
};

export type Bloco = {
  rotulo: string;
  texto: string;
};

export type Projeto = {
  slug: string;
  titulo: string;
  /** a linha em itálico ao lado do título */
  resumo: string;
  etiquetas: string[];
  /** a frase que leva o marca-texto — uma por projeto */
  marca: string;
  traco: "curto" | "medio" | "longo";
  /** prosa corrida, quando a história é contínua */
  paragrafos?: string[];
  /** ou blocos rotulados, quando é estudo de caso */
  blocos?: Bloco[];
  numeros?: Numero[];
  repo?: string;
  /** link para a página de caso completa, quando existe */
  caso?: string;
  /** o aviso no lugar do repositório, quando o código não é meu */
  nota?: string;
  fundo: "papel" | "banda";
};

export const projetos: Projeto[] = [
  {
    slug: "ive",
    titulo: "I.V.E.",
    resumo:
      "Assistente de tarefas digitais para escritório contábil. O modelo planeja, o Python executa.",
    etiquetas: ["Agente de IA", "Python", "FastAPI", "React", "SQLite"],
    marca: "O cardápio é o limite.",
    traco: "curto",
    paragrafos: [
      "`enviar_email` não existe em `ive/tools/`. Por isso é fisicamente impossível o agente enviar e-mail — não importa o que ele alucine, o que o prompt peça, ou o que esteja escrito dentro de um PDF que ele acabou de ler. Vale igual pela linha de comando, pelo modelo local e pela rota HTTP: tem teste pros três.",
      "O contexto vive dentro de uma execução e morre no fim. O que sobra é o log em SQLite: quem rodou, quando, qual ferramenta, qual resultado. Isso não é memória da IA, é auditoria.",
    ],
    numeros: [
      { valor: "34", rotulo: "TESTES" },
      { valor: "0", rotulo: "CHAMADAS DE API NOS TESTES" },
      { valor: "2", rotulo: "MOTORES INTERCAMBIÁVEIS\nNUVEM E LOCAL" },
    ],
    repo: "https://github.com/jotapemm/project-ive",
    caso: "/trabalho/ive",
    fundo: "papel",
  },
  {
    slug: "efd",
    titulo: "Conferência de EFD",
    resumo:
      "Achar crédito de PIS/COFINS que passou batido, sem abrir o arquivo na mão.",
    etiquetas: ["Automação fiscal", "Python", "Pandas", "Estudo de caso"],
    marca: "De [X] horas para [Y] minutos.",
    traco: "medio",
    blocos: [
      {
        rotulo: "O PROBLEMA",
        texto: "[Como era feito na mão, quanto tempo levava, e onde o processo quebrava.]",
      },
      {
        rotulo: "A DECISÃO",
        texto:
          "[O caminho que tu escolheu, o que descartou, e por quê. Aqui é onde quem avalia enxerga engenharia.]",
      },
      {
        rotulo: "O RESULTADO",
        texto: "[O número. E como tu sabe que o resultado está certo.]",
      },
    ],
    nota:
      "O código e os dados pertencem ao cliente. O que está aqui é a arquitetura e o resultado — nada mais.",
    fundo: "banda",
  },
  {
    slug: "casa-nova",
    titulo: "Chá de casa nova",
    resumo: "Lista de presentes onde cada item só pode ser escolhido uma vez.",
    etiquetas: ["Produto", "Next.js", "TypeScript", "Vercel"],
    marca: "Software com convidado de verdade usando.",
    traco: "longo",
    paragrafos: [
      "Feito para o meu chá de casa nova com a Amanda. Next.js na Vercel, lista de presentes selecionáveis, sem login e sem manual: a pessoa abre o link, escolhe, pronto.",
      "[O que acontece quando dois convidados abrem a lista ao mesmo tempo e clicam no mesmo presente — e como tu garantiu que ninguém passa vergonha.]",
    ],
    repo: "https://github.com/jotapemm/lpcasanova",
    fundo: "papel",
  },
];

export const tambem = [
  {
    titulo: "Hardware",
    texto: "[O que tu monta — placa, sensor, automação. Uma linha basta.]",
  },
  {
    titulo: "API UP HUB",
    texto: "Hub de acesso às aplicações internas do escritório.",
  },
  {
    titulo: "Landing do I.V.E.",
    texto: "Next.js e TypeScript, para explicar o agente sem abrir o terminal.",
  },
];

export const metodo = [
  {
    titulo: "Log em vez de memória.",
    texto:
      "Mesma entrada, mesmo comportamento, sempre. O que fica gravado é quem rodou o quê, quando e com que resultado — a resposta para a pergunta que chega três meses depois.",
  },
  {
    titulo: "O limite é código, não prompt.",
    texto:
      "Se a função não existe, o modelo não consegue chamar. Prompt é sugestão; ausência é garantia. Toda escrita em disco passa por uma checagem de caminho antes de existir.",
  },
  {
    titulo: "Digo o que não funciona.",
    texto:
      "O motor local erra bastante na hora de chamar ferramenta. Está escrito no README, antes de qualquer elogio ao projeto. Prefiro que tu saiba disso antes de usar.",
  },
];

/** Preencher antes de publicar. */
export const contato = {
  cidade: "Foz do iguaçu/PR",
  email: "jp25092006@gmail.com",
  github: "https://github.com/jotapemm",
  linkedin: "https://www.linkedin.com/in/jo%C3%A3o-pedro-8902102b8",
};
