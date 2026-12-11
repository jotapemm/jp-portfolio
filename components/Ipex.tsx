/**
 * A iPEX como o MARCA.md dela pede: o "i" desenhado, com pingo quadrado,
 * PEX em maiúsculas e o ponto final quadrado. O roxo mora só nos dois
 * quadrados. Todo o resto é branco sobre preto.
 */
export function MarcaIpex() {
  return (
    <span className="ipex" role="img" aria-label="iPEX.">
      <span className="ipex-i" aria-hidden="true" />
      <span className="ipex-pex" aria-hidden="true">
        PEX
      </span>
      <span className="ipex-ponto" aria-hidden="true" />
    </span>
  );
}

/** "Tudo gira em torno da automação": o núcleo, as duas órbitas e a IA que atravessa. */
export function Orbitas() {
  return (
    <svg
      className="orbitas"
      viewBox="0 0 520 300"
      role="img"
      aria-label="Automação no núcleo, sistemas web na primeira órbita, apps na segunda, e a inteligência artificial atravessando tudo."
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(-12 260 150)">
        <ellipse cx="260" cy="150" rx="118" ry="42" />
        <ellipse cx="260" cy="150" rx="222" ry="84" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="2" />
      </g>
      <path d="M 70 272 L 450 30" stroke="currentColor" strokeWidth="1.2" strokeDasharray="7 6" />
      <rect x="254" y="144" width="12" height="12" fill="currentColor" />
      <g className="orbitas-rotulos">
        <text x="276" y="176">AUTOMAÇÃO · O NÚCLEO</text>
        <text x="352" y="104">SISTEMAS WEB</text>
        <text x="40" y="214">APPS</text>
        <text x="370" y="22">IA ATRAVESSA TUDO</text>
      </g>
    </svg>
  );
}
