/**
 * O selo: a mão direita do Gojo, vista pelas costas, entrando pela esquerda da
 * tela, com o indicador e o médio cruzados. Pintada como célula de anime, sem
 * aerógrafo: um tom chapado de pele, sombra dura do lado esquerdo, borda de luz
 * quente do lado direito (as brasas), sombra projetada só onde o médio cobre o
 * indicador, e traço marrom-escuro. O brilho alaranjado da composição vem por
 * cima, numa camada só. Desenho original; a geometria está em mao-forma.ts.
 *
 * Duas camadas com o mesmo viewBox:
 *  - .selo-tracos: só o contorno, em luz quente, que se desenha sozinho;
 *  - .selo-tinta: a mão pintada, que acende de baixo para cima.
 */

import type { CSSProperties } from "react";
import {
  ANELAR,
  COSTAS,
  CRUZA,
  CRUZAMENTO,
  INCLINA,
  INDICADOR,
  MANGA,
  MEDIO,
  MINIMO,
  PULSO,
  type Dedo,
} from "./mao-forma";

const PELE = "#e3936f";
const SOMBRA = "#a34c39";
const FUNDA = "#5e2219";
const LUZ = "#ffd6b8";
const BRILHO = "#fff0e2";
const TRACO = "#34140f";
const UNHA = "#f3bfa3";
const MANGA_COR = "#131119";

const GIRO = `rotate(${INCLINA} ${PULSO[0]} ${PULSO[1]})`;

/* de trás para a frente: o médio cruza por cima do indicador */
const DEDOS: [string, Dedo][] = [
  ["minimo", MINIMO],
  ["anelar", ANELAR],
  ["indicador", INDICADOR],
  ["medio", MEDIO],
];

function PintaDedo({ id, d, sombraDe, perto }: { id: string; d: Dedo; sombraDe?: Dedo; perto?: string }) {
  return (
    <g>
      <path d={d.corpo} fill={PELE} />
      <g clipPath={`url(#selo-c-${id})`}>
        <path d={d.sombra} fill={SOMBRA} />
        <path d={d.luz} fill={LUZ} />
        {/* a sombra que o dedo da frente joga neste, só perto de onde ele passa */}
        {sombraDe ? (
          <g clipPath={perto ? `url(#${perto})` : undefined}>
            <path d={sombraDe.corpo} transform="translate(-10 8)" fill={FUNDA} opacity={0.7} />
          </g>
        ) : null}
        <path d={d.unha} fill={UNHA} stroke={TRACO} strokeWidth={1.2} strokeOpacity={0.5} />
      </g>
      {d.vincos.map((v) => (
        <path key={v} d={v} fill="none" stroke={TRACO} strokeWidth={1.6} strokeLinecap="round" opacity={0.55} />
      ))}
      <path d={d.contorno} fill="none" stroke={TRACO} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Tracos() {
  return (
    <svg className="selo-camada selo-tracos" viewBox="0 0 600 900" aria-hidden="true" focusable="false">
      <g transform={GIRO}>
        {DEDOS.map(([id, d]) => (
          <path key={id} d={d.contorno} pathLength={1} />
        ))}
        <path d={COSTAS.ladoEsq} pathLength={1} />
        <path d={COSTAS.ladoDir} pathLength={1} />
        <path d={COSTAS.topo} pathLength={1} />
        <path d={MANGA.punho} pathLength={1} />
        <path d={MANGA.luz} pathLength={1} />
      </g>
    </svg>
  );
}

function Tinta() {
  return (
    <svg className="selo-camada" viewBox="0 0 600 900" aria-hidden="true" focusable="false">
      <defs>
        {DEDOS.map(([id, d]) => (
          <clipPath key={id} id={`selo-c-${id}`}>
            <path d={d.corpo} />
          </clipPath>
        ))}
        <clipPath id="selo-c-costas">
          <path d={COSTAS.corpo} />
        </clipPath>
        {/* a região do cruzamento: a sombra do médio não desce até a base do indicador */}
        <clipPath id="selo-c-perto">
          <ellipse cx={CRUZA[0]} cy={CRUZA[1]} rx={78} ry={118} />
        </clipPath>
        <clipPath id="selo-c-mao">
          {DEDOS.map(([id, d]) => (
            <path key={id} d={d.corpo} />
          ))}
          <path d={COSTAS.corpo} />
        </clipPath>
        {/* as brasas acendem a mão por baixo e pela direita */}
        <linearGradient id="selo-g-calor" x1="1" y1="1" x2="0.15" y2="0.1">
          <stop offset="0" stopColor="#ff8a4a" stopOpacity="0.6" />
          <stop offset="0.62" stopColor="#ff8a4a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="selo-g-pulso" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#24100c" stopOpacity="0" />
          <stop offset="1" stopColor="#24100c" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <g transform={GIRO}>
        <PintaDedo id="minimo" d={MINIMO} />
        <PintaDedo id="anelar" d={ANELAR} />
        <PintaDedo id="indicador" d={INDICADOR} sombraDe={MEDIO} perto="selo-c-perto" />
        <PintaDedo id="medio" d={MEDIO} />

        {/* as costas vêm por cima: os nós cobrem a raiz dos dedos, como numa mão de verdade */}
        <g>
          <path d={COSTAS.corpo} fill={PELE} />
          <g clipPath="url(#selo-c-costas)">
            <path d={COSTAS.sombra} fill={SOMBRA} />
            <path d={COSTAS.luz} fill={LUZ} />
            {COSTAS.vales.map((d) => (
              <path key={d} d={d} fill={SOMBRA} opacity={0.55} />
            ))}
            {COSTAS.brilhos.map(([x, y, rx, ry]) => (
              <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={rx} ry={ry} fill={BRILHO} opacity={0.55} />
            ))}
          </g>
          {COSTAS.nos.map((d) => (
            <path key={d} d={d} fill="none" stroke={TRACO} strokeWidth={1.6} strokeLinecap="round" opacity={0.5} />
          ))}
          <path d={COSTAS.punho} fill="none" stroke={TRACO} strokeWidth={1.6} strokeLinecap="round" opacity={0.4} />
          <path d={COSTAS.topo} fill="none" stroke={TRACO} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d={COSTAS.ladoEsq} fill="none" stroke={TRACO} strokeWidth={2.6} strokeLinecap="round" />
          <path d={COSTAS.ladoDir} fill="none" stroke={TRACO} strokeWidth={2.6} strokeLinecap="round" />
        </g>

        <g clipPath="url(#selo-c-mao)">
          <rect x="150" y="220" width="360" height="520" fill="url(#selo-g-calor)" className="selo-calor" />
          <rect x="150" y="220" width="360" height="520" fill="url(#selo-g-pulso)" />
        </g>

        {/* a manga do uniforme, com a borda pega pela mesma luz */}
        <path d={MANGA.corpo} fill={MANGA_COR} />
        {MANGA.dobras.map((d) => (
          <path key={d} d={d} fill="none" stroke="#2b2735" strokeWidth={2.4} strokeLinecap="round" />
        ))}
        <path d={MANGA.luz} fill="none" stroke="#7a4434" strokeWidth={3} strokeLinecap="round" opacity={0.85} />
        <path d={MANGA.punho} fill="none" stroke="#4a3a44" strokeWidth={3.2} strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function Selo() {
  const centro = {
    "--cx": (CRUZAMENTO[0] / 600).toFixed(4),
    "--cy": (CRUZAMENTO[1] / 600).toFixed(4),
  } as CSSProperties;
  return (
    <div className="selo" style={centro} aria-hidden="true">
      <Tracos />
      <div className="selo-tinta">
        <Tinta />
      </div>
    </div>
  );
}
