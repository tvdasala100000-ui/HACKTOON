import Badge from './components/Badge/Badge.jsx'
import Card from './components/Card/Card.jsx'
import CardProjeto from './components/CardProjeto/CardProjeto.jsx'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Perfil from './components/Perfil/Perfil.jsx'
import Secao from './components/Secao/Secao.jsx'
import { perfil } from './data/perfil.js'
import { projetos } from './data/projetos.js'
import { coresDasTecnologias } from './data/tecnologias.js'

function App() {
  return (
    <>
      <Header usuario={perfil.usuario} />
      <main>
        <Hero
          nome={perfil.nome}
          cargo={perfil.cargo}
          resumo={perfil.resumo}
          cidade={perfil.cidade}
        />

        <Secao>
          <div id="sobre">
            <p className="etiqueta-secao">01 / sobre</p>
            <h2 className="secao__titulo">Quem sou eu</h2>
            <div className="sobre">
              <Perfil
                nome={perfil.nome}
                cidade={perfil.cidade}
                resumo={perfil.resumo}
              />
              <Card>
                <h3 className="cartao__titulo">Habilidades</h3>
                <div className="habilidades">
                  {perfil.habilidades.map((habilidade) => (
                    <Badge
                      key={habilidade}
                      texto={habilidade}
                      cor={coresDasTecnologias[habilidade]}
                    />
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Secao>

        <Secao>
          <div id="projetos">
            <p className="etiqueta-secao">02 / projetos</p>
            <h2 className="secao__titulo">Projetos</h2>
            <div className="grade-cartoes">
              {projetos.map((projeto) => (
                <CardProjeto
                  key={projeto.id}
                  id={projeto.id}
                  titulo={projeto.titulo}
                  descricao={projeto.descricao}
                  tecnologias={projeto.tecnologias}
                />
              ))}
            </div>
          </div>
        </Secao>
      </main>
      <Footer nome={perfil.nome} email={perfil.email} />
    </>
  )
}

export default App
