"use client";

import { useEffect, useRef, useState } from "react";

/**
 * O marca-texto: o gesto de riscar a linha que importa num
 * relatório impresso. Três traços diferentes para que duas
 * marcas na mesma página nunca fiquem idênticas.
 */
const TRACOS = {
  curto: {
    viewBox: "0 0 350 48",
    principal:
      "M4,9 C58,3 118,12 186,6 C244,1 296,10 346,5 L343,41 C300,46 248,38 188,44 C120,50 58,40 7,44 Z",
    dobra: "M4,9 C34,6 62,13 86,9 L83,44 C60,47 34,41 7,44 Z",
  },
  medio: {
    viewBox: "0 0 400 48",
    principal:
      "M3,8 C62,3 130,13 206,7 C272,2 330,11 396,5 L393,42 C340,47 280,39 208,45 C132,50 62,40 6,45 Z",
    dobra: "M3,8 C38,5 70,12 98,8 L95,45 C66,48 36,42 6,45 Z",
  },
  longo: {
    viewBox: "0 0 470 48",
    principal:
      "M4,10 C70,4 150,12 240,6 C320,1 400,11 466,5 L463,41 C396,46 322,38 242,44 C152,50 70,40 7,45 Z",
    dobra: "M4,10 C40,7 74,14 104,10 L101,44 C70,47 38,42 7,45 Z",
  },
} as const;

type Traco = keyof typeof TRACOS;

type Props = {
  children: React.ReactNode;
  /** comprimento do traço — escolha pelo tamanho da frase */
  traco?: Traco;
  /** sobre faixa escura, onde multiply apagaria o amarelo */
  clara?: boolean;
};

export default function Marca({ children, traco = "medio", clara = false }: Props) {
  const alvo = useRef<HTMLSpanElement>(null);
  const [vista, setVista] = useState(false);
  const { viewBox, principal, dobra } = TRACOS[traco];

  useEffect(() => {
    const elemento = alvo.current;
    if (!elemento) return;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        setVista(true);
        observador.disconnect(); // risca uma vez só, não repete na volta
      },
      { threshold: 0.6 },
    );

    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  const classes = ["marca", clara && "marca--clara", vista && "marca--vista"]
    .filter(Boolean)
    .join(" ");

  return (
    <span ref={alvo} className={classes}>
      <svg viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={principal} fill="var(--marca)" />
        <path d={dobra} fill="var(--marca-tinta)" opacity="0.5" />
      </svg>
      <span>{children}</span>
    </span>
  );
}
