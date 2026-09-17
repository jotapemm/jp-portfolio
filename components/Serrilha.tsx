/** A linha picotada da dobra. Só onde a dobra quer dizer alguma coisa. */
export default function Serrilha({ style }: { style?: React.CSSProperties }) {
  return <div className="serrilha" style={style} aria-hidden="true" />;
}
