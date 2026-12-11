/**
 * Geometria da mão do selo, calculada uma vez no servidor e servida como caminhos SVG.
 *
 * A mão direita do Gojo vista pelas costas, na pose do esboço de referência do
 * selo: o médio em pé na frente, com a unha à mostra; o indicador cruzado por
 * trás dele (a base dobrada à esquerda, só a ponta escapando à direita); o
 * anelar dobrado na frente da base, em dois gomos; o mínimo erguido à direita;
 * o polegar escondido do outro lado. Por baixo, o dorso e o pulso entrando no
 * punho largo do uniforme.
 *
 * Os pontos estão no espaço do esboço (cerca de 415 × 740) e a curva passa por
 * todos eles. MOLDE leva esse espaço para o viewBox 600 × 900 e inclina a mão.
 */

export type P = readonly [number, number];

const f = (n: number) => String(Math.round(n * 10) / 10);
const pt = (p: P) => `${f(p[0])} ${f(p[1])}`;
const soma = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const menos = (a: P, b: P): P => [a[0] - b[0], a[1] - b[1]];
const vezes = (a: P, k: number): P => [a[0] * k, a[1] * k];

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

/** uma borda curva (a linha que aparece) fechada por retas do lado de fora, que o recorte esconde */
function recorte(borda: readonly P[], fora: readonly P[]): string {
  return `${curva(borda)} ${fora.map((p) => `L ${pt(p)}`).join(" ")} Z`;
}

/**
 * Uma lasca ao longo dos pontos: grossa no meio e fina nas pontas, como um
 * traço de pincel. Serve para vincos, brilhos e para engrossar o contorno do
 * lado da sombra.
 */
function lasca(pts: readonly P[], largura: number): string {
  const n = pts.length;
  const esq: P[] = [];
  const dir: P[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    const meia = (largura / 2) * Math.sin((Math.PI * i) / (n - 1));
    esq.push([pts[i][0] - (dy / l) * meia, pts[i][1] + (dx / l) * meia]);
    dir.push([pts[i][0] + (dy / l) * meia, pts[i][1] - (dx / l) * meia]);
  }
  return curva([...esq, ...dir.reverse().slice(1, -1)], true);
}

/** Uma parte da mão, pintada como célula: corpo chapado, sombra dura, luz e vincos. */
export type Parte = {
  /** fechado: o preenchimento e o recorte das sombras (pode sumir atrás de outra parte) */
  corpo: string;
  /** só o traço que aparece */
  contorno: string;
  /** o mesmo traço, mais grosso, do lado da sombra */
  peso: string[];
  /** sombra de forma, do lado de longe da luz */
  sombras: string[];
  /** sombra projetada por outra parte, mais funda */
  fundas: string[];
  /** brilho do lado da luz */
  luzes: string[];
  /** vincos, já como lascas de tinta */
  vincos: string[];
  unha?: string;
  unhaLuz?: string;
};

/** do esboço para o viewBox */
export const ESCALA = 1.4;
export const DESLOCA: P = [15, -143];
/** inclinação, em graus, em torno do pulso: endireita um pouco o médio */
export const INCLINA = 5;
/** o pulso, já no viewBox */
export const PULSO: P = [302, 697];
export const MOLDE = `rotate(${INCLINA} ${PULSO[0]} ${PULSO[1]}) translate(${DESLOCA[0]} ${DESLOCA[1]}) scale(${ESCALA})`;

/* -------------------------------------------------------- o médio, em pé */

const MEDIO_ESQ: P[] = [
  [155, 378],
  [160, 364],
  [165, 345],
  [169, 322],
  [172, 296],
  [172, 272],
  [171.5, 257],
  [172, 242],
  [172, 227],
  [170.5, 212],
  [167.5, 200],
  [163.5, 190],
  [159, 180],
  [156, 168],
  [155, 152],
  [154.5, 138],
];
const MEDIO_PONTA: P[] = [
  [155.5, 128.5],
  [159.5, 123.5],
  [165, 121.5],
  [171, 122.5],
  [177, 126.5],
];
const MEDIO_DIR: P[] = [
  [183, 134],
  [188, 145],
  [192.5, 157],
  [196.5, 168],
  [199.5, 178],
  [202, 188],
  [205, 200],
  [207.5, 213],
  [209.5, 226],
  [211.5, 239],
  [212.5, 253],
  [213.5, 268],
];

export const MEDIO: Parte = {
  corpo: curva(
    [...MEDIO_ESQ, ...MEDIO_PONTA, ...MEDIO_DIR, [215, 290], [212, 330], [200, 365], [180, 392], [162, 390]],
    true,
  ),
  contorno: curva([...MEDIO_ESQ, ...MEDIO_PONTA, ...MEDIO_DIR]),
  peso: [lasca([[179, 129], ...MEDIO_DIR], 2.6)],
  // a luz vem do alto à esquerda: o lado direito do dedo fica na sombra
  sombras: [
    recorte(
      [
        [176.5, 125],
        [179.5, 138],
        [182, 152],
        [184.5, 168],
        [187, 184],
        [190, 202],
        [193, 222],
        [195.5, 242],
        [197, 262],
        [198, 285],
        [197, 320],
      ],
      [
        [240, 330],
        [240, 110],
      ],
    ),
  ],
  fundas: [],
  luzes: [
    lasca(
      [
        [164.5, 192],
        [169.5, 205],
        [173, 222],
        [174.5, 242],
        [175, 262],
        [175.5, 282],
      ],
      3.2,
    ),
  ],
  vincos: [
    lasca(
      [
        [186.5, 162],
        [191, 163],
        [195.5, 163.8],
      ],
      1.8,
    ),
  ],
  // vista meio de lado, a unha encosta na borda esquerda da ponta
  unha: curva(
    [
      [155.5, 131],
      [155.8, 145],
      [156.3, 157],
      [158, 161.2],
      [162, 162],
      [165.8, 160.6],
      [166.8, 151],
      [166.4, 139],
      [165, 131.5],
      [161.5, 127.8],
      [158, 127.6],
    ],
    true,
  ),
  unhaLuz: lasca(
    [
      [158.4, 133],
      [158.7, 141],
      [159.1, 149],
      [159.7, 156],
    ],
    2.2,
  ),
};

/* ------------------------------------ a ponta do indicador, atrás do médio */

const PONTA_PTS: P[] = [
  [203, 188],
  [215, 185],
  [228, 180],
  [241, 175.5],
  [248, 174],
  [253, 177.5],
  [255.5, 186],
  [254, 196],
  [248, 204.5],
  [236, 211.5],
  [223, 216.5],
  [213, 221.5],
  [209.5, 227],
];

export const PONTA: Parte = {
  corpo: curva([[194, 190], ...PONTA_PTS, [194, 229]], true),
  contorno: curva(PONTA_PTS),
  peso: [
    lasca(
      [
        [255, 190],
        [252, 199],
        [248, 204.5],
        [236, 211.5],
        [223, 216.5],
        [213, 221.5],
      ],
      2.6,
    ),
  ],
  // a metade de baixo vira para longe da luz
  sombras: [
    recorte(
      [
        [205, 208],
        [218, 202.5],
        [232, 196.5],
        [245, 192],
        [258, 190],
      ],
      [
        [262, 240],
        [198, 240],
      ],
    ),
  ],
  // e o médio, na frente, joga sombra nela
  fundas: [
    curva(
      [
        [198, 184],
        [209, 183],
        [214.5, 194],
        [218, 208],
        [219.5, 222],
        [215, 233],
        [198, 234],
      ],
      true,
    ),
  ],
  luzes: [
    lasca(
      [
        [221, 184.2],
        [231, 180.2],
        [241, 177.2],
      ],
      2.4,
    ),
  ],
  vincos: [],
};

/* ------------------------- o indicador, dobrado por trás, à esquerda do médio */

const INDICADOR_PTS: P[] = [
  [168, 197],
  [158, 210],
  [148, 223],
  [138, 236.5],
  [128, 248],
  [118, 260],
  [112.5, 268],
  [109.5, 276],
  [108.5, 286],
  [110.5, 297],
  [115, 310],
  [122, 324],
  [131, 339],
  [139.5, 352],
  [146, 365],
  [151, 376.5],
  [154.5, 383],
];

export const INDICADOR: Parte = {
  corpo: curva([...INDICADOR_PTS, [166, 368], [175, 300], [178, 240], [176, 205]], true),
  contorno: curva(INDICADOR_PTS),
  peso: [
    lasca(
      [
        [109, 289],
        [114, 307],
        [122, 324],
        [131, 339],
        [139.5, 352],
        [146, 365],
        [151, 376],
      ],
      2.6,
    ),
  ],
  // atrás do médio, quase todo na sombra: só a quina de cima pega luz
  sombras: [
    recorte(
      [
        [176, 206],
        [167.5, 217],
        [157.5, 230],
        [147.5, 243.5],
        [137.5, 255],
        [128, 266.5],
        [122.5, 275],
        [120.5, 284],
        [119, 292],
        [116, 299],
        [112.5, 304],
      ],
      [
        [95, 305],
        [140, 395],
        [195, 395],
        [192, 192],
      ],
    ),
  ],
  // e escurece de vez rente ao médio, onde some atrás dele
  fundas: [
    curva(
      [
        [167, 202],
        [164.5, 222],
        [165, 246],
        [165, 270],
        [164, 294],
        [161, 320],
        [156, 344],
        [150, 364],
        [154, 386],
        [168, 368],
        [178, 320],
        [180, 260],
        [178, 205],
      ],
      true,
    ),
  ],
  luzes: [],
  vincos: [
    lasca(
      [
        [153, 248],
        [154, 255],
        [155, 262],
      ],
      1.6,
    ),
    lasca(
      [
        [158, 265],
        [162.5, 267.5],
        [167, 270.5],
      ],
      1.6,
    ),
    lasca(
      [
        [157, 277],
        [160, 287],
        [163, 297],
      ],
      1.8,
    ),
    // a dobra do nó, na quina
    lasca(
      [
        [111.5, 281],
        [114.5, 290],
        [118, 299],
      ],
      1.8,
    ),
  ],
};

/* ------------------------------------- o anelar dobrado: o primeiro gomo */

const ANELAR_TOPO: P[] = [
  [179.5, 283],
  [182.5, 276],
  [188, 270.5],
  [195.5, 266.5],
  [204, 265.5],
  [212.5, 267.5],
  [221.5, 272.5],
  [231, 280.5],
  [241, 290.5],
  [251.5, 299.5],
  [262, 306],
  [270.5, 310.5],
  [275.5, 315],
  [277.5, 322],
];

export const ANELAR: Parte = {
  corpo: curva(
    [
      ...ANELAR_TOPO,
      [270, 329],
      [256, 333],
      [244, 344],
      [232, 358],
      [219, 370],
      [205, 381],
      [190, 391],
      [178, 388],
      [174, 360],
      [173, 320],
      [175, 296],
    ],
    true,
  ),
  contorno: curva(ANELAR_TOPO),
  peso: [
    lasca(
      [
        [244, 293],
        [255, 302],
        [266, 308.5],
        [275, 315],
        [277.5, 323],
      ],
      2.6,
    ),
  ],
  // o nó pega a luz por cima; a beirada que encosta no segundo gomo escurece
  sombras: [
    recorte(
      [
        [186, 386],
        [198, 370],
        [211, 356],
        [224, 342],
        [237, 328],
        [249, 316],
        [261, 311.5],
        [272, 315],
        [281, 321],
      ],
      [
        [290, 340],
        [200, 410],
      ],
    ),
  ],
  fundas: [],
  luzes: [
    lasca(
      [
        [188, 273],
        [198, 268.4],
        [209, 268.4],
        [219, 273.4],
      ],
      2.6,
    ),
  ],
  // as rugas do nó
  vincos: [
    lasca(
      [
        [207, 300],
        [213.5, 306.5],
        [219.5, 315],
        [222.5, 325],
      ],
      1.8,
    ),
    lasca(
      [
        [222, 323],
        [228, 319.5],
        [235, 316.5],
      ],
      1.6,
    ),
    lasca(
      [
        [219.5, 333],
        [215.5, 342],
        [213.5, 352],
        [216, 362],
      ],
      1.7,
    ),
    lasca(
      [
        [204, 343],
        [208.5, 348],
        [212, 352],
      ],
      1.5,
    ),
  ],
};

/** o entalhe entre os dois gomos do anelar */
export const ENTALHE = curva(
  [
    [273.5, 312.5],
    [278.5, 317],
    [279.2, 325],
    [276, 325.6],
    [275, 318.5],
  ],
  true,
);

/* -------------------------------- o anelar dobrado: o gomo da frente */

const DOBRA_TOPO: P[] = [
  [182, 401],
  [182, 392.5],
  [184.5, 387],
  [193, 383],
  [202, 378],
  [212, 370],
  [222, 361.5],
  [232, 351.5],
  [241.5, 340.5],
  [249.5, 331],
  [256.5, 325.5],
  [263, 323],
  [270, 323.5],
  [277.5, 325],
  [282, 328],
  [290.5, 337],
  [299.5, 347.5],
  [307.5, 357],
  [312.5, 364.5],
  [314, 372.5],
  [312, 380.5],
  [306.5, 387.5],
  [297, 395],
  [287, 402],
  [277, 408.5],
  [267, 415],
  [257, 422],
  [250.5, 427.5],
  [248, 433],
];
const DOBRA_BASE: P[] = [
  [246.5, 420],
  [246, 411],
  [239.5, 408.5],
  [230.5, 410],
  [218, 412],
  [204.5, 410.5],
  [191.5, 406.5],
];

export const DOBRA: Parte = {
  corpo: curva([...DOBRA_TOPO, ...DOBRA_BASE], true),
  contorno: curva(DOBRA_TOPO),
  peso: [
    lasca(
      [
        [296, 344],
        [307, 356],
        [313, 366],
        [313.5, 375],
        [309, 384],
        [300, 392],
        [287, 402],
        [272, 412],
        [257, 422],
        [249, 431],
      ],
      2.8,
    ),
  ],
  sombras: [
    recorte(
      [
        [268, 326],
        [281, 336],
        [292, 349],
        [298, 362],
        [298, 375],
        [291, 386],
        [279, 395],
        [264, 404],
        [249, 414],
        [240, 420],
      ],
      [
        [245, 445],
        [330, 410],
        [328, 320],
      ],
    ),
  ],
  fundas: [],
  luzes: [
    lasca(
      [
        [194, 386.6],
        [207, 378.6],
        [221, 368],
        [235, 354],
        [246.5, 340],
        [256, 331],
      ],
      2.6,
    ),
  ],
  vincos: [
    lasca(
      [
        [260, 360],
        [264.5, 365.5],
        [266, 372],
        [263, 380],
        [257.5, 390],
        [250.5, 398],
      ],
      1.8,
    ),
    lasca(
      [
        [262, 384],
        [270, 390],
        [279.5, 383.5],
        [288, 375],
      ],
      1.7,
    ),
    // a beirada de baixo, onde o gomo encosta no dorso
    lasca(
      [
        [214, 413],
        [222, 411.6],
        [231, 410.2],
        [240, 408.8],
        [246.5, 411],
      ],
      1.8,
    ),
  ],
};

/* ------------------------------------------------ o mínimo, erguido */

const MINIMO_ESQ: P[] = [
  [309.5, 413],
  [313.5, 403],
  [319.5, 392.5],
  [324.5, 382],
  [328.5, 370],
  [335, 358.5],
  [343, 350.5],
];
const MINIMO_PONTA: P[] = [
  [351.5, 345.5],
  [360, 343.5],
  [368, 345],
  [373.5, 350],
  [376.2, 358.5],
];
const MINIMO_DIR: P[] = [
  [377, 372],
  [375.5, 388],
  [372, 398.5],
  [367, 407],
  [360.5, 415.5],
  [355.5, 425],
  [351.5, 435],
  [346.5, 443.5],
  [340.5, 455],
  [336.5, 467],
];

export const MINIMO: Parte = {
  corpo: curva(
    [...MINIMO_ESQ, ...MINIMO_PONTA, ...MINIMO_DIR, [325, 478], [305, 465], [300, 440], [303, 425]],
    true,
  ),
  contorno: curva([...MINIMO_ESQ, ...MINIMO_PONTA, ...MINIMO_DIR]),
  peso: [lasca([[374.5, 352], ...MINIMO_DIR], 2.8)],
  sombras: [
    recorte(
      [
        [357, 342],
        [362, 356],
        [363.5, 372],
        [361, 388],
        [355, 402],
        [348, 414],
        [342, 427],
        [336, 441],
        [329, 455],
        [322, 470],
      ],
      [
        [400, 480],
        [400, 335],
      ],
    ),
  ],
  // o gomo da frente do anelar joga sombra na base dele
  fundas: [
    curva(
      [
        [316, 371],
        [321.5, 380],
        [322.5, 392],
        [318.5, 405],
        [312, 418],
        [305, 430],
        [296, 425],
        [300, 400],
      ],
      true,
    ),
  ],
  luzes: [
    lasca(
      [
        [329, 373],
        [333.5, 362.5],
        [340.5, 354],
        [349, 348.5],
      ],
      2.6,
    ),
  ],
  vincos: [
    lasca(
      [
        [333, 398],
        [340, 401.5],
        [346.5, 404],
        [353, 406.5],
      ],
      2.2,
    ),
  ],
};

/* ---------------------------------------------- o dorso e o pulso */

const DORSO_ESQ: P[] = [
  [154.5, 383],
  [155.5, 400],
  [157.5, 428],
  [159.5, 460],
  [161, 500],
  [162, 538],
  [164, 556],
  [161, 576],
  [155.5, 592],
  [147.5, 605],
  [139, 616],
  [133, 628],
];
const DORSO_DIR: P[] = [
  [336.5, 467],
  [332, 482],
  [321, 494.5],
  [315.5, 506],
  [310.5, 528],
  [301.5, 543.5],
  [290.5, 553],
  [280.5, 564.5],
  [270.5, 575.5],
  [263, 585],
  [258, 595],
  [255.5, 606],
  [254, 624],
];

export const DORSO: Parte = {
  corpo: curva(
    [
      ...DORSO_ESQ,
      [150, 652],
      [200, 662],
      [252, 648],
      ...[...DORSO_DIR].reverse(),
      [330, 440],
      [322, 384],
      [300, 370],
      [262, 384],
      [222, 394],
      [190, 378],
      [166, 362],
    ],
    true,
  ),
  contorno: `${curva(DORSO_ESQ)} ${curva(DORSO_DIR)}`,
  peso: [
    lasca(
      [
        [336, 470],
        [331, 483],
        [321, 495],
        [315.5, 507],
        [310.5, 528],
        [301.5, 543.5],
        [290.5, 553],
        [280.5, 564.5],
        [270.5, 575.5],
        [263, 585],
        [258, 596],
      ],
      2.8,
    ),
  ],
  sombras: [
    // o plano de lado da mão, virado para longe da luz
    recorte(
      [
        [247.5, 432],
        [248, 460],
        [248.5, 490],
        [249.5, 525],
        [250.5, 560],
        [251.5, 600],
        [252, 660],
      ],
      [
        [360, 660],
        [360, 410],
        [300, 413],
        [250, 421],
      ],
    ),
    // o gomo da frente do anelar faz sombra logo abaixo dele
    curva(
      [
        [184, 402],
        [200, 409.5],
        [218, 412.5],
        [232, 410.5],
        [246, 411],
        [248, 436],
        [238, 428],
        [222, 424],
        [206, 419.5],
        [192, 411],
      ],
      true,
    ),
    // o punho faz sombra no pulso
    recorte(
      [
        [128, 597],
        [150, 600],
        [175, 603.5],
        [205, 607],
        [235, 610.5],
        [262, 612],
      ],
      [
        [265, 670],
        [128, 670],
      ],
    ),
  ],
  fundas: [
    // o vão entre o anelar dobrado e o mínimo
    curva(
      [
        [246, 437],
        [250, 410],
        [272, 390],
        [302, 374],
        [322, 380],
        [324, 410],
        [319, 433],
        [306, 427],
        [290, 425],
        [275, 423.6],
        [260, 426.6],
      ],
      true,
    ),
  ],
  luzes: [
    lasca(
      [
        [160.5, 418],
        [162.5, 450],
        [164, 488],
        [165, 528],
      ],
      3,
    ),
  ],
  vincos: [
    // a quina entre o dorso e o lado da mão, só no começo
    lasca(
      [
        [247.5, 434],
        [248, 452],
        [248.4, 470],
        [248.8, 490],
      ],
      1.4,
    ),
    // a beirada de baixo do vão
    lasca(
      [
        [248, 433],
        [260, 425.5],
        [275, 422.6],
        [290, 424.6],
        [302, 424],
        [315, 425.6],
        [318.5, 433],
      ],
      1.9,
    ),
    // a dobra na base do mínimo
    lasca(
      [
        [297, 442],
        [310, 443.5],
        [323, 448.5],
        [331.5, 457.5],
        [335.5, 468],
      ],
      1.8,
    ),
    // a ruga do pulso
    lasca(
      [
        [165, 557],
        [171.5, 570],
        [181, 577.5],
        [196.5, 585],
      ],
      1.6,
    ),
  ],
};

/* ---------------------------------------------- a manga do uniforme */

const BORDA_PUNHO: P[] = [
  [99, 611],
  [125, 616],
  [160, 622],
  [200, 626.5],
  [240, 631.5],
  [270, 632.5],
  [292, 629],
  [301, 637],
];

/** o punho largo, com o forro escuro aparecendo dos dois lados do pulso */
export const MANGA = {
  corpo: curva(
    [
      [86, 606],
      [98, 600],
      [104, 592],
      [118, 588.5],
      [135, 591],
      [152, 595],
      [200, 597],
      [255, 600],
      [275, 600.5],
      [290, 605],
      [305, 614.5],
      [320, 622],
      [335, 625.5],
      [345, 635],
      [350, 660],
      [350.5, 688],
      [346, 712],
      [342, 745],
      [345, 800],
      [210, 820],
      [40, 800],
      [46, 760],
      [51, 728],
      [52, 708],
      [47, 690],
      [38, 676],
      [31.5, 662],
      [40, 650],
      [50, 640],
      [60, 621],
      [71, 609],
    ],
    true,
  ),
  boca: curva(
    [
      [100, 612],
      [104, 600],
      [118, 595.5],
      [135, 597],
      [150, 601],
      [200, 604],
      [256, 606],
      [275, 606],
      [290, 611],
      [302, 619],
      [296, 627],
      [270, 633],
      [240, 632],
      [200, 627],
      [160, 622.5],
      [125, 616.5],
    ],
    true,
  ),
  punho: curva(
    [
      ...BORDA_PUNHO,
      [301.5, 652],
      [296, 666],
      [287, 679],
      [272, 690],
      [252, 697.5],
      [228, 698],
      [204, 690.5],
      [178, 685],
      [150, 685.5],
      [125, 679.5],
      [110, 667],
      [103.5, 649],
      [100, 630],
    ],
    true,
  ),
  borda: curva(BORDA_PUNHO),
  dobras: [
    curva([
      [103.5, 649],
      [110, 667],
      [125, 679.5],
      [150, 685.5],
      [178, 685],
      [204, 690.5],
      [228, 698],
      [252, 697.5],
      [272, 690],
      [287, 679],
      [296, 666],
    ]),
    curva([
      [232, 702],
      [252, 708],
      [272, 713],
      [292, 712.5],
      [312, 706],
      [330, 693],
    ]),
    curva([
      [58, 690],
      [70, 711],
      [90, 725],
      [112, 732],
    ]),
  ],
  luz: curva([
    [345, 635],
    [350, 660],
    [350.5, 688],
    [346, 712],
  ]),
};

/** o ponto que a tela posiciona: o meio do médio, onde a ponta do indicador some atrás dele */
export const CRUZA: P = [188, 205];

/** o mesmo ponto, já no viewBox e inclinado */
export const CRUZAMENTO: P = (() => {
  const m = soma(vezes(CRUZA, ESCALA), DESLOCA);
  const a = (INCLINA * Math.PI) / 180;
  const v = menos(m, PULSO);
  return soma(PULSO, [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]);
})();
