/**
 * Uma dobra do formulário contínuo. O trilho de furos e a cor
 * da faixa vêm daqui, para que nenhuma página precise repetir
 * o CSS do papel.
 */
type Fundo = "papel" | "banda" | "escura";

type Props = {
  children: React.ReactNode;
  fundo?: Fundo;
  id?: string;
  /** usa <article> quando a seção é um projeto */
  como?: "section" | "article" | "header" | "footer";
  style?: React.CSSProperties;
};

export default function Secao({
  children,
  fundo = "papel",
  id,
  como: Tag = "section",
  style,
}: Props) {
  const variante = fundo === "papel" ? "" : ` secao--${fundo}`;

  return (
    <Tag id={id} className={`secao${variante}`} style={style}>
      {children}
    </Tag>
  );
}
