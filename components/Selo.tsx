/**
 * O selo: a mão direita do Gojo, vista pelas costas, subindo pela esquerda da
 * tela, com o médio em pé e o indicador cruzado por trás dele. Pintada como
 * célula de anime: pele clara chapada, sombra lilás de borda dura, brilho só
 * onde a luz bate de frente, traço escuro que engrossa do lado da sombra e
 * vincos feitos como pinceladas. As brasas esquentam só a beira de baixo.
 * Desenho original na pose do esboço de referência; a geometria está em
 * mao-forma.ts.
 *
 * Duas camadas com o mesmo viewBox:
 *  - .selo-tracos: só o contorno, em luz quente, que se desenha sozinho;
 *  - .selo-tinta: a mão pintada, que acende de baixo para cima.
 */

import type { CSSProperties } from "react";
import {
  ANELAR,
  CRUZAMENTO,
  DOBRA,
  DORSO,
  ENTALHE,
  INDICADOR,
  MANGA,
  MEDIO,
  MINIMO,
  MOLDE,
  PONTA,
  type Parte,
} from "./mao-forma";

const PELE = "#ead9d0";
const SOMBRA = "#6f5b6d";
const FUNDA = "#463847";
const LUZ = "#fbf2ec";
const TRACO = "#251c28";
const UNHA = "#f4e6df";
const UNHA_LUZ = "#fffaf6";
const MANGA_COR = "#1f2531";
const MANGA_FORRO = "#0b0c12";
const MANGA_PUNHO = "#283040";
const MANGA_BORDA = "#5a6680";
const MANGA_DOBRA = "#12151d";

/* de trás para a frente: o médio cobre o indicador; o anelar dobrado cobre a base do médio e o mínimo */
const PARTES: [string, Parte][] = [
  ["dorso", DORSO],
  ["indicador", INDICADOR],
  ["ponta", PONTA],
  ["minimo", MINIMO],
  ["medio", MEDIO],
  ["anelar", ANELAR],
  ["dobra", DOBRA],
];

function PintaParte({ id, p }: { id: string; p: Parte }) {
  return (
    <g>
      <path d={p.corpo} fill={PELE} />
      <g clipPath={`url(#selo-c-${id})`}>
        {p.sombras.map((d) => (
          <path key={d} d={d} fill={SOMBRA} />
        ))}
        {p.fundas.map((d) => (
          <path key={d} d={d} fill={FUNDA} />
        ))}
        {p.luzes.map((d) => (
          <path key={d} d={d} fill={LUZ} />
        ))}
      </g>
      {p.unha ? <path d={p.unha} fill={UNHA} stroke={TRACO} strokeWidth={0.9} strokeLinejoin="round" /> : null}
      {p.unhaLuz ? <path d={p.unhaLuz} fill={UNHA_LUZ} /> : null}
      {p.vincos.map((d) => (
        <path key={d} d={d} fill={TRACO} />
      ))}
      <path
        d={p.contorno}
        fill="none"
        stroke={TRACO}
        strokeWidth={1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {p.peso.map((d) => (
        <path key={d} d={d} fill={TRACO} />
      ))}
    </g>
  );
}

function Tracos() {
  return (
    <svg className="selo-camada selo-tracos" viewBox="0 0 600 900" aria-hidden="true" focusable="false">
      <g transform={MOLDE}>
        {PARTES.map(([id, p]) => (
          <path key={id} d={p.contorno} pathLength={1} />
        ))}
        <path d={MANGA.borda} pathLength={1} />
      </g>
    </svg>
  );
}

function Tinta() {
  return (
    <svg className="selo-camada" viewBox="0 0 600 900" aria-hidden="true" focusable="false">
      <defs>
        {PARTES.map(([id, p]) => (
          <clipPath key={id} id={`selo-c-${id}`}>
            <path d={p.corpo} />
          </clipPath>
        ))}
        <clipPath id="selo-c-mao">
          {PARTES.map(([id, p]) => (
            <path key={id} d={p.corpo} />
          ))}
        </clipPath>
        {/* as brasas esquentam a mão por baixo e pela direita */}
        <linearGradient id="selo-g-calor" x1="1" y1="1" x2="0.4" y2="0.3">
          <stop offset="0" stopColor="#ff8a4a" stopOpacity="0.3" />
          <stop offset="0.6" stopColor="#ff8a4a" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform={MOLDE}>
        {/* o fundo da manga e o forro, que aparece dos dois lados do pulso */}
        <path d={MANGA.corpo} fill={MANGA_COR} />
        <path d={MANGA.boca} fill={MANGA_FORRO} />

        {PARTES.map(([id, p]) => (
          <PintaParte key={id} id={id} p={p} />
        ))}
        <path d={ENTALHE} fill={TRACO} />

        <g clipPath="url(#selo-c-mao)">
          <rect x="100" y="110" width="290" height="540" fill="url(#selo-g-calor)" className="selo-calor" />
        </g>

        {/* o punho dobrado vem por cima do pulso */}
        <path d={MANGA.punho} fill={MANGA_PUNHO} />
        {MANGA.dobras.map((d) => (
          <path key={d} d={d} fill="none" stroke={MANGA_DOBRA} strokeWidth={1.6} strokeLinecap="round" />
        ))}
        <path d={MANGA.borda} fill="none" stroke={MANGA_BORDA} strokeWidth={1.8} strokeLinecap="round" />
        <path d={MANGA.luz} fill="none" stroke="#7a4a3e" strokeWidth={2} strokeLinecap="round" opacity={0.8} />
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
