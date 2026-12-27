import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  Menu,
  X,
  ChevronsLeftRight,
  Plus,
  Phone,
} from 'lucide-react'
import logo from '../logo/logo.png'
import './style.css'

const products = [
  [
    'c30',
    'Limflex',
    'Descarbonizante C-30',
    'Para remover resíduos de carvão de peças de motores a combustão.',
  ],
  [
    'bugatti',
    'Bugatti',
    'Super Toque 4x1',
    'Desincrustante alcalino para chassis, máquinas e pisos. Venda exclusiva a profissionais.',
  ],
  [
    'rey',
    'Rey Química',
    'Gel desengraxante',
    'Gel com microesferas à base de limoneno para remover graxa das mãos. Balde de 3 kg.',
  ],
  [
    'clareador',
    'Limflex',
    'Clareador',
    'Para o acabamento de cabeçotes e peças de alumínio após a descarbonização.',
  ],
]
const brands = ['Bugatti', 'Limflex', 'Rey Química']
const sections = [
  ['inicio', 'Início'],
  ['produtos', 'Produtos'],
  ['resultado', 'Antes e depois'],
  ['sobre', 'Sobre nós'],
  ['contato', 'Contato'],
]
const uses = {
  c30: [
    'Retíficas',
    'Descarbonização de motores',
    'Consulte as opções de embalagem',
  ],
  bugatti: [
    'Limpeza industrial',
    'Remoção de óleo e graxa',
    '5 L, 20 L, 50 L ou 200 L',
  ],
  rey: ['Oficinas mecânicas', 'Limpeza das mãos', 'Balde de 3 kg'],
  clareador: [
    'Acabamento de peças',
    'Clareamento de alumínio',
    '25 kg, 50 kg ou 60 kg',
  ],
}

function WhatsApp() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.56 16.45L1 23l5.7-1.42A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-5 16.49l-3.23.8.83-3.15A9 9 0 0 1 12 3Z"
      />
      <path d="M8.1 6.8c-.5 0-1.7 1.2-1.7 2.7 0 2.6 4.2 7.7 8.6 7.8 1.3 0 2.8-1 2.8-2.4 0-.4-.1-.5-.5-.7l-2.4-1.15c-.36-.17-.55-.1-.8.21l-1 1.18c-.22.25-.45.2-.75.05a8.4 8.4 0 0 1-3-2.8c-.2-.3-.17-.46.08-.75l.74-.91c.19-.24.22-.48.1-.79L9.22 7.1c-.15-.35-.5-.3-1.12-.3Z" />
    </svg>
  )
}

function Quote({ children, product, className = 'gold' }) {
  const message =
    'Olá, SecWash! Gostaria de solicitar um orçamento' +
    (product ? ' para ' + product : '') +
    '.'
  return (
    <a
      className={'button ' + className}
      href={'https://wa.me/5519991899000?text=' + encodeURIComponent(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={product ? 'Solicitar orçamento de ' + product : undefined}
    >
      {children}
    </a>
  )
}

function Logo() {
  return (
    <a className="logo" href="/#inicio">
      <img src={logo} alt="SecWash" />
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(location.hash.slice(1) || 'inicio')
  React.useEffect(() => {
    function track() {
      const current = sections.filter(
        ([id]) =>
          document.getElementById(id)?.getBoundingClientRect().top <= 160,
      )
      if (current.length)
        setActive(
          window.scrollY + innerHeight >=
            document.documentElement.scrollHeight - 2
            ? location.hash === '#sobre'
              ? 'sobre'
              : 'contato'
            : current.at(-1)[0],
        )
    }
    track()
    window.addEventListener('hashchange', track)
    window.addEventListener('scroll', track)
    return () => {
      window.removeEventListener('hashchange', track)
      window.removeEventListener('scroll', track)
    }
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest('a')) setOpen(false)
        }}
      >
        <Logo />
        <nav className={open ? 'open' : ''}>
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={'/#' + id}
              className={!legal && active === id ? 'active' : ''}
            >
              {label}
            </a>
          ))}
        </nav>
        <Quote className="outline">
          <WhatsApp />
          Fale conosco
        </Quote>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

// Reveal each block once. Keyboard focus always takes priority over the effect.
function reveal(node) {
  if (
    !window.IntersectionObserver ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    node.classList.remove('waiting')
    node.classList.add('arriving')
    observer.disconnect()
  })
  node.classList.add('waiting')
  observer.observe(node)
  return () => observer.disconnect()
}

function ProductDetail({ item, close }) {
  const dialog = React.useRef(null)
  React.useEffect(() => {
    dialog.current.showModal()
  }, [])
  async function dismiss() {
    const panel = dialog.current
    if (panel.classList.contains('leaving')) return
    panel.classList.add('leaving')
    const animations = panel.getAnimations?.() ?? []
    await Promise.allSettled(animations.map((animation) => animation.finished))
    panel.close()
  }
  const [id, brand, name, description] = item
  const [segment, use, size] = uses[id]
  return (
    <dialog
      ref={dialog}
      onClose={close}
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      aria-labelledby="detail-name"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss()
      }}
    >
      <div className="detail">
        <button
          className="close"
          aria-label="Fechar detalhes"
          onClick={dismiss}
        >
          <X />
        </button>
        <img
          src={'/' + id + '.webp'}
          alt={'Embalagem ilustrativa de ' + name}
        />
        <div>
          <strong>{brand}</strong>
          <h2 id="detail-name">{name}</h2>
          <p>{description}</p>
          <dl>
            <dt>Segmento</dt>
            <dd>{segment}</dd>
            <dt>Aplicação</dt>
            <dd>{use}</dd>
            <dt>Embalagem</dt>
            <dd>{size}</dd>
          </dl>
          <Quote product={name + ' – ' + brand}>
            <WhatsApp />
            Solicitar orçamento
          </Quote>
          <small>
            Imagem ilustrativa. Confirme a embalagem disponível com a SecWash.
          </small>
        </div>
      </div>
    </dialog>
  )
}

function Comparison() {
  const [pos, setPos] = useState(50)
  return (
    <section id="resultado">
      <div className="wrap comparison">
        <div ref={reveal}>
          <div className="label">Limflex C-30</div>
          <h2>Antes e depois da descarbonização</h2>
          <p>
            Veja a diferença na superfície das peças do motor. Arraste a barra
            para comparar as duas fotos da Limflex.
          </p>
          <Quote product="Descarbonizante C-30 – Limflex">
            Pedir orçamento do C-30 <ArrowUpRight />
          </Quote>
        </div>
        <figure ref={reveal}>
          <div className="compare" style={{ '--position': pos + '%' }}>
            <div className="before"></div>
            <span>Antes</span>
            <span>Depois</span>
            <div className="divider">
              <ChevronsLeftRight />
            </div>
            <input
              aria-label="Comparar fotos antes e depois da descarbonização"
              aria-valuetext={pos + '% da imagem anterior à limpeza'}
              type="range"
              min="0"
              max="100"
              value={pos}
              onChange={(e) => setPos(e.target.value)}
            />
          </div>
          <figcaption>
            Fotos do fabricante ·{' '}
            <a
              href="https://www.limflex.com.br/descarbonizante-c30"
              target="_blank"
              rel="noreferrer"
            >
              Limflex
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Catalog({ select }) {
  const [filter, setFilter] = useState('Todos')
  return (
    <section id="produtos" className="wrap catalog">
      <div className="label">Catálogo</div>
      <div className="row" ref={reveal}>
        <h2>Linha de produtos</h2>
        <div className="filters">
          {['Todos', ...brands].map((name) => (
            <button
              key={name}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" aria-live="polite">
        {products
          .filter(([, brand]) => filter === 'Todos' || brand === filter)
          .map(([id, brand, name], index) => (
            <article
              key={filter + id}
              ref={reveal}
              style={{ '--order': index }}
            >
              <button
                className="pack"
                aria-label={'Ver detalhes de ' + name}
                onClick={() => select(id)}
              >
                <img
                  src={'/' + id + '.webp'}
                  alt={name + ' da ' + brand}
                  loading="lazy"
                />
                <Plus />
              </button>
              <strong>{brand}</strong>
              <h3>{name}</h3>
              <button className="more" onClick={() => select(id)}>
                Ver detalhes <ArrowUpRight />
              </button>
              <Quote className="link" product={name + ' – ' + brand}>
                Solicitar orçamento <ArrowUpRight />
              </Quote>
            </article>
          ))}
      </div>
      <small>
        Imagens ilustrativas. Consulte a disponibilidade e as embalagens com
        nossa equipe.
      </small>
    </section>
  )
}

function Home() {
  const [selected, select] = useState(null)
  return (
    <main id="inicio">
      <div className="hero">
        <div className="wrap intro">
          <div className="label">SecWash / Linha profissional</div>
          <h1>
            <span>Limpeza pesada.</span> <span>Resultado</span>{' '}
            <span>
              <em>profissional.</em>
            </span>
          </h1>
          <p>
            Produtos químicos para oficinas, retíficas e centros de estética
            automotiva.
          </p>
          <div className="actions">
            <Quote>
              <WhatsApp />
              Solicitar orçamento
            </Quote>
            <a className="button glass" href="#produtos">
              Ver produtos <ArrowDown />
            </a>
          </div>
        </div>
        <div className="wrap segments">
          {products.map(([id], i) => (
            <button key={id} onClick={() => select(id)}>
              <span>0{i + 1}</span>
              {uses[id][0]}
              <ArrowUpRight />
            </button>
          ))}
        </div>
      </div>
      <Catalog select={select} />
      <Comparison />
      {selected && (
        <ProductDetail
          item={products.find(([id]) => id === selected)}
          close={() => select(null)}
        />
      )}
      <section id="sobre">
        <div className="wrap about" ref={reveal}>
          <div>
            <div className="label">Sobre nós</div>
            <h2>A SecWash</h2>
          </div>
          <div>
            <p>
              Na SecWash, atendemos quem trabalha com limpeza automotiva, da
              oficina à retífica. Conte pelo WhatsApp qual peça precisa limpar,
              o tipo de resíduo e a quantidade desejada. Nossa equipe ajuda a
              escolher o produto e envia o orçamento.
            </p>
            <Quote>
              Conversar com a equipe <ArrowUpRight />
            </Quote>
          </div>
        </div>
      </section>
    </main>
  )
}

const documents = {
  '/politica-de-privacidade': [
    'Política de privacidade',
    [
      'Navegação',
      'Esta página não solicita cadastro nem utiliza cookies de publicidade ou ferramentas próprias de análise. O serviço de hospedagem pode registrar dados técnicos de acesso, como endereço IP, data e navegador.',
    ],
    [
      'Atendimento pelo WhatsApp',
      'Os botões de orçamento abrem o WhatsApp com um texto que você pode editar. Você decide se quer enviar a mensagem. Ao entrar em contato, a SecWash recebe seu número, os dados visíveis do perfil e as informações que você compartilhar para responder à solicitação e acompanhar o pedido. O WhatsApp aplica sua própria política de privacidade.',
    ],
    [
      'Seus dados',
      'Para saber quais informações mantemos sobre você, solicitar acesso, correção ou exclusão, fale com a SecWash pelo WhatsApp no número (19) 99189-9000.',
    ],
  ],
  '/termos-de-uso': [
    'Termos de uso',
    [
      'Catálogo',
      'O site apresenta produtos comercializados pela SecWash. As imagens são ilustrativas e podem diferir das embalagens disponíveis. Consulte nossa equipe para confirmar as características do produto.',
    ],
    [
      'Orçamentos',
      'O envio de uma solicitação pelo WhatsApp não conclui uma compra. Preço, quantidade, disponibilidade, pagamento e entrega são combinados no atendimento.',
    ],
    [
      'Produtos profissionais',
      'Respeite as restrições de venda e as orientações do fabricante. Consulte o rótulo e a ficha de dados de segurança da embalagem adquirida antes do uso.',
    ],
  ],
}
const legal = documents[location.pathname.replace(/\/$/, '')]
function DocumentPage() {
  const [title, ...paragraphs] = legal
  document.title = title + ' | SecWash'
  return (
    <main className="document wrap">
      <a href="/">
        <ArrowLeft />
        Voltar ao início
      </a>
      <h1>{title}</h1>
      {paragraphs.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </main>
  )
}

function Footer() {
  return (
    <footer id="contato">
      <div className="wrap">
        <div className="foot">
          <Logo />
          <div>
            <b>Marcas que vendemos</b>
            <div className="brands">
              {brands.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
          <div>
            <b>Contato</b>
            <Quote className="phone">
              <Phone />
              +55 (19) 99189-9000
            </Quote>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} SecWash</span>
          <a href="/politica-de-privacidade">Política de privacidade</a>
          <a href="/termos-de-uso">Termos de uso</a>
        </div>
      </div>
    </footer>
  )
}

createRoot(document.getElementById('root')).render(
  <>
    <Header />
    {legal ? <DocumentPage /> : <Home />}
    <Footer />
    <Quote className="floating">
      <WhatsApp />
      <span>Orçamento pelo WhatsApp</span>
    </Quote>
  </>,
)
