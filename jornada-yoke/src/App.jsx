import { useState } from 'react'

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
  horizonte: '',
  prioridade: '',
}

function Icon({ name, className = '' }) {
  const sharedProps = {
    className: `icon ${className}`.trim(),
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

function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Jornada Yoke — início">
      <span className="brand-mark" aria-hidden="true">y</span>
      <span>yoke</span>
    </a>
  )
}

function Progress({ step, label = 'Etapa' }) {
  return (
    <div className="progress" aria-label={`${label} ${step} de 3`}>
      <div className="progress-label">
        <span>{label} {step} de 3</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin="1"
        aria-valuemax="3"
        aria-valuenow={step}
        aria-label={`Etapa ${step} de 3`}
      >
        <span style={{ width: `${(step / 3) * 100}%` }} />
      </div>
    </div>
  )
}

function WelcomeScreen({ data, onChoose, onNext }) {
  return (
    <div className="welcome-screen" id="inicio">
      <main className="welcome-main">
        <div className="welcome-heading">
          <p className="welcome-brand">AJ1</p>
          <h1>Meu Futuro Yoke</h1>
          <p>Olá! Para começar, conte pra gente: qual o seu maior sonho?</p>
        </div>

        <div className="dream-options" role="radiogroup" aria-label="Escolha seu maior sonho">
          {sonhos.map((sonho) => {
            const selected = data.sonho === sonho.id

            return (
              <button
                className={`dream-card${selected ? ' dream-card-selected' : ''}`}
                type="button"
                role="radio"
                aria-checked={selected}
                key={sonho.id}
                onClick={() => {
                  onChoose(sonho.id)
                  onNext()
                }}
              >
                <span className={`dream-icon dream-icon-${sonho.id}`}>
                  <Icon name={sonho.icone} />
                </span>
                <span className="dream-copy">
                  <span className="dream-title">{sonho.titulo}</span>
                  <span className="dream-description">{sonho.descricao}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div className="welcome-bottom">
          <div className="step-dots" aria-label="Passo 1 de 3">
            <span className="step-dot step-dot-active" />
            <span className="step-dot" />
            <span className="step-dot" />
          </div>
          <span className="step-caption">Passo 1 de 3</span>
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
    <div className="journey-screen">
      <header className="journey-topbar">
        <button className="back-button" type="button" onClick={onBack} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <span className="journey-title">{topTitle}</span>
        <span className="journey-topbar-spacer" aria-hidden="true" />
      </header>
      <main className="form-main">
        <div className="form-card">
          <Progress step={step} />
          <h1>{title}</h1>
          {subtitle && <p className="form-subtitle">{subtitle}</p>}
          <form onSubmit={onSubmit}>
            {children}
            <button className="button button-green form-submit" type="submit">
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
      <div className="field">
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
      <div className="field">
        <label className="label-with-info" htmlFor="contribuicao">
          Há quanto tempo você contribui?
          <span className="info-tip">
            <Icon name="info" />
            <span className="info-tooltip" role="tooltip">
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
      <div className="field">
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

function HorizonScreen({ data, onChange, onBack, onNext }) {
  function submit(event) {
    event.preventDefault()
    onNext()
  }

  return (
    <FormShell
      step={2}
      topTitle="Planeje seu futuro"
      title="Seu horizonte"
      subtitle="Escolha um prazo que combine com o seu momento."
      onBack={onBack}
      onSubmit={submit}
    >
      <div className="field">
        <label htmlFor="horizonte">Quando você imagina realizar esse plano?</label>
        <div className="select-wrap">
          <select
            id="horizonte"
            value={data.horizonte}
            onChange={(event) => onChange('horizonte', event.target.value)}
            required
          >
            <option value="" disabled>Selecione uma opção</option>
            <option value="Curto prazo">Curto prazo</option>
            <option value="Médio prazo">Médio prazo</option>
            <option value="Longo prazo">Longo prazo</option>
          </select>
          <span aria-hidden="true">⌄</span>
        </div>
      </div>
      <p className="field-hint">Você poderá rever seu planejamento sempre que precisar.</p>
    </FormShell>
  )
}

function FocusIllustration() {
  return (
    <svg
      className="focus-illustration"
      viewBox="0 0 300 180"
      role="img"
      aria-label="Ilustração de uma planta crescendo em um vaso"
    >
      <path className="illustration-sun" d="M238 35a20 20 0 1 0 0 40 20 20 0 0 0 0-40Z" />
      <path className="illustration-line" d="M42 148h216" />
      <path className="illustration-pot" d="m117 119 8 29h50l8-29h-66Z" />
      <path className="illustration-stem" d="M150 119V74m0 23c-21 0-30-10-30-25 18-1 30 7 30 25Zm0-10c0-17 10-27 28-28 1 17-9 28-28 28Z" />
      <path className="illustration-leaf" d="M120 72c0 15 12 25 30 25m28-22c-1 17-10 27-28 28" />
      <circle className="illustration-dot" cx="73" cy="54" r="3" />
      <circle className="illustration-dot" cx="218" cy="111" r="3" />
    </svg>
  )
}

function PriorityScreen({ data, onChange, onBack, onNext }) {
  function submit(event) {
    event.preventDefault()
    onNext()
  }

  return (
    <FormShell
      step={2}
      topTitle="Planeje seu futuro"
      title="O que importa para você?"
      subtitle="Uma última reflexão para deixar seu plano com a sua cara."
      onBack={onBack}
      onSubmit={submit}
      buttonText="Ver resultados"
    >
      <FocusIllustration />
      <div className="field">
        <label htmlFor="prioridade">O que você quer priorizar no seu futuro?</label>
        <input
          id="prioridade"
          type="text"
          placeholder="Escreva sua resposta"
          value={data.prioridade}
          onChange={(event) => onChange('prioridade', event.target.value)}
          required
        />
      </div>
    </FormShell>
  )
}

function ResultRow({ label, value }) {
  return (
    <div className="result-row">
      <dt>{label}</dt>
      <dd>{value || 'Não informado'}</dd>
    </div>
  )
}

function ResultsScreen({ data, onBack }) {
  const dreamTitle = sonhos.find((sonho) => sonho.id === data.sonho)?.titulo ?? 'Não informado'

  return (
    <div className="journey-screen">
      <header className="journey-topbar">
        <button className="back-button" type="button" onClick={onBack} aria-label="Voltar">
          <Icon name="voltar" />
        </button>
        <Brand />
        <span className="journey-topbar-spacer" aria-hidden="true" />
      </header>
      <main className="results-main">
        <div className="results-card">
          <Progress step={3} />
          <p className="form-kicker">SUA JORNADA YOKE</p>
          <h1>Seus planos, do seu jeito.</h1>
          <p className="form-subtitle">
            Aqui está o que você compartilhou com a gente. Nenhum cálculo foi realizado.
          </p>
          <dl className="results-list">
            <ResultRow label="Seu maior sonho" value={dreamTitle} />
            <ResultRow label="Sua idade" value={data.idade ? `${data.idade} anos` : ''} />
            <ResultRow
              label="Tempo de contribuição"
              value={data.contribuicao ? `${data.contribuicao} anos` : ''}
            />
            <ResultRow label="Valor mensal desejado" value={data.valorMensal} />
            <ResultRow label="Horizonte do plano" value={data.horizonte} />
            <ResultRow label="Sua prioridade" value={data.prioridade} />
          </dl>
        </div>
      </main>
    </div>
  )
}

function App() {
  const [screen, setScreen] = useState(0)
  const [data, setData] = useState(initialData)

  function updateData(field, value) {
    setData((current) => ({ ...current, [field]: value }))
  }

  function goTo(nextScreen) {
    setScreen(Math.max(0, Math.min(4, nextScreen)))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (screen === 0) {
    return (
      <div className="device-stage device-stage-single">
        <div className="device-frame">
          <WelcomeScreen
            data={data}
            onChoose={(sonho) => updateData('sonho', sonho)}
            onNext={() => goTo(1)}
          />
        </div>
      </div>
    )
  }

  if (screen === 1) {
    return (
      <div className="device-stage device-stage-single">
        <div className="device-frame">
          <AboutYouScreen
            data={data}
            onChange={updateData}
            onBack={() => goTo(0)}
            onNext={() => goTo(2)}
          />
        </div>
      </div>
    )
  }

  if (screen === 2) {
    return (
      <div className="device-stage device-stage-single">
        <div className="device-frame">
          <HorizonScreen
            data={data}
            onChange={updateData}
            onBack={() => goTo(1)}
            onNext={() => goTo(3)}
          />
        </div>
      </div>
    )
  }

  if (screen === 3) {
    return (
      <div className="device-stage device-stage-single">
        <div className="device-frame">
          <PriorityScreen
            data={data}
            onChange={updateData}
            onBack={() => goTo(2)}
            onNext={() => goTo(4)}
          />
        </div>
      </div>
    )
  }

  if (screen === 4) {
    return (
      <div className="device-stage device-stage-single">
        <div className="device-frame">
          <ResultsScreen
            data={data}
            onBack={() => goTo(3)}
          />
        </div>
      </div>
    )
  }
}

export default App
