import Link from "next/link";
import Vazio from "@/components/Vazio";
import Selo from "@/components/Selo";
import Olhos from "@/components/Olhos";
import Seta from "@/components/Seta";
import Prosa from "@/components/Prosa";
import { MarcaIpex, Orbitas } from "@/components/Ipex";
import {
  contato,
  ipex,
  metodo,
  projetos,
  tambem,
  type Projeto,
} from "@/content/projetos";

const PILHA = [
  "Python · FastAPI",
  "Next.js · TypeScript",
  "Agentes de IA, nuvem e local",
  "SPED · EFD · PIS/COFINS",
  "CBS/IBS · Reforma Tributária",
  "Hardware",
];

const semProtocolo = (url: string) => url.replace(/^https?:\/\//, "");

function Painel({ projeto }: { projeto: Projeto }) {
  const id = `p-${projeto.slug}`;
  return (
    <article className="painel" aria-labelledby={id}>
      <h3 id={id} className="painel-titulo">
        {projeto.titulo}
      </h3>
      <p className="painel-resumo">{projeto.resumo}</p>

      {projeto.repo ? (
        <a className="chip" href={projeto.repo} aria-label={`Código no GitHub: ${semProtocolo(projeto.repo)}`}>
          {semProtocolo(projeto.repo)}
          <Seta />
        </a>
      ) : (
        <span className="chip">sem repositório público</span>
      )}

      <div className="painel-corpo">
        {projeto.paragrafos?.map((paragrafo) => (
          <Prosa key={paragrafo.slice(0, 32)}>{paragrafo}</Prosa>
        ))}

        {projeto.blocos ? (
          <dl className="blocos">
            {projeto.blocos.map((bloco) => (
              <div key={bloco.rotulo}>
                <dt>{bloco.rotulo}</dt>
                <dd>
                  <Prosa>{bloco.texto}</Prosa>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {projeto.trecho ? (
          <figure className="registro">
            <pre className="registro-linha" tabIndex={0} aria-label="Uma linha de um arquivo EFD">
              <span>{projeto.trecho.registro}</span>
              {projeto.trecho.resto}
            </pre>
            <figcaption>
              <Prosa>{projeto.trecho.legenda}</Prosa>
              <p className="registro-aviso">{projeto.trecho.aviso}</p>
            </figcaption>
          </figure>
        ) : null}

        {projeto.nota ? <p className="painel-nota">{projeto.nota}</p> : null}
      </div>

      {projeto.numeros ? (
        <ul className="numeros">
          {projeto.numeros.map((numero) => (
            <li key={numero.rotulo}>
              <strong>{numero.valor}</strong> {numero.rotulo}
            </li>
          ))}
        </ul>
      ) : null}

      {projeto.caso || projeto.site ? (
        <div className="acoes">
          {projeto.caso ? (
            <Link className="acao" href={projeto.caso}>
              Ler o caso inteiro
              <Seta dir="direita" />
            </Link>
          ) : null}
          {projeto.site ? (
            <a className="acao" href={projeto.site}>
              Abrir o sistema
              <Seta />
            </a>
          ) : null}
        </div>
      ) : null}

      <p className="etiquetas">{projeto.etiquetas.join(" · ")}</p>

      <p className="painel-frase">
        <span className="caixa">
          <span>{projeto.marca}</span>
        </span>
      </p>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Vazio modo="inicio" />
      <a className="pular" href="#trabalho">
        Pular a abertura
      </a>

      <header className="topo">
        <Link className="monograma" href="/" aria-label="João Pedro M. Medeiros, início">
          J.P.M.
        </Link>
        <nav aria-label="Seções">
          <ul>
            <li>
              <a href="#trabalho">Trabalho</a>
            </li>
            <li>
              <a href="#ipex">iPEX</a>
            </li>
            <li>
              <a href="#contato">Contato</a>
            </li>
            <li>
              <a href={contato.github}>
                GitHub
                <Seta />
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        {/* ---------------------------------------------- O DOMÍNIO */}
        <div className="dominio">
          <div className="palco-fixo" aria-hidden="true">
            <div className="fenda">
              <Olhos />
            </div>
            <Selo />
          </div>

          <section className="abertura" aria-labelledby="nome">
            <h1 id="nome" className="nome">
              <span>João Pedro</span> <span>M. Medeiros</span>
            </h1>
            <div className="abertura-pe">
              <p className="descricao">
                Faço automação de dados fiscais e agentes de IA para um escritório de recuperação
                tributária. É um lugar onde errar custa dinheiro de verdade — então todo passo é
                testado, e todo passo fica registrado.
              </p>
              <ul className="pilha">
                {PILHA.map((linha) => (
                  <li key={linha}>{linha}</li>
                ))}
                <li className="pilha-local">{contato.cidade} · aberto a propostas</li>
                <li>
                  <a href="#ipex">
                    Fundador da <span className="nome-proprio">iPEX</span> · em abertura
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <div className="palco-trilho" />
        </div>

        {/* ---------------------------------------------- TRABALHO */}
        <section id="trabalho" className="secao trabalho" aria-labelledby="t-trabalho">
          <div className="miolo">
            <h2 id="t-trabalho" className="titulo-caixa">
              <span className="caixa">
                <span>Aqui dentro, só coisa que roda.</span>
              </span>
            </h2>
            <p className="trabalho-sub">
              Projetos meus, com código público quando dá e com o motivo quando não dá.
            </p>

            <ul className="paineis">
              {projetos.map((projeto) => (
                <li key={projeto.slug}>
                  <Painel projeto={projeto} />
                </li>
              ))}
            </ul>

            <section className="tambem" aria-labelledby="t-tambem">
              <h3 id="t-tambem" className="tambem-titulo">
                Também
              </h3>
              <ul className="tambem-lista">
                {tambem.map((item) => (
                  <li key={item.titulo}>
                    <p className="tambem-nome">{item.titulo}</p>
                    <Prosa>{item.texto}</Prosa>
                    <p className="tambem-links">
                      {item.site ? (
                        <a href={item.site}>
                          {semProtocolo(item.site)}
                          <Seta />
                        </a>
                      ) : null}
                      {item.repo ? (
                        <a href={item.repo}>
                          {semProtocolo(item.repo).replace("github.com/", "")}
                          <Seta />
                        </a>
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </section>

        {/* ---------------------------------------------- iPEX */}
        <section id="ipex" className="secao ipex-secao" aria-labelledby="t-ipex">
          <div className="miolo">
            <div className="ipex-painel">
              <span className="chip">em abertura</span>
              <div className="ipex-cabeca">
                <h2 id="t-ipex" className="ipex-titulo">
                  <MarcaIpex />
                </h2>
                <p className="ipex-frase">{ipex.frase}</p>
              </div>

              <div className="ipex-grade">
                <div>
                  <p className="ipex-lide">{ipex.descricao}</p>
                  <p className="ipex-fundador">
                    Sou o fundador. A empresa está em abertura, e o primeiro produto já está no
                    laboratório.
                  </p>

                  <div className="ipex-lab">
                    <h3>
                      No laboratório: {ipex.laboratorio.produto}, {ipex.laboratorio.estado}.
                    </h3>
                    <p>{ipex.laboratorio.texto}</p>
                    <Link className="acao" href="/trabalho/ive">
                      Ver o I.V.E. por dentro
                      <Seta dir="direita" />
                    </Link>
                  </div>

                  <p className="ipex-ir">
                    <a className="acao" href={ipex.site}>
                      Conhecer a iPEX em {ipex.enderecoVisivel}
                      <Seta />
                    </a>
                  </p>
                </div>

                <Orbitas />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------- MÉTODO */}
        <section id="metodo" className="secao" aria-labelledby="t-metodo">
          <div className="miolo">
            <h2 id="t-metodo" className="titulo-caixa">
              <span className="caixa">
                <span>Como eu trabalho</span>
              </span>
            </h2>
            <ul className="metodo-lista">
              {metodo.map((item) => (
                <li key={item.titulo}>
                  <h3>{item.titulo}</h3>
                  <Prosa>{item.texto}</Prosa>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------- CONTATO */}
        <section id="contato" className="secao contato" aria-labelledby="t-contato">
          <div className="miolo">
            <h2 id="t-contato" className="contato-titulo">
              Se tu tem um processo que ainda roda na mão, me chama.
            </h2>

            <div className="portas">
              <div className="porta">
                <h3>Falar comigo</h3>
                <a className="porta-link" href={`mailto:${contato.email}`}>
                  {contato.email}
                </a>
                <ul className="porta-lista">
                  <li>
                    <a href={contato.linkedin}>
                      LinkedIn
                      <Seta />
                    </a>
                  </li>
                  <li>
                    <a href={contato.github}>
                      github.com/jotapemm
                      <Seta />
                    </a>
                  </li>
                  <li>{contato.cidade}</li>
                </ul>
              </div>

              <div className="porta">
                <h3>Contratar a iPEX</h3>
                <a className="porta-link" href={ipex.site}>
                  {ipex.enderecoVisivel}
                  <Seta />
                </a>
                <p>Automações, sistemas web e aplicativos sob medida para empresas.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <p>
          Este site é um dos projetos — código em{" "}
          <a href="https://github.com/jotapemm/jp-portfolio">github.com/jotapemm/jp-portfolio</a>
        </p>
        <p>2026</p>
      </footer>
    </>
  );
}
