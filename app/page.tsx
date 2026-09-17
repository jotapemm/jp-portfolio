import Marca from "@/components/Marca";
import Prosa from "@/components/Prosa";
import Secao from "@/components/Secao";
import Serrilha from "@/components/Serrilha";
import { contato, metodo, projetos, tambem } from "@/content/projetos";

const PILHA = [
  "Python · FastAPI",
  "Next.js · TypeScript",
  "Agentes de IA, nuvem e local",
  "SPED · EFD · PIS/COFINS",
  "Hardware",
];

export default function Home() {
  return (
    <main>
      <Secao como="header" style={{ padding: "26px var(--margem-dir) 22px var(--margem-esq)", borderBottom: "1px solid var(--tinta)" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <span className="dados" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.22em" }}>
            J.P.M.
          </span>
          <nav style={{ display: "flex", gap: 32, alignItems: "baseline" }}>
            <span className="nav-secoes">
              <a className="rotulo" href="#trabalho" style={{ borderBottom: "none" }}>TRABALHO</a>
              <a className="rotulo" href="#metodo" style={{ borderBottom: "none" }}>COMO EU TRABALHO</a>
              <a className="rotulo" href="#contato" style={{ borderBottom: "none" }}>CONTATO</a>
            </span>
            <a className="rotulo" href={contato.github} style={{ borderBottom: "none", color: "var(--tinta)" }}>
              GITHUB ↗
            </a>
          </nav>
        </div>
      </Secao>

      {/* ---------------------------------------------- HERO */}
      <Secao style={{ display: "flex", flexDirection: "column", gap: 52 }}>
        <p className="rotulo">{contato.cidade.toUpperCase()} · ABERTO A PROPOSTAS</p>
        <h1 className="titulo-pagina">
          João Pedro
          <br />
          M. Medeiros
        </h1>
        <div className="linha-hero">
          <p
            className="prosa"
            style={{ width: 592, maxWidth: "100%", fontSize: "clamp(19px, 2vw, 25px)", fontWeight: 350, lineHeight: 1.46 }}
          >
            Faço automação de dados fiscais e agentes de IA para um escritório de recuperação
            tributária. É um lugar onde errar custa dinheiro de verdade — então todo passo é
            testado, e todo passo fica registrado.
          </p>
          <ul
            className="dados"
            style={{ margin: "8px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 9, fontSize: 12, color: "var(--fraca)" }}
          >
            {PILHA.map((linha) => (
              <li key={linha}>{linha}</li>
            ))}
          </ul>
        </div>
      </Secao>

      {/* ------------------------------------- A LINHA DO ARQUIVO */}
      <Secao fundo="escura" style={{ display: "flex", flexDirection: "column", gap: 34, overflow: "hidden" }}>
        <p className="rotulo">UMA LINHA DE UM ARQUIVO QUE EU LEIO TODO DIA</p>
        <p className="dados" style={{ margin: 0, fontSize: "clamp(15px, 1.7vw, 21px)", whiteSpace: "nowrap" }}>
          <Marca traco="curto" clara>
            |M200|
          </Marca>
          0000001250,00|0,00|0,00|0,00|0000001250,00|0,00|
        </p>
        <Prosa style={{ maxWidth: 660 }}>
          {"M200 é a consolidação do PIS do mês. Um arquivo EFD tem centenas de milhares de linhas como essa, e a diferença entre pagar certo e pagar a mais está em algumas poucas. Meu trabalho é escrever o código que acha essas poucas — e provar, três meses depois, qual achou o quê."}
        </Prosa>
        <p className="rotulo" style={{ fontSize: 10.5, lineHeight: 1.6 }}>
          VALORES ILUSTRATIVOS. NENHUM DADO DE CLIENTE APARECE NESTE SITE.
        </p>
      </Secao>

      {/* ---------------------------------------------- TRABALHO */}
      <Secao id="trabalho" style={{ paddingBottom: 12, display: "flex", flexDirection: "column", gap: 26 }}>
        <Serrilha />
        <p className="rotulo" style={{ marginTop: 16 }}>TRABALHO SELECIONADO</p>
        <h2 className="titulo-secao" style={{ maxWidth: 840 }}>
          Três coisas que eu construí — e ainda mantenho.
        </h2>
      </Secao>

      {projetos.map((projeto) => (
        <Secao key={projeto.slug} como="article" fundo={projeto.fundo} style={{ paddingTop: 72, paddingBottom: 76, display: "flex", flexDirection: "column", gap: 30 }}>
          <p className="rotulo">{projeto.etiquetas.join(" · ").toUpperCase()}</p>

          <div style={{ display: "flex", alignItems: "baseline", gap: 28, flexWrap: "wrap" }}>
            <h3 className="titulo-projeto">{projeto.titulo}</h3>
            <p
              className="prosa"
              style={{ fontStyle: "italic", fontSize: "clamp(18px, 1.8vw, 22px)", fontWeight: 350, color: "#3a423f" }}
            >
              {projeto.resumo}
            </p>
          </div>

          <div className="linha-projeto">
            <div style={{ width: "var(--coluna)", maxWidth: "100%", display: "flex", flexDirection: "column", gap: 22 }}>
              <p className="frase-marcada">
                <Marca traco={projeto.traco}>{projeto.marca}</Marca>
              </p>

              {projeto.paragrafos?.map((paragrafo) => (
                <Prosa key={paragrafo.slice(0, 24)}>{paragrafo}</Prosa>
              ))}

              {projeto.blocos?.map((bloco) => (
                <div key={bloco.rotulo} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <p className="rotulo" style={{ fontSize: 10.5 }}>{bloco.rotulo}</p>
                  <Prosa>{bloco.texto}</Prosa>
                </div>
              ))}

              <div style={{ display: "flex", gap: 28, flexWrap: "wrap" }}>
                {projeto.caso ? <a className="acao" href={projeto.caso}>LER O CASO INTEIRO →</a> : null}
                {projeto.repo ? <a className="acao" href={projeto.repo}>VER NO GITHUB ↗</a> : null}
              </div>
            </div>

            <div style={{ flexGrow: 1, minWidth: 240, display: "flex", flexDirection: "column", gap: 20, paddingTop: 6, borderTop: "1px solid var(--tinta)" }}>
              {projeto.numeros?.map((numero) => (
                <div key={numero.rotulo} style={{ display: "flex", flexDirection: "column", paddingTop: 14 }}>
                  <span className="dados" style={{ fontSize: 40, fontWeight: 400, letterSpacing: "-0.04em" }}>
                    {numero.valor}
                  </span>
                  <span className="rotulo" style={{ fontSize: 11, lineHeight: 1.5, whiteSpace: "pre-line" }}>
                    {numero.rotulo}
                  </span>
                </div>
              ))}

              {projeto.nota ? (
                <>
                  <p className="dados" style={{ margin: "14px 0 0", fontSize: 11, lineHeight: 1.75, color: "#3a423f" }}>
                    {projeto.nota}
                  </p>
                  <p className="rotulo">SEM REPOSITÓRIO PÚBLICO</p>
                </>
              ) : null}
            </div>
          </div>
        </Secao>
      ))}

      {/* ---------------------------------------------- TAMBÉM */}
      <Secao fundo="banda" style={{ paddingTop: 56, paddingBottom: 58, display: "flex", flexDirection: "column", gap: 22 }}>
        <p className="rotulo">TAMBÉM</p>
        <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {tambem.map((item, i) => (
            <li
              key={item.titulo}
              style={{
                display: "flex",
                gap: 32,
                alignItems: "baseline",
                flexWrap: "wrap",
                padding: "15px 0",
                borderTop: "1px solid var(--furo-banda)",
                borderBottom: i === tambem.length - 1 ? "1px solid var(--furo-banda)" : undefined,
              }}
            >
              <span style={{ width: 210, flexShrink: 0, fontSize: 21, fontWeight: 600, letterSpacing: "-0.01em" }}>
                {item.titulo}
              </span>
              <span className="prosa" style={{ fontSize: 18 }}>{item.texto}</span>
            </li>
          ))}
        </ul>
      </Secao>

      {/* ---------------------------------------------- MÉTODO */}
      <Secao id="metodo" style={{ display: "flex", flexDirection: "column", gap: 46 }}>
        <h2 className="titulo-secao">Como eu trabalho</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 44 }}>
          {metodo.map((item) => (
            <div key={item.titulo} style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 18, borderTop: "1px solid var(--tinta)" }}>
              <h3 style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: "-0.018em" }}>{item.titulo}</h3>
              <Prosa style={{ fontSize: 17.5 }}>{item.texto}</Prosa>
            </div>
          ))}
        </div>
      </Secao>

      {/* ---------------------------------------------- CONTATO */}
      <Secao como="footer" id="contato" style={{ paddingTop: 0, paddingBottom: 44, display: "flex", flexDirection: "column" }}>
        <Serrilha />
        <p className="dados" style={{ margin: "18px 0 0", fontSize: 12, letterSpacing: "0.14em", color: "var(--fraca)" }}>
          |9999|&nbsp;&nbsp;FIM DO ARQUIVO
        </p>

        <h2 className="titulo-secao" style={{ margin: "52px 0 0", maxWidth: 900 }}>
          Se tu tem um processo que ainda roda na mão, me chama.
        </h2>

        <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 14, borderTop: "1px solid var(--tinta)" }}>
            <p className="rotulo" style={{ fontSize: 10.5 }}>E-MAIL</p>
            <a href={`mailto:${contato.email}`} style={{ fontSize: 22, fontWeight: 500, alignSelf: "flex-start" }}>
              {contato.email}
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 14, borderTop: "1px solid var(--tinta)" }}>
            <p className="rotulo" style={{ fontSize: 10.5 }}>CÓDIGO</p>
            <a href={contato.github} style={{ fontSize: 22, fontWeight: 500, alignSelf: "flex-start" }}>
              github.com/jotapemm
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 14, borderTop: "1px solid var(--tinta)" }}>
            <p className="rotulo" style={{ fontSize: 10.5 }}>ONDE</p>
            <span style={{ fontSize: 22, fontWeight: 500 }}>{contato.cidade}</span>
            <span className="rotulo" style={{ fontSize: 11.5 }}>{contato.linkedin}</span>
          </div>
        </div>

        <div
          className="rotulo"
          style={{ marginTop: 72, paddingTop: 18, borderTop: "1px solid var(--furo)", display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap", fontSize: 10.5 }}
        >
          <span>ESTE SITE É UM DOS PROJETOS — CÓDIGO EM GITHUB.COM/JOTAPEMM/JP-PORTFOLIO</span>
          <span>2026</span>
        </div>
      </Secao>
    </main>
  );
}
