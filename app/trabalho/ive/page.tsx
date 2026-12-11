import type { Metadata } from "next";
import Link from "next/link";
import Vazio from "@/components/Vazio";
import Prosa from "@/components/Prosa";
import Seta from "@/components/Seta";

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
  { rotulo: "Rota", modelo: "POST /executar", direta: "POST /ferramentas/{nome}", mono: true },
  { rotulo: "Quando", modelo: "intenção vaga", direta: "intenção exata", mono: true },
  { rotulo: "Exemplo", modelo: "“confere os e-mails aí”", direta: "botão “Conferir coluna E-mail”", mono: false },
  { rotulo: "Custo", modelo: "tokens", direta: "zero", mono: true },
  { rotulo: "Velocidade", modelo: "segundos", direta: "instantâneo", mono: true },
];

const REPO = "https://github.com/jotapemm/project-ive";

export default function CasoIve() {
  return (
    <>
      <Vazio modo="caso" />

      <header className="caso-topo">
        <Link href="/">
          <Seta dir="esquerda" />
          Todos os projetos
        </Link>
        <Link className="monograma" href="/" aria-label="João Pedro M. Medeiros, início">
          J.P.M.
        </Link>
      </header>

      <main>
        {/* ---------------------------------------------- ABERTURA */}
        <section className="caso-abertura" aria-labelledby="caso-titulo">
          <h1 id="caso-titulo" className="caso-titulo">
            I.V.E.
          </h1>
          <div className="caso-abertura-pe">
            <p className="descricao">
              Um assistente de tarefas digitais para escritório contábil. O modelo planeja qual
              ferramenta usar; o Python, testado e sem IA dentro, executa.
            </p>
            <dl className="caso-ficha">
              <dt>Papel</dt>
              <dd>Projeto e implementação</dd>
              <dt>Estado</dt>
              <dd>Em uso, em evolução</dd>
              <dt>Período</dt>
              <dd>2025–hoje</dd>
              <dt>Pilha</dt>
              <dd>Agente de IA · Python · FastAPI · React · SQLite</dd>
              <dt>Código</dt>
              <dd>
                <a href={REPO}>
                  project-ive
                  <Seta />
                </a>
              </dd>
            </dl>
          </div>
        </section>

        {/* ---------------------------------------------- O MIOLO */}
        <section className="caso-secao" aria-labelledby="t-miolo">
          <div className="caso-folha">
            <h2 id="t-miolo" className="caso-h2">
              O miolo
            </h2>
            <div className="diagrama">
              <div className="peca">
                <b>Interface</b>
                <span>React · TypeScript</span>
              </div>
              <div className="peca">
                <b>Servidor</b>
                <span>FastAPI</span>
              </div>
              <div className="peca peca--minha">
                <b>loop · registry</b>
                <span>o que eu escrevi</span>
              </div>
              <div className="motores">
                <div className="peca">motor: nuvem</div>
                <div className="peca">motor: local</div>
              </div>
            </div>
            <Prosa>
              {"O arquivo `loop.py` não menciona Claude, Ollama nem HTTP em lugar nenhum. Ele conversa com uma interface chamada Motor. Trocar de motor não muda ferramenta, jaula, log nem tela — e é isso que prova que a inteligência é uma peça do sistema, não o sistema."}
            </Prosa>
          </div>
        </section>

        {/* ---------------------------------------------- GARANTIAS */}
        <section className="caso-secao" aria-labelledby="t-garantias">
          <div className="caso-folha">
            <h2 id="t-garantias" className="caso-h2">
              Quatro garantias{" "}
              <span className="h2-resto">que não dependem do modelo se comportar bem.</span>
            </h2>
            <ul className="garantias">
              {GARANTIAS.map((garantia) => (
                <li key={garantia.titulo}>
                  <h3>
                    {garantia.marcada ? (
                      <span className="caixa">
                        <span>{garantia.titulo}</span>
                      </span>
                    ) : (
                      garantia.titulo
                    )}
                  </h3>
                  <Prosa>{garantia.texto}</Prosa>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------- AS DUAS ROTAS */}
        <section className="caso-secao" aria-labelledby="t-rotas">
          <div className="caso-folha">
            <h2 id="t-rotas" className="caso-h2">
              Nem todo clique precisa passar por uma IA.
            </h2>
            <p className="caso-lide">Essa foi a decisão de arquitetura mais importante do projeto.</p>

            <div className="rotas-rolagem" tabIndex={0} role="region" aria-labelledby="t-rotas">
              <table className="rotas">
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="visualmente-oculto">Aspecto</span>
                    </th>
                    <th scope="col">Passa pelo modelo</th>
                    <th scope="col">Chamada direta</th>
                  </tr>
                </thead>
                <tbody>
                  {ROTAS.map((linha) => (
                    <tr key={linha.rotulo}>
                      <th scope="row">{linha.rotulo}</th>
                      <td className={linha.mono ? "mono" : undefined}>{linha.modelo}</td>
                      <td className={linha.mono ? "mono" : undefined}>{linha.direta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Prosa>
              {"Passa pelo modelo o que precisa de julgamento. O resto é chamada direta. Mandar um clique de botão pra uma IA interpretar é mais lento, mais caro, e pode errar."}
            </Prosa>
          </div>
        </section>

        {/* ---------------------------------------------- O QUE NÃO ESTÁ BOM */}
        <section className="caso-secao" aria-labelledby="t-ressalva">
          <div className="caso-folha">
            <h2 id="t-ressalva" className="caso-h2">
              O que ainda não está bom
            </h2>
            <div className="ressalva">
              <div className="ressalva-corpo">
                <h3>O motor local erra bastante.</h3>
                <Prosa>
                  {"Um modelo de 3 a 4 bilhões de parâmetros inventa nome de ferramenta, erra o schema e entra em loop. O registry barra o estrago — ferramenta que não existe não executa — mas o agente falha mais. É o preço honesto de não depender de API externa, e está escrito no README antes de qualquer elogio ao projeto."}
                </Prosa>
                <Prosa>
                  {"A chamada direta também existe no servidor e no cliente, mas os botões que a disparavam saíram da barra lateral: ocupavam a tela inteira e ninguém usava. Falta quem chame."}
                </Prosa>
              </div>
              <p className="ressalva-aparte">
                Se um projeto meu não tem uma seção assim, é porque eu ainda não olhei direito pra
                ele.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------- FIM */}
        <section className="caso-secao" aria-labelledby="t-fim">
          <div className="caso-fim">
            <h2 id="t-fim" className="caso-h2">
              Quer ver o código, ou o próximo projeto?
            </h2>
            <div className="acoes">
              <a className="acao" href={REPO}>
                Repositório
                <Seta />
              </a>
              <Link className="acao" href="/">
                Todos os projetos
                <Seta dir="esquerda" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
