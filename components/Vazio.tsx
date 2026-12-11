"use client";

import { useEffect, useRef } from "react";
import { palpebras } from "./olho-forma";
import { criarMotor, type Quadro } from "./vazio-gl";

/**
 * O fio da página. Lê a rolagem, suaviza, e distribui o progresso:
 * variáveis CSS para a mão e os olhos, as pálpebras no SVG, uniformes para o WebGL.
 *
 * Segurar o clique (ou a barra de espaço) toca a abertura sozinha,
 * sem legenda. Um toque curto no espaço continua rolando como sempre.
 */

type Modo = "inicio" | "caso";

const limitar = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const trecho = (s: number, a: number, b: number) => limitar((s - a) / (b - a));
const suave = (t: number) => t * t * (3 - 2 * t);
const saida = (t: number) => 1 - Math.pow(1 - t, 3);

const INTERATIVO =
  "a, button, input, textarea, select, summary, label, [contenteditable], [role='button']";

export default function Vazio({ modo = "inicio" }: { modo?: Modo }) {
  const telaRef = useRef<HTMLCanvasElement>(null);
  const anelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = telaRef.current;
    if (!canvas) return;
    const raiz = document.documentElement;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grosso = window.matchMedia("(pointer: coarse)").matches;
    const leve =
      grosso ||
      Math.min(window.innerWidth, window.innerHeight) < 560 ||
      (navigator.hardwareConcurrency || 8) <= 4;

    let ativo = true;
    const motor = criarMotor(canvas, {
      leve,
      aoPerder: () => {
        ativo = false;
        raiz.classList.remove("com-gl", "vivo");
        raiz.classList.add("sem-gl");
      },
    });
    if (!motor) {
      raiz.classList.add("sem-gl");
      return;
    }
    raiz.classList.add("com-gl");
    const movimento = !reduzir;
    const inicio = modo === "inicio";
    if (movimento && inicio) raiz.classList.add("vivo");

    const palco = document.querySelector<HTMLElement>(".palco-fixo");
    const trilho = document.querySelector<HTMLElement>(".palco-trilho");
    const trabalho = document.getElementById("trabalho");
    const contato = document.getElementById("contato");
    const anel = anelRef.current;
    const abrirOlhos = palco && movimento && inicio ? palpebras(palco) : null;

    const m = { inicio: 0, fimPalco: 1, quedaIni: 0, quedaFim: 1, horIni: 1e9, horFim: 1e9 + 1 };
    const medir = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (trilho) {
        const r = trilho.getBoundingClientRect();
        const topo = r.top + y;
        m.inicio = topo - vh * 0.55;
        m.fimPalco = Math.max(m.inicio + 1, topo + r.height - vh);
      }
      if (trabalho) m.quedaIni = trabalho.getBoundingClientRect().top + y - vh;
      if (contato) {
        const c = contato.getBoundingClientRect().top + y;
        m.quedaFim = Math.max(m.quedaIni + 1, c - vh * 0.35);
        m.horIni = c - vh * 0.95;
        m.horFim = c - vh * 0.3;
      }
      motor.redimensionar();
    };
    medir();

    // variáveis CSS: só escreve quando muda, para não recalcular estilo à toa
    const escritos = new Map<string, number>();
    const por = (el: HTMLElement, nome: string, valor: number) => {
      const chave = (el.className || "x") + nome;
      const antes = escritos.get(chave);
      if (antes !== undefined && Math.abs(antes - valor) < 0.0005) return;
      escritos.set(chave, valor);
      el.style.setProperty(nome, valor.toFixed(4));
    };

    // ---------------------------------------------- segurar
    let segurando = false;
    let vel = 0;
    let resto = 0;
    const podeSegurar = () => inicio && movimento && window.scrollY < m.fimPalco - 2;
    const iniciarSegurar = () => {
      if (!podeSegurar()) return;
      segurando = true;
      raiz.classList.add("segurando");
      window.getSelection()?.removeAllRanges();
    };
    const pararSegurar = () => {
      segurando = false;
      raiz.classList.remove("segurando");
    };

    const ponteiro = { x: window.innerWidth / 2, y: window.innerHeight / 2, ativo: 0 };
    const alvo = { x: ponteiro.x, y: ponteiro.y, ativo: 0 };
    let pressao: { x: number; y: number } | null = null;
    let espera = 0;

    const aoPressionar = (e: PointerEvent) => {
      alvo.x = e.clientX;
      alvo.y = e.clientY;
      if (e.pointerType === "touch") {
        alvo.ativo = 1;
        return;
      }
      if (e.button !== 0) return;
      const el = e.target as Element | null;
      if (el?.closest?.(INTERATIVO)) return;
      pressao = { x: e.clientX, y: e.clientY };
      window.clearTimeout(espera);
      espera = window.setTimeout(() => {
        if (pressao) iniciarSegurar();
      }, 170);
    };
    const aoMover = (e: PointerEvent) => {
      alvo.x = e.clientX;
      alvo.y = e.clientY;
      if (e.pointerType !== "touch") alvo.ativo = 1;
      if (pressao && !segurando && Math.hypot(e.clientX - pressao.x, e.clientY - pressao.y) > 6) {
        pressao = null;
        window.clearTimeout(espera);
      }
    };
    const aoSoltar = (e: PointerEvent) => {
      if (e.pointerType === "touch") alvo.ativo = 0;
      pressao = null;
      window.clearTimeout(espera);
      if (segurando && !espacoAtivo) pararSegurar();
    };
    const aoSairJanela = () => {
      alvo.ativo = 0;
    };

    let espacoAtivo = false;
    let espacoT = 0;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target as Element | null;
      if (el && el !== document.body && el.closest?.(INTERATIVO)) return;
      if (!espacoAtivo && !podeSegurar()) return;
      e.preventDefault();
      if (e.repeat || espacoAtivo) return;
      espacoAtivo = true;
      espacoT = performance.now();
      iniciarSegurar();
    };
    const aoSoltarTecla = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !espacoAtivo) return;
      espacoAtivo = false;
      const curto = performance.now() - espacoT < 200;
      pararSegurar();
      if (curto) {
        // sem zerar a inércia, o próximo quadro chama scrollTo "instant" e cancela a rolagem suave
        vel = 0;
        resto = 0;
        window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
      }
    };
    const aoPerderFoco = () => {
      espacoAtivo = false;
      pressao = null;
      pararSegurar();
    };

    // ---------------------------------------------- quadro a quadro
    let raf = 0;
    let sAtual = -1;
    let qAtual = -1;
    let ultimo = performance.now();
    const origem = ultimo;

    /*
     * A abertura, em fração do trilho (s):
     *   0,00–0,26  a poeira vira brasa; a mão sobe pela esquerda, a luz contorna
     *              os dedos e a pele acende
     *   0,20–0,30  o painel dos olhos abre da fenda, com os olhos ainda fechados
     *   0,28–0,46  as pálpebras sobem aos poucos (entreaberto, pausa, arregala)
     *   0,38–0,50  a íris acende
     *   0,44–0,56  o X nasce do cruzamento dos dedos
     *   0,52–0,62  a mão cai, o painel fecha, as brasas apagam
     *   0,56–0,82  o X gira acelerando e alarga até virar céu
     *   0,79–0,86  a tinta branca explode
     *   0,87–1,00  a tinta recua e deixa o espaço; o disco do buraco negro aparece
     */
    const montar = (s: number, q: number, y: number, tempo: number): Quadro => {
      const abreX = saida(trecho(s, 0.44, 0.56));
      const giro = trecho(s, 0.56, 0.82);
      const tinta = saida(trecho(s, 0.79, 0.86));
      const sai = suave(trecho(s, 0.52, 0.62));
      return {
        tempo,
        ponteiro: { x: ponteiro.x, y: ponteiro.y, ativo: ponteiro.ativo * (1 - sai) },
        poeira: inicio ? 1 - suave(trecho(s, 0.5, 0.68)) : 1,
        puxao: inicio ? suave(trecho(s, 0, 0.6)) * 0.92 : 0,
        hachura: inicio ? 1 - suave(trecho(s, 0.2, 0.5)) : 1,
        dissolve: inicio ? suave(trecho(s, 0.1, 0.48)) : 0,
        xComp: inicio ? abreX * 1.9 : 0,
        xLarg:
          0.006 + 0.02 * suave(trecho(s, 0.48, 0.6)) + 1.6 * Math.pow(trecho(s, 0.64, 0.82), 2.4),
        xGiro: -0.12 + 0.3 * abreX + 10 * giro * giro * giro,
        tinta: inicio ? tinta : 0,
        recua: suave(trecho(s, 0.87, 0.98)),
        restos: tinta > 0 ? 1 - suave(trecho(s, 0.95, 1)) : 0,
        espacoTotal: inicio ? trecho(s, 0.8, 0.82) : 0,
        // dentro do X só aparece o céu: os riscos do disco vêm depois que a tinta cobre tudo
        disco: inicio ? suave(trecho(s, 0.8, 0.9)) : 1,
        brasa: inicio ? suave(trecho(s, 0, 0.16)) * (1 - suave(trecho(s, 0.5, 0.64))) : 0,
        queda: inicio ? q : 0,
        horizonte: inicio ? suave(trecho(y, m.horIni, m.horFim)) : 0,
      };
    };

    const quadro = (agora: number) => {
      if (!ativo) return;
      const dt = Math.min(0.1, (agora - ultimo) / 1000);
      ultimo = agora;
      const tempo = (agora - origem) / 1000 + 8;
      const y = window.scrollY;
      const vh = window.innerHeight;

      if (segurando || vel > 0) {
        vel = segurando ? Math.min(vel + dt * vh * 2.2, vh * 1.5) : Math.max(0, vel - dt * vh * 6);
        resto += vel * dt;
        const passo = Math.floor(resto);
        if (passo >= 1) {
          resto -= passo;
          const destino = Math.min(y + passo, m.fimPalco);
          window.scrollTo({ top: destino, behavior: "instant" });
          if (destino >= m.fimPalco - 1) {
            pararSegurar();
            vel = 0;
          }
        }
      }

      const sAlvo = trecho(y, m.inicio, m.fimPalco);
      const qAlvo = trecho(y, m.quedaIni, m.quedaFim);
      // primeiro quadro, ou salto por âncora: vai direto, sem passar a abertura em fast-forward
      if (sAtual < 0 || Math.abs(sAlvo - sAtual) > 0.35) sAtual = sAlvo;
      if (qAtual < 0 || Math.abs(qAlvo - qAtual) > 0.35) qAtual = qAlvo;
      sAtual += (sAlvo - sAtual) * (1 - Math.exp(-dt * 7));
      qAtual += (qAlvo - qAtual) * (1 - Math.exp(-dt * 4));
      const kp = 1 - Math.exp(-dt * 10);
      ponteiro.x += (alvo.x - ponteiro.x) * kp;
      ponteiro.y += (alvo.y - ponteiro.y) * kp;
      ponteiro.ativo += (alvo.ativo - ponteiro.ativo) * (1 - Math.exp(-dt * 4));

      const s = inicio ? sAtual : 0;
      if (palco) {
        por(palco, "--desenho", saida(trecho(s, 0.02, 0.2)));
        por(palco, "--preenche", suave(trecho(s, 0.12, 0.26)));
        por(palco, "--sobe", saida(trecho(s, 0, 0.22)));
        por(palco, "--olhos", suave(trecho(s, 0.2, 0.3)) * (1 - suave(trecho(s, 0.54, 0.62))));
        por(palco, "--iris", suave(trecho(s, 0.38, 0.5)));
        por(palco, "--sai", suave(trecho(s, 0.52, 0.62)));
      }
      abrirOlhos?.(trecho(s, 0.28, 0.46));
      if (anel) {
        anel.style.transform = `translate3d(${ponteiro.x.toFixed(1)}px, ${ponteiro.y.toFixed(1)}px, 0)`;
        por(anel, "--carga", sAtual);
      }

      motor.desenhar(montar(s, qAtual, y, tempo), dt);
      raf = requestAnimationFrame(quadro);
    };

    // sem movimento: um quadro parado a cada rolagem, nada anda sozinho
    let pedido = 0;
    const parado = () => {
      pedido = 0;
      if (!ativo) return;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const topoTrabalho = trabalho ? trabalho.getBoundingClientRect().top + y : Infinity;
      const dentro = inicio && y > topoTrabalho - vh * 0.6;
      const q = montar(0, 0.32, y, 30);
      q.ponteiro.ativo = 0;
      q.espacoTotal = dentro ? 1 : 0;
      q.disco = 1;
      q.brasa = 0;
      q.poeira = dentro ? 0 : 1;
      q.hachura = dentro ? 0 : 1;
      q.puxao = 0;
      q.dissolve = 0;
      motor.desenhar(q, 0);
    };
    const aoRolarParado = () => {
      if (!pedido) pedido = requestAnimationFrame(parado);
    };

    const aoRedimensionar = () => {
      medir();
      if (!movimento) aoRolarParado();
    };
    const observador = new ResizeObserver(aoRedimensionar);
    observador.observe(document.body);
    window.addEventListener("resize", aoRedimensionar);
    document.fonts?.ready.then(aoRedimensionar).catch(() => {});

    if (movimento) {
      window.addEventListener("pointerdown", aoPressionar);
      window.addEventListener("pointermove", aoMover, { passive: true });
      window.addEventListener("pointerup", aoSoltar);
      window.addEventListener("pointercancel", aoSoltar);
      document.documentElement.addEventListener("pointerleave", aoSairJanela);
      window.addEventListener("keydown", aoTeclar);
      window.addEventListener("keyup", aoSoltarTecla);
      window.addEventListener("blur", aoPerderFoco);
      raf = requestAnimationFrame(quadro);
    } else {
      window.addEventListener("scroll", aoRolarParado, { passive: true });
      aoRolarParado();
    }

    return () => {
      ativo = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pedido);
      window.clearTimeout(espera);
      observador.disconnect();
      window.removeEventListener("resize", aoRedimensionar);
      window.removeEventListener("pointerdown", aoPressionar);
      window.removeEventListener("pointermove", aoMover);
      window.removeEventListener("pointerup", aoSoltar);
      window.removeEventListener("pointercancel", aoSoltar);
      document.documentElement.removeEventListener("pointerleave", aoSairJanela);
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener("keyup", aoSoltarTecla);
      window.removeEventListener("blur", aoPerderFoco);
      window.removeEventListener("scroll", aoRolarParado);
      raiz.classList.remove("com-gl", "vivo", "segurando", "sem-gl");
      motor.destruir();
    };
  }, [modo]);

  return (
    <>
      <canvas ref={telaRef} className="vazio" aria-hidden="true" />
      {modo === "inicio" ? (
        <div ref={anelRef} className="anel" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="48" height="48">
            <circle className="anel-trilho" cx="24" cy="24" r="20" />
            <circle className="anel-carga" cx="24" cy="24" r="20" pathLength={1} />
          </svg>
        </div>
      ) : null}
    </>
  );
}
