import type { Metadata } from "next";
import Marca from "@/components/Marca";
import Prosa from "@/components/Prosa";
import Secao from "@/components/Secao";
import Serrilha from "@/components/Serrilha";

export const metadata: Metadata = {
  title: "I.V.E. — João Pedro M. Medeiros",
  description:
    "Um agente com ferramentas para escritório contábil: o modelo planeja, o Python executa. Quatro garantias que não dependem do modelo se comportar bem.",
};

const GARANTIAS = [
  {
    titulo: "O cardápio é o limite.",
    marcada: true,
    texto:
      "Não existe `enviar_email` em `ive/tools/`, então é fisicamente impossível o agente enviar e-mail. Não importa o que ele alucine, o que o prompt peça, ou o que esteja escrito dentro de um PDF que ele acabou de ler.",
  },
  {
    titulo: "A jaula de caminhos.",
    marcada: false,
    texto:
      "O modelo escolhe strings, e string vira caminho de arquivo. Tudo que toca disco passa por `caminho_seguro()`: bloqueia `../`, caminho absoluto, symlink pra fora e extensão não permitida. O agente só enxerga uma pasta.",
  },
  {
    titulo: "Sem memória, com log.",
    marcada: false,
    texto:
      "O contexto vive dentro de uma execução e morre no fim: mesma entrada, mesmo comportamento, sempre. Mas tudo vai pra um SQLite — quem rodou, quando, qual ferramenta, qual resultado. Isso não é memória da IA, é auditoria.",
  },
  {
    titulo: "O cérebro é trocável.",
    marcada: false,
    texto:
      "Uma variável de ambiente troca nuvem por modelo local rodando na própria máquina. Nada mais muda. Para dados de cliente que não podem sair do escritório, isso deixa de ser detalhe técnico e vira requisito.",
  },
];

const ROTAS = [
  { rotulo: "ROTA", modelo: "POST /executar", direta: "POST /ferramentas/{nome}", mono: true },
  { rotulo: "QUANDO", modelo: "intenção vaga", direta: "intenção exata", mono: true },
  { rotulo: "EXEMPLO", modelo: "“confere os e-mails aí”", direta: "botão “Conferir coluna E-mail”", mono: false },
  { rotulo: "CUSTO", modelo: "tokens", direta: "zero", mono: true },
  { rotulo: "VELOCIDADE", modelo: "segundos", direta: "instantâneo", mono: true },
];

const celula = (mono: boolean): React.CSSProperties =>
  mono
    ? { fontFamily: "var(--fonte-dados), ui-monospace, monospace", fontSize: 14, fontWeight: 300 }
    : { fontFamily: "var(--fonte-texto), Georgia, serif", fontSize: 18, fontStyle: "italic" };

const CAIXA: React.CSSProperties = {
  padding: "22px 20px",
  border: "1px solid var(--furo-escuro)",
  display: "flex",
  flexDirection: "column",
  gap: 7,
  minWidth: 160,
  flexGrow: 1,
};

export default function CasoIve() {
  return (
    <main>
      <Secao como="header" style={{ padding: "26px var(--margem-dir) 22px var(--margem-esq)", borderBottom: "1px solid var(--tinta)" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24 }}>
          <a className="rotulo" href="/" style={{ borderBottom: "none" }}>← TODOS OS PROJETOS</a>
          <span className="dados" style={{ fontSize: 13, fontWeight: 500, letterSpacing: "0.22em" }}>J.P.M.</span>
        </div>
      </Secao>

      {/* ---------------------------------------------- ABERTURA */}
      <Secao style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <p className="rotulo">AGENTE DE IA · PYTHON · FASTAPI · REACT · SQLITE · 2025–HOJE</p>
        <h1 className="titulo-pagina" style={{ fontSize: "clamp(56px, 9vw, 116px)" }}>I.V.E.</h1>
        <div className="linha-hero">
          <p
            className="prosa"
            style={{ width: 592, maxWidth: "100%", fontSize: "clamp(19px, 2vw, 25px)", fontWeight: 350, lineHeight: 1.46 }}
          >
            Um assistente de tarefas digitais para escritório contábil. O modelo planeja qual
            ferramenta usar; o Python, testado e sem IA dentro, executa.
          </p>
          <dl
            className="dados"
            style={{ margin: 0, display: "grid", gridTemplateColumns: "96px 1fr", gap: "10px 16px", fontSize: 11.5, lineHeight: 1.5 }}
          >
            <dt style={{ color: "var(--fraca)", letterSpacing: "0.12em" }}>PAPEL</dt>
            <dd style={{ margin: 0 }}>Projeto e implementação</dd>
            <dt style={{ color: "var(--fraca)", letterSpacing: "0.12em" }}>ESTADO</dt>
            <dd style={{ margin: 0 }}>Em uso, em evolução</dd>
            <dt style={{ color: "var(--fraca)", letterSpacing: "0.12em" }}>CÓDIGO</dt>
            <dd style={{ margin: 0 }}>
              <a href="https://github.com/jotapemm/project-ive">project-ive</a>
            </dd>
          </dl>
        </div>
      </Secao>

      {/* ---------------------------------------------- O MIOLO */}
      <Secao fundo="escura" style={{ display: "flex", flexDirection: "column", gap: 38 }}>
        <p className="rotulo">O MIOLO</p>
        <div className="dados" style={{ display: "flex", alignItems: "stretch", gap: 16, flexWrap: "wrap" }}>
          <div style={CAIXA}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Interface</span>
            <span style={{ fontSize: 11, color: "var(--fraca-escura)" }}>React · TypeScript</span>
          </div>
          <div style={CAIXA}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Servidor</span>
            <span style={{ fontSize: 11, color: "var(--fraca-escura)" }}>FastAPI</span>
          </div>
          <div style={{ ...CAIXA, border: "1px solid var(--papel)" }}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>loop · registry</span>
            <span style={{ fontSize: 11, color: "var(--fraca-escura)" }}>o que eu escrevi</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, flexGrow: 1, minWidth: 160 }}>
            <div style={{ padding: "13px 18px", border: "1px solid var(--furo-escuro)", fontSize: 13 }}>motor: nuvem</div>
            <div style={{ padding: "13px 18px", border: "1px solid var(--furo-escuro)", fontSize: 13 }}>motor: local</div>
          </div>
        </div>
        <Prosa style={{ maxWidth: 700 }}>
          {"O arquivo `loop.py` não menciona Claude, Ollama nem HTTP em lugar nenhum. Ele conversa com uma interface chamada Motor. Trocar de motor não muda ferramenta, jaula, log nem tela — e é isso que prova que a inteligência é uma peça do sistema, não o sistema."}
        </Prosa>
      </Secao>

      {/* ---------------------------------------------- GARANTIAS */}
      <Secao style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26, flexWrap: "wrap" }}>
          <h2 className="titulo-secao" style={{ fontSize: "clamp(34px, 4.2vw, 52px)" }}>Quatro garantias</h2>
          <p className="prosa" style={{ fontStyle: "italic", fontSize: 21, color: "#3a423f" }}>
            que não dependem do modelo se comportar bem.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "40px 56px" }}>
          {GARANTIAS.map((garantia) => (
            <div key={garantia.titulo} style={{ display: "flex", flexDirection: "column", gap: 11, paddingTop: 18, borderTop: "1px solid var(--tinta)" }}>
              <h3 style={{ margin: 0, fontSize: 27, fontWeight: 600, letterSpacing: "-0.018em" }}>
                {garantia.marcada ? <Marca traco="curto">{garantia.titulo}</Marca> : garantia.titulo}
              </h3>
              <Prosa style={{ fontSize: 18 }}>{garantia.texto}</Prosa>
            </div>
          ))}
        </div>
      </Secao>

      {/* ---------------------------------------------- AS DUAS ROTAS */}
      <Secao fundo="banda" style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <p className="rotulo">A DECISÃO DE ARQUITETURA MAIS IMPORTANTE</p>
        <h2 className="titulo-secao" style={{ maxWidth: 820, fontSize: "clamp(32px, 3.7vw, 46px)" }}>
          Nem todo clique precisa passar por uma IA.
        </h2>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", minWidth: 640, borderCollapse: "collapse", marginTop: 8, textAlign: "left" }}>
            <thead>
              <tr>
                <th style={{ width: 190, padding: "0 24px 12px 0" }}>
                  <span className="rotulo" style={{ fontSize: 10.5 }} />
                </th>
                <th className="rotulo" style={{ padding: "0 24px 12px 0", fontSize: 10.5, fontWeight: 400 }}>
                  PASSA PELO MODELO
                </th>
                <th className="rotulo" style={{ padding: "0 0 12px", fontSize: 10.5, fontWeight: 400 }}>
                  CHAMADA DIRETA
                </th>
              </tr>
            </thead>
            <tbody>
              {ROTAS.map((linha) => (
                <tr key={linha.rotulo}>
                  <th
                    scope="row"
                    className="rotulo"
                    style={{ padding: "15px 24px 15px 0", borderTop: "1px solid var(--furo-banda)", fontSize: 11, fontWeight: 400, verticalAlign: "top" }}
                  >
                    {linha.rotulo}
                  </th>
                  <td style={{ ...celula(linha.mono), padding: "15px 24px 15px 0", borderTop: "1px solid var(--furo-banda)", verticalAlign: "top" }}>
                    {linha.modelo}
                  </td>
                  <td style={{ ...celula(linha.mono), padding: "15px 0", borderTop: "1px solid var(--furo-banda)", verticalAlign: "top" }}>
                    {linha.direta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Prosa style={{ maxWidth: 700, marginTop: 6 }}>
          {"Passa pelo modelo o que precisa de julgamento. O resto é chamada direta. Mandar um clique de botão pra uma IA interpretar é mais lento, mais caro, e pode errar."}
        </Prosa>
      </Secao>

      {/* ---------------------------------------------- O QUE NÃO ESTÁ BOM */}
      <Secao style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <Serrilha style={{ marginBottom: 14 }} />
        <p className="rotulo">O QUE AINDA NÃO ESTÁ BOM</p>
        <div className="linha-projeto">
          <div style={{ width: "var(--coluna)", maxWidth: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
            <h2 className="titulo-secao" style={{ fontSize: "clamp(32px, 3.7vw, 46px)" }}>
              O motor local erra bastante.
            </h2>
            <Prosa>
              {"Um modelo de 3 a 4 bilhões de parâmetros inventa nome de ferramenta, erra o schema e entra em loop. O registry barra o estrago — ferramenta que não existe não executa — mas o agente falha mais. É o preço honesto de não depender de API externa, e está escrito no README antes de qualquer elogio ao projeto."}
            </Prosa>
            <Prosa>
              {"A chamada direta também existe no servidor e no cliente, mas os botões que a disparavam saíram da barra lateral: ocupavam a tela inteira e ninguém usava. Falta quem chame."}
            </Prosa>
          </div>
          <div style={{ flexGrow: 1, minWidth: 240, paddingTop: 6, borderTop: "1px solid var(--tinta)" }}>
            <p className="dados" style={{ margin: "16px 0 0", fontSize: 11, lineHeight: 1.8, color: "#3a423f" }}>
              Se um projeto meu não tem uma seção assim, é porque eu ainda não olhei direito pra ele.
            </p>
          </div>
        </div>
      </Secao>

      {/* ---------------------------------------------- RODAPÉ */}
      <Secao como="footer" fundo="banda" style={{ paddingTop: 56, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 36 }}>
        <p className="dados" style={{ margin: 0, fontSize: 12, letterSpacing: "0.14em", color: "var(--fraca)" }}>
          |9999|&nbsp;&nbsp;FIM DO ARQUIVO
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 48, flexWrap: "wrap" }}>
          <h2 className="titulo-secao" style={{ maxWidth: 700, fontSize: "clamp(30px, 3.4vw, 42px)" }}>
            Quer ver o código, ou o próximo projeto?
          </h2>
          <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
            <a className="acao" href="https://github.com/jotapemm/project-ive">REPOSITÓRIO ↗</a>
            <a className="acao" href="/">TODOS OS PROJETOS ←</a>
          </div>
        </div>
      </Secao>
    </main>
  );
}
