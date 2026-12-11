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
  /** a linha ao lado do título */
  resumo: string;
  etiquetas: string[];
  /** a frase da caixa de narração do painel — uma por projeto */
  marca: string;
  /** prosa corrida, quando a história é contínua */
  paragrafos?: string[];
  /** ou blocos rotulados, quando é estudo de caso */
  blocos?: Bloco[];
  numeros?: Numero[];
  repo?: string;
  /** o sistema no ar, quando existe */
  site?: string;
  /** link para a página de caso completa, quando existe */
  caso?: string;
  /** o aviso no lugar do repositório, quando o código não é meu */
  nota?: string;
  /** uma linha de arquivo que o painel mostra (valores ilustrativos) */
  trecho?: { registro: string; resto: string; legenda: string; aviso: string };
};

export const projetos: Projeto[] = [
  {
    slug: "ive",
    titulo: "I.V.E.",
    resumo:
      "Assistente de tarefas digitais para escritório contábil. O modelo planeja, o Python executa.",
    etiquetas: ["Agente de IA", "Python", "FastAPI", "React", "SQLite"],
    marca: "O cardápio é o limite.",
    paragrafos: [
      "`enviar_email` não existe em `ive/tools/`. Por isso é fisicamente impossível o agente enviar e-mail — não importa o que ele alucine, o que o prompt peça, ou o que esteja escrito dentro de um PDF que ele acabou de ler. Vale igual pela linha de comando, pelo modelo local e pela rota HTTP: tem teste pros três.",
      "O contexto vive dentro de uma execução e morre no fim. O que sobra é o log em SQLite: quem rodou, quando, qual ferramenta, qual resultado. Isso não é memória da IA, é auditoria.",
    ],
    numeros: [
      { valor: "34", rotulo: "testes" },
      { valor: "0", rotulo: "chamadas de API nos testes" },
      { valor: "2", rotulo: "motores intercambiáveis, nuvem e local" },
    ],
    repo: "https://github.com/jotapemm/project-ive",
    caso: "/trabalho/ive",
  },
  {
    slug: "efd",
    titulo: "Conferência de EFD",
    resumo:
      "Achar crédito de PIS/COFINS que passou batido, sem abrir o arquivo na mão.",
    etiquetas: ["Automação fiscal", "Python", "Pandas", "Estudo de caso"],
    marca: "De 1 dia para 5 minutos.",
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
    trecho: {
      registro: "|M200|",
      resto: "0000001250,00|0,00|0,00|0,00|0000001250,00|0,00|",
      legenda:
        "M200 é a consolidação do PIS do mês. Um arquivo EFD tem centenas de milhares de linhas como essa, e a diferença entre pagar certo e pagar a mais está em algumas poucas. Meu trabalho é escrever o código que acha essas poucas — e provar, três meses depois, qual achou o quê.",
      aviso: "Valores ilustrativos. Nenhum dado de cliente aparece neste site.",
    },
  },
  {
    slug: "isis",
    titulo: "Isis-Assist",
    resumo:
      "Gestão de aluguéis residenciais para quem administra um residencial pelo celular.",
    etiquetas: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Better Auth", "Vitest"],
    marca: "Para largar as planilhas do aluguel.",
    paragrafos: [
      "Apartamentos, inquilinos, contratos, recebimentos, manutenções e lembretes num app só. O reajuste puxa o IGP-M e o IPCA da API pública do Banco Central na hora de aplicar e guarda no banco; sem internet, a tela pede o percentual à mão.",
      "Ordem de serviço numerada, com foto e prestador: concluída com custo, a despesa entra sozinha no financeiro. Relatório do mês, do ano e o informe de IR saem em PDF e Excel. E a LGPD está no produto: cada inquilino tem “baixar os dados” e “apagar dados pessoais”.",
    ],
    repo: "https://github.com/jotapemm/isis-assist",
  },
  {
    slug: "up-hub",
    titulo: "UP API Hub",
    resumo:
      "Todas as aplicações de um escritório de recuperação tributária atrás de um login só.",
    etiquetas: ["Python", "JavaScript", "SPED/EFD", "Vercel", "Cloudflare"],
    marca: "Cada tese tributária é um módulo.",
    paragrafos: [
      "Cada módulo é uma automação em Python que lê o SPED (EFD-Contribuições e EFD ICMS/IPI), cruza os dados, aplica a regra da tese e calcula o crédito de PIS/COFINS a recuperar, no lugar de horas de planilha feita na mão.",
      "Tese nova entra no hub seguindo o mesmo padrão. A próxima, a exclusão do ICMS-ST da base do PIS/COFINS (Tema 1125 do STJ), já está em desenvolvimento.",
    ],
    repo: "https://github.com/jotapemm/API-UP-HUB",
  },
  {
    slug: "casa-nova",
    titulo: "Chá de casa nova",
    resumo: "Lista de presentes onde cada item só pode ser escolhido uma vez.",
    etiquetas: ["Produto", "Next.js", "TypeScript", "Vercel"],
    marca: "Software com convidado de verdade usando.",
    paragrafos: [
      "Feito para o meu chá de casa nova com a Amanda. Next.js na Vercel, lista de presentes selecionáveis, sem login e sem manual: a pessoa abre o link, escolhe, pronto.",
      "[O que acontece quando dois convidados abrem a lista ao mesmo tempo e clicam no mesmo presente — e como tu garantiu que ninguém passa vergonha.]",
    ],
    repo: "https://github.com/jotapemm/lpcasanova",
  },
];

export type Item = {
  titulo: string;
  texto: string;
  repo?: string;
  site?: string;
};

export const tambem: Item[] = [
  {
    titulo: "Calculadora CBS/IBS/IS",
    texto: "Calculadora de impostos da reforma tributária.",
    repo: "https://github.com/jotapemm/Calc-CBS-IBS-IS",
    site: "https://calcrt.vercel.app",
  },
  {
    titulo: "Landing do I.V.E.",
    texto: "Next.js e TypeScript, para explicar o agente sem abrir o terminal.",
    repo: "https://github.com/jotapemm/landing-page-ive",
  },
  {
    titulo: "Hardware",
    texto: "[O que tu monta — placa, sensor, automação. Uma linha basta.]",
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

/**
 * A iPEX, a empresa que o João está abrindo. Textos tirados do site e do
 * MARCA.md dela (github.com/jotapemm/iPEX). Domínio próprio ainda em aberto.
 */
export const ipex = {
  site: "https://idea-dft.pages.dev",
  enderecoVisivel: "idea-dft.pages.dev",
  frase: "Ideias com ponto final.",
  descricao:
    "A iPEX cria automações, sistemas web e aplicativos sob medida para empresas que cansaram de fazer na mão o que um software faria sozinho.",
  laboratorio: {
    produto: "I.V.E",
    estado: "produto 01, em desenvolvimento",
    texto:
      "Um modelo de IA que trabalha na sua tela. Lê a planilha aberta, preenche o campo, confere o boleto e mostra cada passo enquanto faz.",
  },
};

/** Preencher antes de publicar. */
export const contato = {
  cidade: "Foz do Iguaçu/PR",
  email: "jp25092006@gmail.com",
  github: "https://github.com/jotapemm",
  linkedin: "https://www.linkedin.com/in/jo%C3%A3o-pedro-8902102b8",
};
