/**
 * O painel dos olhos: o close extremo do anime, com os olhos cortados pelas
 * bordas do quadro. Célula de verdade, não aerógrafo: pele malva chapada com
 * sombras de borda dura, rugas de tensão, a esclera em dois tons (cinza-azulada
 * na sombra da pálpebra, uma meia-lua acesa embaixo da íris), a íris pequena e
 * ciano com um risco de reflexo, e mechas brancas e azul-acinzentadas caindo
 * na diagonal. Os dois olhos têm formas próprias; as pálpebras abrem aos poucos
 * depois do selo (ver olho-forma.ts). Desenho original.
 */

import { curva, type P } from "./mao-forma";
import { GEOMETRIAS, bez, bezD, formaCilio, formaOlho, type Cubica, type Lado } from "./olho-forma";

const f = (n: number) => String(Math.round(n * 10) / 10);

/* ------------------------------------------------------------- o cabelo */

/**
 * Uma mecha nasce de um eixo (uma cúbica, da raiz para a ponta) e de uma
 * largura: larga na raiz, afinando até a ponta seca, com os dois lados
 * desiguais. A luz vem de cima, da esquerda: a sombra fica do lado de baixo.
 */
type Mecha = {
  eixo: Cubica;
  largura: number;
  /** quanto um lado é mais cheio que o outro (−1 a 1) */
  torto?: number;
  /** onde passam os fios de nanquim por dentro, de −1 (lado da luz) a 1 (da sombra) */
  fios?: readonly number[];
};

const N = 26;

/** meia-largura ao longo do eixo: cheia na raiz, ponta seca */
const meia = (t: number, largura: number) => largura * Math.sqrt(Math.max(0, 1 - t * t)) * (1 - 0.55 * t);

function amostra(m: Mecha) {
  const luz: P[] = [];
  const sombra: P[] = [];
  const meio: P[] = [];
  const torto = m.torto ?? 0;
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    const p = bez(m.eixo, t);
    const [dx, dy] = bezD(m.eixo, t);
    const l = Math.hypot(dx, dy) || 1;
    const n: P = [-dy / l, dx / l];
    const w = meia(t, m.largura);
    const a = torto * Math.sin(Math.PI * t);
    luz.push([p[0] + n[0] * w * (1 + a), p[1] + n[1] * w * (1 + a)]);
    sombra.push([p[0] - n[0] * w * (1 - a), p[1] - n[1] * w * (1 - a)]);
    // a divisa da sombra ondula: larga no meio da mecha, some na ponta
    const d = w * (0.15 - 0.35 * Math.sin(Math.PI * t * 1.2));
    meio.push([p[0] - n[0] * d, p[1] - n[1] * d]);
  }
  return { luz, sombra, meio };
}

/** junta duas curvas abertas numa forma fechada, com a ponta seca entre elas */
function fechar(ida: P[], volta: P[]) {
  return `${curva(ida)} ${curva(volta).replace(/^M [^C]+/, "")} Z`;
}

function contornoMecha(m: Mecha) {
  const { luz, sombra } = amostra(m);
  return fechar(luz, [...sombra].reverse());
}

function sombraMecha(m: Mecha) {
  const { sombra, meio } = amostra(m);
  return fechar(meio, [...sombra].reverse());
}

/** o lado da sombra, aberto: o traço mais grosso do contorno passa por ele */
function bordaSombra(m: Mecha) {
  return curva(amostra(m).sombra.slice(2));
}

/** um fio de nanquim: segue o eixo deslocado, engrossa no meio e afina nas duas pontas */
function fio(m: Mecha, o: number, grossura: number) {
  const t0 = 0.08;
  const t1 = 0.78 - Math.abs(o) * 0.2;
  const ida: P[] = [];
  const volta: P[] = [];
  for (let k = 0; k <= 16; k++) {
    const t = t0 + ((t1 - t0) * k) / 16;
    const p = bez(m.eixo, t);
    const [dx, dy] = bezD(m.eixo, t);
    const l = Math.hypot(dx, dy) || 1;
    const n: P = [-dy / l, dx / l];
    const w = meia(t, m.largura);
    const c: P = [p[0] - n[0] * w * o, p[1] - n[1] * w * o];
    const g = grossura * Math.pow(Math.sin((Math.PI * k) / 16), 0.8);
    ida.push([c[0] + n[0] * g, c[1] + n[1] * g]);
    volta.push([c[0] - n[0] * g, c[1] - n[1] * g]);
  }
  return fechar(ida, volta.reverse());
}

const M = (eixo: Cubica, largura: number, torto = 0, fios: readonly number[] = [0.2]): Mecha => ({ eixo, largura, torto, fios });

/* na sombra, atrás de tudo: a massa do cabelo, para a testa não aparecer entre as raízes */
const FUNDO: Mecha[] = [
  M([[-60, -70], [20, -10], [100, 30], [190, 70]], 120, 0.1, [0]),
  M([[470, -70], [520, 0], [570, 60], [640, 120]], 110, -0.1, [0.2]),
  M([[640, -70], [700, 0], [760, 50], [830, 110]], 110, 0.15, [0]),
];

/* a franja branca da esquerda, caindo na diagonal em direção ao meio */
const BRANCAS: Mecha[] = [
  M([[40, -70], [120, -10], [200, 40], [282, 104]], 100, 0.2, [-0.2, 0.4]),
  M([[180, -70], [260, 10], [340, 90], [432, 204]], 82, -0.2, [0.1, 0.55]),
  M([[330, -70], [390, 0], [456, 66], [540, 128]], 70, 0.3, [0.25]),
  M([[384, -40], [432, 60], [470, 170], [498, 292]], 40, 0.1, [0]),
  M([[40, -20], [64, 70], [86, 150], [96, 226]], 22, 0.2, []),
  M([[-30, 20], [6, 140], [26, 300], [44, 470]], 38, 0.2, [0.1]),
  M([[-70, 90], [-40, 220], [-16, 340], [-6, 480]], 42, -0.1, [0]),
];

/* do outro lado, na sombra: cinza-azuladas; uma desce cruzando o canto do olho */
const CINZAS: Mecha[] = [
  M([[700, -50], [700, 40], [716, 120], [746, 196]], 48, -0.2, [0.2]),
  M([[800, -70], [830, 20], [880, 100], [950, 172]], 82, 0.2, [-0.2, 0.4]),
  M([[930, -70], [960, 10], [1010, 70], [1072, 112]], 70, -0.25, [0.2]),
  M([[748, -40], [770, 130], [826, 300], [872, 470]], 30, 0.25, [0]),
];

/* e na ponta direita, mechas brancas de novo, pegando a luz */
const BRANCAS_DIR: Mecha[] = [
  M([[1050, -60], [1080, 10], [1110, 66], [1150, 122]], 56, 0.2, [0.3]),
  M([[1140, -60], [1170, 30], [1196, 110], [1236, 170]], 64, -0.1, [0]),
];

const chave = (m: Mecha) => m.eixo.map((p) => p.join(",")).join(";");

function Mechas({ lista, cor, sombra, tinta }: { lista: Mecha[]; cor: string; sombra: string; tinta: string }) {
  return (
    <>
      {lista.map((m) => (
        <g key={chave(m)}>
          <path d={contornoMecha(m)} fill={cor} />
          <path d={sombraMecha(m)} fill={sombra} />
          {(m.fios ?? []).map((o) => (
            <path key={o} d={fio(m, o, 1.6)} fill={tinta} />
          ))}
          <path d={contornoMecha(m)} fill="none" stroke="#211d2a" strokeWidth={1.4} strokeLinejoin="round" />
          <path d={bordaSombra(m)} fill="none" stroke="#211d2a" strokeWidth={2.6} strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

/* --------------------------------------------------------------- os olhos */

/* as estrias da íris, em ângulos desencontrados */
const ESTRIAS = [0.3, 1.1, 1.7, 2.5, 3.3, 3.9, 4.6, 5.5];

/** o brilho em lasca: afinado nas duas pontas, mais largo perto do começo */
function lasca(x1: number, y1: number, x2: number, y2: number, w: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l;
  const ny = dx / l;
  const mx = x1 + dx * 0.4;
  const my = y1 + dy * 0.4;
  return `M ${f(x1)} ${f(y1)} Q ${f(mx + nx * w)} ${f(my + ny * w)} ${f(x2)} ${f(y2)} Q ${f(mx - nx * w * 0.6)} ${f(my - ny * w * 0.6)} ${f(x1)} ${f(y1)} Z`;
}

function Olho({ lado }: { lado: Lado }) {
  const g = GEOMETRIAS[lado];
  const aberto = formaOlho(g, 1);
  const espelho = lado === "dir";
  const { cx, cy, r } = g.iris;
  // o reflexo fica à esquerda da tela nos dois olhos: no grupo espelhado, a conta inverte
  const lado1 = espelho ? 1 : -1;
  return (
    <g className="olho" data-lado={lado} transform={espelho ? "translate(1200 0) scale(-1 1)" : undefined}>
      <path className="o-vinco" d={aberto.vinco} fill="none" stroke="#2a2431" strokeWidth={2.2} strokeLinecap="round" opacity={0.55} />

      <g clipPath={`url(#olhos-c-ab-${lado})`}>
        {/* o branco do olho na sombra da pálpebra é cinza-azulado; só a meia-lua de baixo acende */}
        <rect x={-60} y={0} width={480} height={420} fill="#62777f" />
        <ellipse
          cx={g.branco.cx}
          cy={g.branco.cy}
          rx={g.branco.rx}
          ry={g.branco.ry}
          fill="#eef7fb"
          transform={`rotate(${g.branco.giro} ${g.branco.cx} ${g.branco.cy})`}
        />
        <ellipse cx={g.dentro[0] - 16} cy={g.dentro[1] - 6} rx={11} ry={6} fill="#b56f79" />
        <g className="o-iris" transform={aberto.iris}>
          <circle cx={cx} cy={cy} r={r} fill="url(#olhos-g-iris)" />
          <g stroke="#d4fffb" strokeWidth={1.4} strokeLinecap="round" opacity={0.45}>
            {ESTRIAS.map((a) => (
              <line
                key={a}
                x1={f(cx + Math.cos(a) * r * 0.34)}
                y1={f(cy + Math.sin(a) * r * 0.34)}
                x2={f(cx + Math.cos(a) * r * 0.84)}
                y2={f(cy + Math.sin(a) * r * 0.84)}
              />
            ))}
          </g>
          <circle className="pupila" cx={cx} cy={cy} r={r * 0.3} fill="#2aa5b5" opacity={0.35} />
          <circle className="iris-viva" cx={cx} cy={cy} r={r} fill="url(#olhos-g-viva)" />
          <circle cx={cx} cy={cy} r={r - 1.5} fill="none" stroke="#0b4250" strokeWidth={3.5} />
          <path d={lasca(cx + lado1 * r * 1.25, cy + r * 0.08, cx + lado1 * r * 0.05, cy - r * 0.4, 4.2)} fill="#ffffff" />
          <circle cx={cx + lado1 * r * 0.3} cy={cy - r * 0.42} r={3.2} fill="#ffffff" />
        </g>
        {/* a sombra dura que a pálpebra joga no olho */}
        <path className="o-sombra" d={aberto.sombra} fill="none" stroke="#3e4f58" strokeWidth={44} opacity={0.75} />
      </g>

      {/* a luz dos Seis Olhos vaza para fora da íris */}
      <circle className="olho-brilho" cx={cx} cy={cy} r={130} fill="url(#olhos-g-brilho)" />

      <path
        className="o-inf"
        d={aberto.inferior}
        fill="none"
        stroke="#1d1924"
        strokeWidth={2.6}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="0 0.08 0.9 0.02"
      />
      {g.ciliosInf.map((c, i) => (
        <path key={c.t} className="o-cilio-inf" d={formaCilio(c)} transform={aberto.ciliosInf[i]} fill="#1d1924" />
      ))}

      <path className="o-linha" d={aberto.linha} fill="#15121b" />
      {g.cilios.map((c, i) => (
        <path key={c.t} className="o-cilio" d={formaCilio(c)} transform={aberto.cilios[i]} fill="#e9eef6" />
      ))}
    </g>
  );
}

export default function Olhos() {
  const esq = formaOlho(GEOMETRIAS.esq, 1);
  const dir = formaOlho(GEOMETRIAS.dir, 1);
  return (
    <svg className="olhos-svg" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="olhos-g-testa" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#221d29" stopOpacity="0.9" />
          <stop offset="0.36" stopColor="#221d29" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="olhos-g-iris">
          <stop offset="0" stopColor="#f1fffe" />
          <stop offset="0.3" stopColor="#a3f7f4" />
          <stop offset="0.62" stopColor="#3cc9d4" />
          <stop offset="0.86" stopColor="#198b9c" />
          <stop offset="1" stopColor="#0c5463" />
        </radialGradient>
        <radialGradient id="olhos-g-viva">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#b4fff9" stopOpacity="0.6" />
          <stop offset="1" stopColor="#5ff0ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="olhos-g-brilho">
          <stop offset="0" stopColor="#6ff7ff" stopOpacity="0.55" />
          <stop offset="0.3" stopColor="#4fe8f5" stopOpacity="0.22" />
          <stop offset="1" stopColor="#4fe8f5" stopOpacity="0" />
        </radialGradient>
        <clipPath id="olhos-c-ab-esq">
          <path id="olhos-ab-esq" d={esq.abertura} />
        </clipPath>
        <clipPath id="olhos-c-ab-dir">
          <path id="olhos-ab-dir" d={dir.abertura} />
        </clipPath>
      </defs>

      {/* a pele: malva chapada, com sombra e luz de borda dura */}
      <rect width="1200" height="480" fill="#514a5b" />
      <path d="M -60 96 C 60 10 280 0 420 210 C 436 300 380 360 290 380 C 190 398 40 388 -60 350 Z" fill="#433c4c" />
      <path d="M 1260 120 C 1130 40 940 40 820 250 C 800 340 870 396 990 404 C 1100 410 1200 392 1260 360 Z" fill="#433c4c" />
      <path d="M -20 412 C 100 390 250 396 380 362 C 350 440 200 476 -20 470 Z" fill="#615870" />
      <path d="M 1220 404 C 1100 398 960 404 860 380 C 900 450 1050 480 1220 476 Z" fill="#615870" />
      <rect width="1200" height="480" fill="url(#olhos-g-testa)" />

      {/* rugas de quem arregala: embaixo dos olhos e no canto de dentro */}
      <g fill="none" stroke="#221d29" strokeLinecap="round">
        <path d="M 40 356 C 140 374 250 376 352 340" strokeWidth={2.2} opacity={0.75} />
        <path d="M 90 390 C 170 404 250 402 330 378" strokeWidth={1.6} opacity={0.5} />
        <path d="M 868 376 C 960 398 1080 402 1200 378" strokeWidth={2.2} opacity={0.75} />
        <path d="M 900 408 C 990 424 1080 424 1180 406" strokeWidth={1.6} opacity={0.5} />
        <path d="M 772 128 Q 808 160 830 200" strokeWidth={1.8} opacity={0.8} />
        <path d="M 796 120 Q 832 156 852 196" strokeWidth={1.8} opacity={0.8} />
        <path d="M 812 172 Q 838 200 856 230" strokeWidth={1.6} opacity={0.7} />
        <path d="M 420 150 Q 398 188 392 230" strokeWidth={1.6} opacity={0.6} />
        <path d="M 444 170 Q 420 204 414 240" strokeWidth={1.4} opacity={0.5} />
      </g>

      <Olho lado="esq" />
      <Olho lado="dir" />

      {/* a franja joga sombra na pele e nas pálpebras */}
      <g transform="translate(5 12)" fill="#15121a" opacity={0.42}>
        {[...BRANCAS, ...CINZAS, ...BRANCAS_DIR].map((m) => (
          <path key={chave(m)} d={contornoMecha(m)} />
        ))}
      </g>
      <Mechas lista={FUNDO} cor="#5d6680" sombra="#434a60" tinta="#2b2f40" />
      <Mechas lista={CINZAS} cor="#8d9bb2" sombra="#66738c" tinta="#3c4256" />
      <Mechas lista={BRANCAS} cor="#eef1f6" sombra="#aeb7ca" tinta="#5d6479" />
      <Mechas lista={BRANCAS_DIR} cor="#e4e8f0" sombra="#a4adc2" tinta="#5d6479" />
    </svg>
  );
}
