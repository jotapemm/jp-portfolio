/**
 * A forma dos olhos do painel (viewBox 1200 × 480), no close extremo do anime:
 * os olhos enormes, cortados pelas bordas do quadro, e diferentes entre si
 * (o da direita fica mais baixo). Cada olho tem a sua geometria, escrita como
 * se fosse o da esquerda; o da direita é desenhado num grupo espelhado.
 *
 * `e` vai de 0 (pálpebras encontradas) a 1 (arregalado): a pálpebra de cima
 * sobe, a de baixo desce um pouco, o vinco acompanha e os cílios giram de
 * caídos para abertos. O servidor desenha o olho aberto (prancha parada, sem JS);
 * com movimento, o Vazio chama `palpebras()` a cada quadro.
 */

type P = readonly [number, number];
export type Cubica = readonly [P, P, P, P];

/** t: onde nasce na pálpebra (0 a 1); L e w: comprimento e grossura; g: desvio do ângulo, em graus */
export type Cilio = { t: number; L: number; w: number; g?: number };

export type Geometria = {
  /** canto de fora (pode ficar além da borda do quadro) e canto de dentro */
  fora: P;
  dentro: P;
  /** pontos de controle das cúbicas, sempre do canto de fora para o de dentro */
  supAberta: readonly [P, P];
  encontro: readonly [P, P];
  infAberta: readonly [P, P];
  vincoAberto: Cubica;
  vincoFechado: Cubica;
  iris: { cx: number; cy: number; r: number };
  /** a meia-lua de branco aceso embaixo da íris */
  branco: { cx: number; cy: number; rx: number; ry: number; giro: number };
  cilios: readonly Cilio[];
  ciliosInf: readonly Cilio[];
};

/* um número fixo entre 0 e 1 para cada cílio: desencontra sem sortear a cada render */
const acaso = (i: number) => {
  const x = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
  return x - Math.floor(x);
};

/* a franja de cílios brancos, na metade de fora da pálpebra: uns mais longos, uns tortos */
const franja = (n: number, ate: number, longo: number, curto: number): Cilio[] =>
  Array.from({ length: n }, (_, i) => {
    const k = i / (n - 1);
    const r = acaso(i + n);
    return {
      t: 0.03 + k * ate,
      L: Math.round((longo + (curto - longo) * k) * (0.76 + 0.48 * r)),
      w: Math.round((4.4 - 1.8 * k) * 10) / 10,
      g: Math.round((r - 0.5) * 16),
    };
  });

/* os cílios de baixo são risquinhos escuros, não brancos */
const riscos = (n: number): Cilio[] =>
  Array.from({ length: n }, (_, i) => ({ t: 0.22 + i * 0.1, L: 9 - i * 0.6, w: 2.2 }));

export const OLHO_ESQ: Geometria = {
  fora: [-40, 150],
  dentro: [372, 262],
  supAberta: [
    [40, 70],
    [250, 50],
  ],
  encontro: [
    [20, 290],
    [290, 318],
  ],
  infAberta: [
    [10, 350],
    [300, 365],
  ],
  vincoAberto: [
    [-30, 108],
    [60, 26],
    [260, 8],
    [384, 196],
  ],
  vincoFechado: [
    [-30, 214],
    [50, 196],
    [270, 214],
    [380, 256],
  ],
  iris: { cx: 182, cy: 206, r: 44 },
  branco: { cx: 188, cy: 274, rx: 106, ry: 50, giro: -4 },
  cilios: franja(12, 0.66, 36, 15),
  ciliosInf: riscos(6),
};

/* o da direita, já em coordenadas espelhadas (x do quadro = 1200 − x daqui) */
export const OLHO_DIR: Geometria = {
  fora: [-40, 160],
  dentro: [338, 322],
  supAberta: [
    [30, 80],
    [250, 80],
  ],
  encontro: [
    [20, 300],
    [260, 330],
  ],
  infAberta: [
    [0, 350],
    [250, 372],
  ],
  vincoAberto: [
    [-30, 120],
    [50, 40],
    [250, 36],
    [350, 250],
  ],
  vincoFechado: [
    [-30, 226],
    [40, 214],
    [250, 260],
    [346, 314],
  ],
  iris: { cx: 145, cy: 232, r: 43 },
  branco: { cx: 150, cy: 290, rx: 100, ry: 46, giro: 3 },
  cilios: franja(11, 0.62, 34, 14),
  ciliosInf: riscos(6),
};

export const GEOMETRIAS = { esq: OLHO_ESQ, dir: OLHO_DIR } as const;
export type Lado = keyof typeof GEOMETRIAS;

const f = (n: number) => String(Math.round(n * 10) / 10);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixP = (p: P, q: P, t: number): P => [mix(p[0], q[0], t), mix(p[1], q[1], t)];
const limitar = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const suave = (x: number) => {
  const t = limitar(x);
  return t * t * (3 - 2 * t);
};

export function bez(c: Cubica, t: number): P {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]];
}

export function bezD(c: Cubica, t: number): P {
  const u = 1 - t;
  return [
    3 * u * u * (c[1][0] - c[0][0]) + 6 * u * t * (c[2][0] - c[1][0]) + 3 * t * t * (c[3][0] - c[2][0]),
    3 * u * u * (c[1][1] - c[0][1]) + 6 * u * t * (c[2][1] - c[1][1]) + 3 * t * t * (c[3][1] - c[2][1]),
  ];
}

/** normal para fora do olho: para cima na pálpebra de cima, para baixo na de baixo */
function normal(c: Cubica, t: number, sentido: 1 | -1): P {
  const [dx, dy] = bezD(c, t);
  const l = Math.hypot(dx, dy) || 1;
  return [(sentido * dy) / l, (-sentido * dx) / l];
}

const cubica = (c: Cubica) =>
  `M ${f(c[0][0])} ${f(c[0][1])} C ${f(c[1][0])} ${f(c[1][1])} ${f(c[2][0])} ${f(c[2][1])} ${f(c[3][0])} ${f(c[3][1])}`;
const graus = (n: P) => (Math.atan2(n[0], -n[1]) * 180) / Math.PI;

/** a abertura em dois tempos: entreaberto, uma pausa, e então arregala */
export function abrir(a: number) {
  return 0.55 * suave(a / 0.42) + 0.45 * suave((a - 0.58) / 0.42);
}

/** um cílio em coordenadas locais: nasce em (0, 0), aponta para cima e vira a ponta */
export function formaCilio({ L, w }: Cilio) {
  return `M ${f(-w / 2)} 0 C ${f(-w * 0.4)} ${f(-L * 0.45)} ${f(L * 0.08)} ${f(-L * 0.82)} ${f(L * 0.3)} ${f(-L)} C ${f(L * 0.12)} ${f(-L * 0.72)} ${f(w * 0.5)} ${f(-L * 0.4)} ${f(w / 2)} 0 Z`;
}

export type Forma = {
  abertura: string;
  linha: string;
  sombra: string;
  vinco: string;
  inferior: string;
  cilios: string[];
  ciliosInf: string[];
  iris: string;
};

/** espessura da pálpebra de cima: grossa por fora, afinando para o canto de dentro */
const espessura = (t: number, e: number) => (7 + 9 * Math.pow(1 - t, 1.2)) * (0.75 + 0.25 * e);

/** e: a abertura já suavizada, de 0 a 1 */
export function formaOlho(g: Geometria, e: number): Forma {
  const sup: Cubica = [g.fora, mixP(g.encontro[0], g.supAberta[0], e), mixP(g.encontro[1], g.supAberta[1], e), g.dentro];
  const inf: Cubica = [g.fora, mixP(g.encontro[0], g.infAberta[0], e), mixP(g.encontro[1], g.infAberta[1], e), g.dentro];

  const abertura = `${cubica(sup)} C ${f(inf[2][0])} ${f(inf[2][1])} ${f(inf[1][0])} ${f(inf[1][1])} ${f(g.fora[0])} ${f(g.fora[1])} Z`;

  const N = 32;
  const fora: string[] = [];
  const dentro: string[] = [];
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    const p = bez(sup, t);
    const n = normal(sup, t, 1);
    const w = espessura(t, e);
    fora.push(`${f(p[0] + n[0] * w)} ${f(p[1] + n[1] * w)}`);
    dentro.push(`${f(p[0])} ${f(p[1])}`);
  }
  const linha = `M ${fora.join(" L ")} L ${dentro.reverse().join(" L ")} Z`;

  const vinco = cubica([
    mixP(g.vincoFechado[0], g.vincoAberto[0], e),
    mixP(g.vincoFechado[1], g.vincoAberto[1], e),
    mixP(g.vincoFechado[2], g.vincoAberto[2], e),
    mixP(g.vincoFechado[3], g.vincoAberto[3], e),
  ]);

  const cilios = g.cilios.map((c) => {
    const n = normal(sup, c.t, 1);
    const p = bez(sup, c.t);
    const w = espessura(c.t, e);
    const base: P = [p[0] + n[0] * w * 0.8, p[1] + n[1] * w * 0.8];
    const aberto = graus(n) - (10 + 26 * (1 - c.t)) + (c.g ?? 0);
    const fechado = -150 - 22 * c.t;
    return `translate(${f(base[0])} ${f(base[1])}) rotate(${f(mix(fechado, aberto, e))}) scale(${Math.round(mix(0.7, 1, e) * 100) / 100})`;
  });

  const ciliosInf = g.ciliosInf.map((c) => {
    const p = bez(inf, c.t);
    const n = normal(inf, c.t, -1);
    return `translate(${f(p[0] + n[0] * 5)} ${f(p[1] + n[1] * 5)}) rotate(${f(graus(n) + 14)}) scale(${Math.round(mix(0.3, 1, e) * 100) / 100})`;
  });

  return {
    abertura,
    linha,
    sombra: cubica(sup),
    vinco,
    inferior: cubica(inf),
    cilios,
    ciliosInf,
    // a íris começa olhando para baixo e sobe enquanto o olho abre
    iris: `translate(0 ${f(mix(36, 0, e))})`,
  };
}

/**
 * Prende os elementos do painel uma vez e devolve a função que abre as pálpebras.
 * Só escreve no DOM quando a abertura muda.
 */
export function palpebras(raiz: ParentNode): ((a: number) => void) | null {
  const olhos = Array.from(raiz.querySelectorAll<SVGGElement>(".olho[data-lado]"));
  if (olhos.length === 0) return null;
  const partes = olhos.map((o) => {
    const lado = (o.dataset.lado === "dir" ? "dir" : "esq") as Lado;
    return {
      g: GEOMETRIAS[lado],
      ab: raiz.querySelector<SVGPathElement>(`#olhos-ab-${lado}`),
      linha: o.querySelector<SVGPathElement>(".o-linha"),
      sombra: o.querySelector<SVGPathElement>(".o-sombra"),
      vinco: o.querySelector<SVGPathElement>(".o-vinco"),
      inferior: o.querySelector<SVGPathElement>(".o-inf"),
      iris: o.querySelector<SVGGElement>(".o-iris"),
      cilios: Array.from(o.querySelectorAll<SVGPathElement>(".o-cilio")),
      ciliosInf: Array.from(o.querySelectorAll<SVGPathElement>(".o-cilio-inf")),
    };
  });
  let ultimo = -1;
  return (a: number) => {
    const e = Math.round(abrir(a) * 400) / 400;
    if (e === ultimo) return;
    ultimo = e;
    for (const p of partes) {
      const forma = formaOlho(p.g, e);
      p.ab?.setAttribute("d", forma.abertura);
      p.linha?.setAttribute("d", forma.linha);
      p.sombra?.setAttribute("d", forma.sombra);
      p.vinco?.setAttribute("d", forma.vinco);
      p.inferior?.setAttribute("d", forma.inferior);
      p.iris?.setAttribute("transform", forma.iris);
      p.cilios.forEach((c, i) => c.setAttribute("transform", forma.cilios[i]));
      p.ciliosInf.forEach((c, i) => c.setAttribute("transform", forma.ciliosInf[i]));
    }
  };
}
