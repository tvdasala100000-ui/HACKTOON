import Badge from '../Badge/Badge.jsx'
import Button from '../Button/Button.jsx'
import Card from '../Card/Card.jsx'
import { coresDasTecnologias } from '../../data/tecnologias.js'

function CardProjeto({ id, titulo, descricao, tecnologias = [] }) {
  return (
    <Card>
      <div className="cartao-projeto__topo">
        <span className="cartao-projeto__id">{id}</span>
        <span className="cartao-projeto__icone" aria-hidden="true">↗</span>
      </div>
      <h3 className="cartao__titulo">{titulo}</h3>
      <p className="cartao__descricao">{descricao}</p>
      <div className="cartao-projeto__tecnologias">
        {tecnologias.map((tecnologia) => (
          <Badge
            key={tecnologia}
            texto={tecnologia}
            cor={coresDasTecnologias[tecnologia]}
          />
        ))}
      </div>
      <Button>Ver projeto</Button>
    </Card>
  )
}

export default CardProjeto
