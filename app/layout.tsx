import type { Metadata, Viewport } from "next";
import { Noto_Serif_Display, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/** títulos: serifa de alto contraste, condensada como letreiro de mangá */
const display = Noto_Serif_Display({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fonte-display",
  display: "swap",
});

/** texto: a mesma Archivo da iPEX */
const texto = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fonte-texto",
  display: "swap",
});

/** dados: arquivo, código, pilha */
const dados = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--fonte-dados",
  display: "swap",
});

export const metadata: Metadata = {
  title: "João Pedro M. Medeiros",
  description:
    "Automação de dados fiscais e agentes de IA. Python, Next.js e sistemas onde o limite é escrito em código. Fundador da iPEX, em abertura.",
  openGraph: {
    title: "João Pedro M. Medeiros",
    description:
      "Automação de dados fiscais e agentes de IA. Python, Next.js e sistemas onde o limite é escrito em código. Fundador da iPEX, em abertura.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05050a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable} ${dados.variable}`}>
      <body>{children}</body>
    </html>
  );
}
