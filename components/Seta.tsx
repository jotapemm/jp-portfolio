/** Seta desenhada, no mesmo traço em todo o site. */
export default function Seta({ dir = "fora" }: { dir?: "fora" | "direita" | "esquerda" }) {
  const d =
    dir === "fora"
      ? "M3 11 L11 3 M5 3 H11 V9"
      : dir === "direita"
        ? "M2 7 H12 M8 3 L12 7 L8 11"
        : "M12 7 H2 M6 3 L2 7 L6 11";
  return (
    <svg className="seta" viewBox="0 0 14 14" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
