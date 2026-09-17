import type { Metadata } from "next";
import { Familjen_Grotesk, Newsreader, Azeret_Mono } from "next/font/google";
import "./globals.css";

const display = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--fonte-display",
  display: "swap",
});

const texto = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--fonte-texto",
  display: "swap",
});

const dados = Azeret_Mono({
  subsets: ["latin"],
  variable: "--fonte-dados",
  display: "swap",
});

export const metadata: Metadata = {
  title: "João Pedro M. Medeiros",
  description:
    "Automação de dados fiscais e agentes de IA. Python, Next.js e sistemas onde o limite é escrito em código.",
  openGraph: {
    title: "João Pedro M. Medeiros",
    description:
      "Automação de dados fiscais e agentes de IA. Python, Next.js e sistemas onde o limite é escrito em código.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable} ${dados.variable}`}>
      <body>
        {/* sem JS o marca-texto aparece pronto, em vez de sumir */}
        <noscript>
          <style>{`.marca svg { clip-path: polygon(0 0, 103% 0, 100% 100%, 0 100%) !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
