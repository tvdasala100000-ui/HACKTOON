import { useState } from 'react'

// Opcoes da primeira etapa da jornada.
const sonhos = [
  {
    id: 'aposentadoria',
    icone: 'sol',
    titulo: 'Meu Futuro Tranquilo',
    descricao: 'Para garantir sua aposentadoria.',
  },
  {
    id: 'crescimento',
    icone: 'grafico',
    titulo: 'Meu Dinheiro Crescendo',
    descricao: 'Para fazer seu dinheiro render mais.',
  },
  {
    id: 'familia',
    icone: 'coracao',
    titulo: 'Herança para Quem Você Ama',
    descricao: 'Para proteger o futuro da sua família.',
  },
]

const initialData = {
  sonho: '',
  idade: '',
  contribuicao: '',
  valorMensal: '',
  objetivo: 'rendimento-anual',
  rendimentoAnual: '10',
  valorTotal: '',
}

// Icones SVG compartilhados pelas telas.
function Icon({ name, className = '' }) {
  const sharedProps = {
    className: `icone ${className}`.trim(),
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true,
  }

  if (name === 'sol') {
    return (
      <svg {...sharedProps}>
        <path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  }

  if (name === 'grafico') {
    return (
      <svg {...sharedProps}>
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 4-4 3 2 5-6" />
        <path d="M16 7h3v3" />
      </svg>
    )
  }

  if (name === 'coracao') {
    return (
      <svg {...sharedProps}>
        <path d="M20.8 8.8c0 5.2-8.8 10-8.8 10S3.2 14 3.2 8.8a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z" />
      </svg>
    )
  }

  if (name === 'voltar') {
    return (
      <svg {...sharedProps}>
        <path d="M19 12H5m6 7-7-7 7-7" />
      </svg>
    )
  }

  if (name === 'info') {
    return (
      <svg {...sharedProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5m0-8h.01" />
      </svg>
    )
  }

  return (
    <svg {...sharedProps}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

function Progress({ step, label = 'Etapa' }) {
  return (
    <div className="progresso" role="img" aria-label={`${label} ${step} de 3`}>
      {[1, 2, 3].map((currentStep) => (
        <span
          key={currentStep}
          className={`ponto-progresso${currentStep === step ? ' ponto-progresso-ativo' : ''}`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function WelcomeScreen({ data, onChoose, onNext }) {
  return (
    <div className="tela-boas-vindas" id="inicio">
      <main className="conteudo-boas-vindas">
        <div className="cabecalho-boas-vindas">
          <h1 className="marca-boas-vindas">AJ1</h1>
          <h1>Meu Futuro Yoke</h1>
          <p>Olá! Para começar, conte pra gente: qual o seu maior sonho?</p>
        </div>

        <div className="opcoes-sonho" role="radiogroup" aria-label="Escolha seu maior sonho">
          {sonhos.map((sonho) => {
            const selected = data.sonho === sonho.id

            return (
              <button
                className={`cartao-sonho${selected ? ' cartao-sonho-selecionado' : ''}`}
                type="button"
                role="radio"
                aria-checked={selected}
                key={sonho.id}
                onClick={() => {
                  onChoose(sonho.id)
                  onNext()
                }}
              >
                <span className={`icone-sonho icone-sonho-${sonho.id}`}>
                  <Icon name={sonho.icone} />
                </span>
                <span className="texto-sonho">
                  <span className="titulo-sonho">{sonho.titulo}</span>
                  <span className="descricao-sonho">{sonho.descricao}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="rodape-boas-vindas">
          <div className="pontos-etapa" aria-label="Passo 1 de 3">
            <span className="ponto-etapa ponto-etapa-ativo" />
            <span className="ponto-etapa" />
            <span className="ponto-etapa" />
          </div>
          <span className="legenda-etapa">Passo 1 de 3</span>
        </div>
      </main>
    </div>
  )
}

function FormShell({
  step,
  topTitle,
  title,
  subtitle,
  onBack,
  children,
  onSubmit,
  buttonText = 'Continuar',
}) {
  return (
    <div className="tela-jornada">
      <header className="barra-superior-jornada">
        <button className="botao-voltar" type="button" onClick={onBack} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="titulo-jornada">{topTitle}</span>
        <span className="espaco-barra-jornada" aria-hidden="true" />
      </header>
      <main className="conteudo-formulario">
        <div className="cartao-formulario">
          <Progress step={step} />
          <h1>{title}</h1>
          {subtitle && <p className="subtitulo-formulario">{subtitle}</p>}
          <form onSubmit={onSubmit}>
            {children}
            <button className="botao botao-verde botao-enviar" type="submit">
              {buttonText} <Icon name="seta" />
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

function AboutYouScreen({ data, onChange, onBack, onNext }) {
  function submit(event) {
    event.preventDefault()
    onNext()
  }

  return (
    <FormShell
      step={1}
      topTitle="Planeje seu futuro"
      title="Para começar, precisamos te conhecer melhor."
      onBack={onBack}
      onSubmit={submit}
    >
      <div className="campo">
        <label htmlFor="idade">Quantos anos você tem hoje?</label>
        <input
          id="idade"
          type="number"
          min="1"
          max="120"
          inputMode="numeric"
          placeholder="Ex: 35"
          value={data.idade}
          onChange={(event) => onChange('idade', event.target.value)}
          required
        />
      </div>
      <div className="campo">
        <label className="rotulo-com-informacao" htmlFor="contribuicao">
          Há quanto tempo você contribui?
          <span className="dica-informacao">
            <Icon name="info" />
            <span className="dica-flutuante" role="tooltip">
              Considere o tempo total em que você contribuiu para a previdência.
            </span>
          </span>
        </label>
        <input
          id="contribuicao"
          type="number"
          min="0"
          max="100"
          inputMode="numeric"
          placeholder="Ex: 10"
          value={data.contribuicao}
          onChange={(event) => onChange('contribuicao', event.target.value)}
          required
        />
      </div>
      <div className="campo">
        <label htmlFor="valorMensal">Quanto você gostaria de receber por mês no futuro?</label>
        <input
          id="valorMensal"
          type="text"
          inputMode="decimal"
          placeholder="R$ Ex: 5.000,00"
          value={data.valorMensal}
          onChange={(event) => onChange('valorMensal', event.target.value)}
          required
        />
      </div>
    </FormShell>
  )
}

function ObjectiveScreen({ data, onChange, onBack, onContinue }) {
  const isAnnualReturn = data.objetivo === 'rendimento-anual'
  const fieldName = isAnnualReturn ? 'rendimentoAnual' : 'valorTotal'

  function submit(event) {
    event.preventDefault()
    onContinue()
  }

  return (
    <div className="tela-jornada">
      <header className="barra-superior-jornada">
        <button className="botao-voltar" type="button" onClick={onBack} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="titulo-jornada">Yoke Seguros</span>
        <span className="espaco-barra-jornada" aria-hidden="true" />
      </header>
      <main className="conteudo-formulario">
        <div className="cartao-formulario">
          <Progress step={2} />
          <h1>Qual é o seu objetivo?</h1>
          <form className="formulario-objetivo" onSubmit={submit}>
            <div className="cartao-opcoes-objetivo" role="group" aria-label="Escolha seu objetivo">
              <button
                className={`opcao-objetivo${isAnnualReturn ? ' opcao-objetivo-ativa' : ''}`}
                type="button"
                aria-pressed={isAnnualReturn}
                onClick={() => onChange('objetivo', 'rendimento-anual')}
              >
                Rendimento Anual
              </button>
              <button
                className={`opcao-objetivo${!isAnnualReturn ? ' opcao-objetivo-ativa' : ''}`}
                type="button"
                aria-pressed={!isAnnualReturn}
                onClick={() => onChange('objetivo', 'valor-total')}
              >
                Valor Total
              </button>
            </div>
            <div className="campo campo-objetivo">
              <label htmlFor="valorObjetivo">
                {isAnnualReturn
                  ? 'Quanto você espera que seu dinheiro renda por ano?'
                  : 'Qual valor total você deseja alcançar?'}
              </label>
              <div className="campo-com-sufixo">
                <input
                  id="valorObjetivo"
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={data[fieldName]}
                  onChange={(event) => onChange(fieldName, event.target.value)}
                  required
                />
                <span className="sufixo-campo">{isAnnualReturn ? '%' : 'R$'}</span>
              </div>
              {isAnnualReturn && (
                <p className="ajuda-rendimento">
                  Ex: 10% ao ano é um bom rendimento, parecido com o CDI hoje
                </p>
              )}
            </div>
            <button className="botao botao-continuar-objetivo" type="submit">
              Continuar <Icon name="seta" />
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

function IlustracaoArvore() {
  return (
    <div className="imagem-sucesso">
      <img
        className="ilustracao-sucesso"
        src="/arvore-sucessao.jpg"
        alt="Árvore simbolizando segurança para sua família"
      />
    </div>
  )
}

function SuccessScreen({ onBack, onRecommendations }) {
  return (
    <div className="tela-jornada">
      <header className="barra-superior-jornada">
        <button className="botao-voltar" type="button" onClick={onBack} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="titulo-jornada">Sucessão</span>
        <span className="espaco-barra-jornada" aria-hidden="true" />
      </header>
      <main className="conteudo-sucesso">
        <IlustracaoArvore />
        <div className="texto-sucesso">
          <h1>Deixe segurança para sua família</h1>
          <p>
            Com a Yoke, seu dinheiro pode virar uma herança para quem você ama, e você ainda tem
            liberdade para usar se precisar.
          </p>
        </div>
      </main>
      <footer className="rodape-sucesso">
        <button
          className="botao botao-recomendacoes"
          type="button"
          onClick={onRecommendations}
        >
          Ver Recomendações
        </button>
      </footer>
    </div>
  )
}

// Moldura visual compartilhada por todas as etapas.
function DeviceFrame({ children }) {
  return (
    <div className="palco-tela palco-tela-unica">
      <div className="moldura-tela">{children}</div>
    </div>
  )
}

function App({ onRecommendations }) {
  const [screen, setScreen] = useState(0)
  const [data, setData] = useState(initialData)

  // Atualiza somente o campo alterado pelo usuario.
  function updateData(campo, value) {
    setData((current) => ({ ...current, [campo]: value }))
  }

  // Controla a navegacao e volta o conteudo ao inicio da tela.
  function goTo(nextScreen) {
    setScreen(Math.max(0, Math.min(3, nextScreen)))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (screen === 0) {
    return (
      <DeviceFrame>
        <WelcomeScreen
          data={data}
          onChoose={(sonho) => updateData('sonho', sonho)}
          onNext={() => goTo(1)}
        />
      </DeviceFrame>
    )
  }

  if (screen === 1) {
    return (
      <DeviceFrame>
        <AboutYouScreen
          data={data}
          onChange={updateData}
          onBack={() => goTo(0)}
          onNext={() => goTo(2)}
        />
      </DeviceFrame>
    )
  }

  if (screen === 2) {
    return (
      <DeviceFrame>
        <ObjectiveScreen
          data={data}
          onChange={updateData}
          onBack={() => goTo(1)}
          onContinue={() => goTo(3)}
        />
      </DeviceFrame>
    )
  }

  if (screen === 3) {
    return (
      <DeviceFrame>
        <SuccessScreen
          onBack={() => goTo(2)}
          onRecommendations={onRecommendations}
        />
      </DeviceFrame>
    )
  }
}

export default App
