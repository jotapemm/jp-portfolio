/**
 * Geometria da mão do selo, calculada uma vez no servidor e servida como caminhos SVG.
 *
 * A mão direita do Gojo, vista pelas costas, entrando pela esquerda da tela: o
 * indicador e o médio cruzados (o médio passa por cima), anelar e mínimo abertos
 * para a direita, o polegar escondido atrás da mão. Cada dedo nasce de um eixo com raios,
 * então contorno, sombra, luz de borda, unha e vincos saem da mesma forma e não
 * desencontram. Coordenadas do viewBox 600 × 900, com a mão em pé; a inclinação
 * é aplicada por um grupo.
 */

export type P = readonly [number, number];

const f = (n: number) => String(Math.round(n * 10) / 10);
const pt = (p: P) => `${f(p[0])} ${f(p[1])}`;
const soma = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const menos = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const vezes = (a: P, k: number): P => [a[0] * k, a[1] * k];
const unit = (a: P): P => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const entre = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Catmull-Rom convertido em cúbicas: a curva passa por todos os pontos */
export function curva(pts: readonly P[], fechada = false): string {
  const n = pts.length;
  const em = (i: number) => (fechada ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M ${pt(pts[0])}`;
  const trechos = fechada ? n : n - 1;
  for (let i = 0; i < trechos; i++) {
    const p0 = em(i - 1);
    const p1 = em(i);
    const p2 = em(i + 1);
    const p3 = em(i + 2);
    const c1 = soma(p1, vezes(menos(p2, p0), 1 / 6));
    const c2 = menos(p2, vezes(menos(p3, p1), 1 / 6));
    d += ` C ${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return fechada ? `${d} Z` : d;
}

export type Dedo = {
  /** aberto: sobe pelo lado esquerdo, contorna a ponta, desce pelo direito */
  contorno: string;
  /** fechado, para preencher e recortar */
  corpo: string;
  /** a sombra dura, colada na borda esquerda */
  sombra: string;
  /** a borda de luz, colada na direita */
  luz: string;
  unha: string;
  vincos: string[];
  /** de onde a onde vai o degradê de volume: da borda esquerda à direita, no meio do dedo */
  atravessa: readonly [P, P];
};

/**
 * Um dedo a partir do eixo (da base para a ponta) e do raio em cada ponto.
 * A luz vem da direita, das brasas: a sombra fica do lado esquerdo.
 */
export function dedo(eixo: readonly P[], raios: readonly number[]): Dedo {
  const n = eixo.length;
  const tang = eixo.map((_, i) => unit(menos(eixo[Math.min(n - 1, i + 1)], eixo[Math.max(0, i - 1)])));
  // normal para a esquerda de quem sobe pelo dedo
  const nl = tang.map(([tx, ty]) => [ty, -tx] as P);
  const esq = eixo.map((p, i) => soma(p, vezes(nl[i], raios[i])));
  const dir = eixo.map((p, i) => menos(p, vezes(nl[i], raios[i])));

  const ponta = eixo[n - 1];
  const t = tang[n - 1];
  const l = nl[n - 1];
  const r = raios[n - 1];
  const tampa = [40, 90, 140].map((g) => {
    const a = (g * Math.PI) / 180;
    return soma(ponta, soma(vezes(l, r * Math.cos(a)), vezes(t, r * Math.sin(a))));
  });

  const volta = [...esq, ...tampa, ...[...dir].reverse()];
  const contorno = curva(volta);

  const meioSombra = eixo.map((p, i) => soma(p, vezes(nl[i], raios[i] * 0.5))).reverse();
  const sombra = curva([...esq, tampa[0], ...meioSombra], true);

  // da ponta à base pela borda direita, e de volta por dentro
  const meioLuz = eixo.map((p, i) => menos(p, vezes(nl[i], raios[i] * 0.74)));
  const luz = curva([tampa[2], ...[...dir].reverse(), ...meioLuz], true);

  const a = entre(eixo[n - 2], ponta, 0.38);
  const b = soma(ponta, vezes(t, r * 0.5));
  const m = entre(a, b, 0.5);
  const hw = r * 0.6;
  const unha = curva(
    [
      soma(a, vezes(l, hw * 0.78)),
      soma(m, vezes(l, hw)),
      soma(b, vezes(l, hw * 0.66)),
      soma(b, vezes(t, hw * 0.3)),
      menos(b, vezes(l, hw * 0.66)),
      menos(m, vezes(l, hw)),
      menos(a, vezes(l, hw * 0.78)),
      menos(a, vezes(t, hw * 0.28)),
    ],
    true,
  );

  // vincos das costas do dedo: dois na junta do meio, um na da ponta
  const vinco = (i: number, desloca: number, largura: number) => {
    const c = soma(eixo[i], vezes(tang[i], raios[i] * desloca));
    const pa = soma(c, vezes(nl[i], raios[i] * largura));
    const pb = menos(c, vezes(nl[i], raios[i] * largura));
    const ctrl = soma(c, vezes(tang[i], raios[i] * 0.22));
    return `M ${pt(pa)} Q ${pt(ctrl)} ${pt(pb)}`;
  };
  const vincos = n >= 5 ? [vinco(n - 3, -0.2, 0.46), vinco(n - 3, 0.14, 0.36), vinco(n - 2, 0, 0.34)] : [];

  const meio = Math.floor(n / 2);
  const atravessa: readonly [P, P] = [
    soma(eixo[meio], vezes(nl[meio], raios[meio])),
    menos(eixo[meio], vezes(nl[meio], raios[meio])),
  ];

  return { contorno, corpo: `${contorno} Z`, sombra, luz, unha, vincos, atravessa };
}

/* ------------------------------------------------------------------ a mão */

/** inclinação da mão, em graus, em torno do pulso */
export const INCLINA = 12;
export const PULSO: P = [306, 716];

/*
 * Proporção de mão de verdade: dedos grossos (o raio é um quarto do comprimento)
 * e costas curtas. O indicador sobe para a direita e o médio para a esquerda,
 * cruzando por cima dele na altura da junta do meio, num X bem aberto.
 */
export const INDICADOR = dedo(
  [
    [236, 540],
    [242, 500],
    [266, 420],
    [296, 352],
    [316, 302],
  ],
  [29, 28, 25.5, 23, 21],
);

export const MEDIO = dedo(
  [
    [292, 532],
    [292, 494],
    [280, 410],
    [250, 342],
    [222, 290],
  ],
  [30, 29, 26.5, 23.5, 21.5],
);

/* anelar e mínimo abrem para a direita, quase deitados, um pouco separados */
export const ANELAR = dedo(
  [
    [334, 536],
    [342, 506],
    [392, 458],
    [428, 430],
    [452, 414],
  ],
  [27, 26.5, 24, 21.5, 19],
);

export const MINIMO = dedo(
  [
    [370, 556],
    [378, 532],
    [414, 500],
    [440, 482],
    [458, 470],
  ],
  [23.5, 23, 20, 17.5, 15.5],
);

/* as costas: os quatro nós em cima, afinando até o pulso */
const COSTAS_PTS: P[] = [
  [252, 716],
  [240, 660],
  [226, 606],
  [212, 566],
  [208, 536],
  [216, 512],
  [240, 498],
  [264, 504],
  [292, 490],
  [318, 500],
  [340, 504],
  [362, 520],
  [382, 530],
  [402, 552],
  [404, 590],
  [394, 636],
  [378, 680],
  [366, 716],
  [308, 728],
];

export const COSTAS = {
  corpo: curva(COSTAS_PTS, true),
  ladoEsq: curva(COSTAS_PTS.slice(0, 6)),
  ladoDir: curva(COSTAS_PTS.slice(12, 18)),
  /** a linha dos nós: os dedos nascem atrás dela */
  topo: curva(COSTAS_PTS.slice(4, 14)),
  sombra: curva(
    [
      [252, 716],
      [240, 660],
      [226, 606],
      [212, 566],
      [208, 536],
      [216, 512],
      [236, 504],
      [240, 548],
      [248, 610],
      [262, 668],
      [272, 716],
    ],
    true,
  ),
  luz: curva(
    [
      [382, 530],
      [402, 552],
      [404, 590],
      [394, 636],
      [378, 680],
      [366, 716],
      [354, 716],
      [366, 680],
      [382, 636],
      [390, 592],
      [388, 556],
    ],
    true,
  ),
  /** os vales entre os nós, onde a pele afunda */
  vales: [
    "M 262 508 C 268 524 268 540 264 556 C 258 540 257 524 262 508 Z",
    "M 316 504 C 322 520 322 536 318 552 C 312 536 311 520 316 504 Z",
    "M 360 524 C 366 538 364 552 360 566 C 355 552 355 538 360 524 Z",
  ],
  /** o brilho em cima de cada nó */
  brilhos: [
    [242, 510, 15, 7],
    [292, 502, 16, 7],
    [340, 515, 13, 6.5],
    [382, 540, 11, 6],
  ] as const,
  nos: ["M 226 530 Q 242 520 258 530", "M 276 522 Q 292 512 308 522"],
  punho: "M 256 680 Q 308 694 366 678",
};

/* a manga: o antebraço sai do pulso para baixo e para a esquerda */
export const MANGA = {
  corpo: curva(
    [
      [222, 700],
      [306, 724],
      [392, 708],
      [404, 760],
      [310, 880],
      [150, 1060],
      [-100, 1020],
      [40, 880],
      [156, 770],
      [206, 724],
    ],
    true,
  ),
  punho: "M 222 700 Q 306 734 392 708",
  luz: "M 392 708 C 410 748 380 808 310 880 C 250 950 200 1010 150 1060",
  dobras: [
    "M 232 764 C 270 780 322 778 362 760",
    "M 176 830 C 220 848 268 842 306 820",
    "M 76 918 C 116 908 156 926 176 962",
  ],
};

/** onde os eixos do indicador e do médio se cruzam, antes da inclinação */
export const CRUZA: P = [275, 399];

/** o cruzamento dos dedos, já inclinado: é ele que a tela posiciona */
export const CRUZAMENTO: P = (() => {
  const a = (INCLINA * Math.PI) / 180;
  const v = menos(CRUZA, PULSO);
  return soma(PULSO, [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]);
})();
