import { Fragment } from "react";

/**
 * Parágrafo de prosa. Trechos entre `crases` viram monoespaçado,
 * que é como nome de arquivo e de função aparecem no texto.
 */
export default function Prosa({
  children,
  style,
}: {
  children: string;
  style?: React.CSSProperties;
}) {
  const pedacos = children.split("`");

  return (
    <p className="prosa" style={style}>
      {pedacos.map((pedaco, i) =>
        i % 2 === 1 ? (
          <code key={i} className="codigo">
            {pedaco}
          </code>
        ) : (
          <Fragment key={i}>{pedaco}</Fragment>
        ),
      )}
    </p>
  );
}
