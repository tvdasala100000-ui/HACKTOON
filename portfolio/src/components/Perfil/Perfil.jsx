function Perfil({ nome, cidade, resumo }) {
  return (
    <div className="sobre__texto">
      <p className="sobre__saudacao">Oi, eu sou</p>
      <h3>{nome}</h3>
      <p className="sobre__cidade">{cidade}</p>
      <p>{resumo}</p>
    </div>
  )
}

export default Perfil
