function Header({ usuario }) {
  return (
    <header className="cabecalho">
      <div className="container cabecalho__linha">
        <a className="logo" href="#inicio" aria-label={`Portfólio de ${usuario}`}>
          ~/{usuario}_
        </a>
        <nav className="cabecalho__navegacao" aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
