function Footer({ nome, email }) {
  return (
    <footer className="rodape" id="contato">
      <div className="container rodape__linha">
        <p>© 2026 {nome} · Feito com React e Residência em TIC 19.</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </footer>
  )
}

export default Footer
