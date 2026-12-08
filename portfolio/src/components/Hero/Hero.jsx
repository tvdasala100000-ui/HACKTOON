import Icone from '../Icone/Icone.jsx'

function Hero({ nome, cargo, resumo, cidade }) {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__grade">
        <div className="hero__conteudo">
          <p className="hero__status">
            <span className="hero__status-ponto" aria-hidden="true" />
            Em busca do primeiro estágio
          </p>
          <h1 className="hero__titulo">
            Olá, eu sou
            <br />
            <span>{nome}.</span>
          </h1>
          <p className="hero__cargo">{cargo}</p>
          <p className="hero__resumo">{resumo}</p>
          <div className="hero__acoes">
            <a className="botao botao--primario" href="#projetos">
              Ver projetos <Icone nome="seta" />
            </a>
            <a className="botao botao--secundario" href="#contato">
              Falar comigo
            </a>
          </div>
        </div>

        <div
          className="janela-codigo"
          role="img"
          aria-label={`Janela de código perfil.js com nome ${nome}, cidade ${cidade} e foco em React`}
        >
          <div className="janela-codigo__barra">
            <span className="janela-codigo__ponto" />
            <span className="janela-codigo__ponto" />
            <span className="janela-codigo__ponto" />
            <span className="janela-codigo__arquivo">perfil.js</span>
          </div>
          <pre className="janela-codigo__conteudo">
            <code>
              <span className="codigo-comentario">// sobre mim</span>
              {'\n'}
              <span className="codigo-palavra">const</span> perfil = {'{'}
              {'\n'}  nome: <span className="codigo-texto">&quot;{nome}&quot;</span>,
              {'\n'}  cidade: <span className="codigo-texto">&quot;{cidade}&quot;</span>,
              {'\n'}  foco: <span className="codigo-texto">&quot;React&quot;</span>
              {'\n'}{'}'}
            </code>
          </pre>
          <p className="janela-codigo__rodape">
            <span /> pronto para aprender e criar
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
