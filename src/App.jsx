import { useCallback, useEffect, useRef, useState } from 'react';
import { collections, links, photo, pieces, questions } from './content.js';
import { Icon } from './components/Icons.jsx';
import { Opening } from './components/FloralMotion.jsx';
import { GrowingBranch } from './components/GrowingBranch.jsx';
import { Moments } from './components/Moments.jsx';
import { OrderForm } from './components/OrderForm.jsx';

const navigation = [
  ['Coleções', '#colecoes'],
  ['Momentos', '#momentos'],
  ['O atelier', '#atelier'],
];

const pillars = [
  { icon: 'calendar', title: 'Desde 2014', detail: 'Arte floral em Maputo' },
  { icon: 'sprig', title: 'Flores frescas', detail: 'Selecionadas para si' },
  { icon: 'hand', title: 'Feito à mão', detail: 'Com atenção aos detalhes' },
  { icon: 'pin', title: 'Maputo & Matola', detail: 'Entrega ao seu destino' },
];

const heroOutline = 'M.27 .032C.39-.014 .53 .087 .67 .05C.80 .016 .90-.012 1.026 .025L1.021 .67C.986 .81 .89 .944 .71 .963C.57 .978 .49 .896 .35 .935C.232 .969 .142 .934 .09 .87C.042 .811 .077 .746 .077 .682C.076 .589 .003 .545 .013 .454C.024 .363 .10 .353 .121 .275C.146 .181 .143 .084 .27 .032Z';

const mobileHeroOutline = 'M.11 .151C.222 .047 .398 .013 .54 .09C.657 .152 .723 .074 .83 .048C.922 .025 .993 .062 1.039 .137L1.026 .61C.997 .743 .92 .841 .785 .877C.662 .912 .56 .866 .451 .912C.34 .958 .206 .943 .13 .866C.068 .805 .118 .723 .078 .656C.034 .584 .013 .557 .031 .472C.05 .384 .027 .229 .11 .151Z';

function Brand({ light = false }) {
  const logo = light ? 'logo-branco.png' : 'logo-verde.png';

  return (
    <a className="brand" href="#inicio" aria-label="Sweet Flowers Maputo, início">
      <img src={`${import.meta.env.BASE_URL}images/${logo}`} alt="" width="1024" height="1024" loading={light ? 'lazy' : 'eager'} />
    </a>
  );
}

function Header({ choose }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const menuButton = useRef(null);
  const topMarker = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(topMarker.current);
    return () => observer.disconnect();
  }, []);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <>
      <span ref={topMarker} className="header-marker" aria-hidden="true" />
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} onKeyDown={closeOnEscape}>
        <div className="announcement"><Icon name="pin" size={14} /> Entregas em Maputo e Matola</div>
        <div className="wrap navbar">
          <Brand />
          <button className="menu-toggle" ref={menuButton} type="button" aria-controls="main-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} id="main-nav" aria-label="Navegação principal">
            {navigation.map(([name, target]) => <a href={target} key={target} onClick={() => setMenuOpen(false)}>{name}</a>)}
            <a href="#encomendar" className="nav-order mobile-order" onClick={(event) => { setMenuOpen(false); choose(event); }}><Icon name="whatsapp" size={18} /> Encomendar</a>
          </nav>
          <a href="#encomendar" className="nav-order desktop-order" onClick={choose}><Icon name="whatsapp" size={18} /> Encomendar</a>
        </div>
      </header>
    </>
  );
}

function Hero({ choose }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-visual">
          <svg className="hero-shape" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <path id="hero-contour" d={heroOutline} />
              <path id="hero-contour-mobile" d={mobileHeroOutline} />
              <clipPath id="hero-freeform" clipPathUnits="objectBoundingBox"><use href="#hero-contour" /></clipPath>
              <clipPath id="hero-freeform-mobile" clipPathUnits="objectBoundingBox"><use href="#hero-contour-mobile" /></clipPath>
            </defs>
            <g className="hero-trim"><use className="hero-shape-fill" href="#hero-contour" /><use className="hero-shape-line" href="#hero-contour" /></g>
            <g className="hero-trim-mobile"><use className="hero-shape-fill" href="#hero-contour-mobile" /><use className="hero-shape-line" href="#hero-contour-mobile" /></g>
          </svg>
          <figure className="hero-image">
            <img src={photo('arranjo-assinatura')} alt="Flores rosa e marfim num arranjo artesanal da Sweet Flowers" width="256" height="310" fetchPriority="high" />
            <i className="petal drift-one" /><i className="petal drift-two" /><i className="petal drift-three" />
          </figure>
        </div>
        <div className="hero-copy">
          <span className="hero-kicker eyebrow">Arte floral · Maputo</span>
          <h1 id="hero-heading">
            <span className="hero-line"><span>Há gestos que</span></span>{' '}
            <span className="hero-line"><span>só as flores</span></span>{' '}
            <span className="hero-line"><em>sabem dizer.</em></span>
          </h1>
          <p>Bouquets, cestas e mimos feitos à mão para celebrar quem torna a sua vida mais bonita.</p>
          <div className="hero-actions">
            <a className="button button-rose button-shimmer" href="#encomendar" onClick={choose}>Quero encomendar <Icon name="arrow" size={18} /></a>
            <a className="text-link" href="#encomendar" onClick={(event) => choose(event, 'price')}>Saber o preço <Icon name="diagonal" size={14} /></a>
          </div>
        </div>
      </section>
      <div className="trust">
        <div className="wrap trust-grid">
          {pillars.map((pillar) => (
            <div className="trust-item" key={pillar.title}>
              <Icon name={pillar.icon} size={27} />
              <div><strong>{pillar.title}</strong><span>{pillar.detail}</span></div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Collections({ choose }) {
  const [category, setCategory] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const creations = useRef(null);
  const filtered = category === 'all' ? pieces : pieces.filter((piece) => piece.type === category);
  const visible = expanded ? filtered : filtered.slice(0, 3);

  function filter(id) {
    setCategory(id);
    setExpanded(false);
    creations.current.scrollLeft = 0;
  }

  return (
    <section className="section wrap collections" id="colecoes" aria-labelledby="collection-title">
      <div className="section-heading centered" data-reveal="heading">
        <span className="eyebrow">As nossas coleções</span>
        <h2 id="collection-title">Flores para <em>sentir.</em></h2>
        <p>Explore as nossas criações e encontre um gesto à medida da ocasião.</p>
      </div>
      <div className="filters" aria-label="Filtrar coleções">
        {[{ id: 'all', name: 'Em destaque' }, ...collections].map(({ id, name }) => (
          <button type="button" key={id} aria-pressed={category === id} onClick={() => filter(id)}>{name}</button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} criações apresentadas</p>
      <div className="product-list" id="collection-results" ref={creations} data-reveal>
        {visible.map((piece) => (
          <article className="product" key={piece.id}>
            <a className="product-photo" href="#encomendar" aria-label={`Consultar ${piece.title}`} onClick={(event) => choose(event, 'price', piece.id)} data-reveal="image">
              <img src={photo(piece.id)} alt={piece.alt} loading="lazy" decoding="async" width="258" height="330" />
            </a>
            <div className="product-body">
              <div>
                <span className="eyebrow">{collections.find((entry) => entry.id === piece.type).name}</span>
                <h3>{piece.title}</h3>
              </div>
              <a href="#encomendar" className="round-link" aria-label={`Encomendar ${piece.title}`} onClick={(event) => choose(event, 'order', piece.id)}><Icon name="arrow" size={20} /></a>
              <p>{piece.detail}</p>
            </div>
          </article>
        ))}
      </div>
      {category === 'all' && filtered.length > 3 && (
        <button type="button" className="button button-outline all-pieces" aria-expanded={expanded} aria-controls="collection-results" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Ver apenas em destaque' : 'Ver todas as criações'} <Icon name="down" size={16} className={expanded ? 'turned' : undefined} />
        </button>
      )}
    </section>
  );
}

function Atelier() {
  return (
    <section className="atelier" id="atelier" aria-labelledby="atelier-title">
      <div className="wrap atelier-grid">
        <div className="atelier-photos" data-reveal="image">
          <img className="atelier-main" src={photo('atelier')} alt="Florista da Sweet Flowers a compor um bouquet cor-de-rosa" width="258" height="281" loading="lazy" decoding="async" />
          <img className="atelier-detail" src={photo('cartao-a-mao')} alt="Uma dedicatória a ser escrita à mão" width="258" height="290" loading="lazy" decoding="async" />
        </div>
        <div className="atelier-copy" data-reveal="heading">
          <span className="eyebrow">O nosso atelier</span>
          <h2 id="atelier-title">As mãos por trás <em>das flores.</em></h2>
          <p>Em Maputo, desde 2014, escolhemos cada haste, atamos cada laço e preparamos cada cartão com o cuidado de quem também gosta de receber flores.</p>
          <p>Criamos para a sua ocasião, ao ritmo das flores disponíveis e com espaço para os detalhes que tornam o presente pessoal.</p>
          <span className="signature">Com carinho, Sweet Flowers</span>
        </div>
      </div>
    </section>
  );
}

function Ritual() {
  const steps = [
    { icon: 'sprig', title: 'Flores escolhidas', detail: 'Selecionamos as hastes e os tons para a sua ocasião.' },
    { icon: 'gift', title: 'Montagem à mão', detail: 'Compomos o arranjo e juntamos a sua dedicatória.' },
    { icon: 'pin', title: 'Entrega combinada', detail: 'Levamos o seu gesto até Maputo ou Matola.' },
  ];

  return (
    <section className="ritual" aria-labelledby="ritual-title">
      <div className="wrap" data-reveal>
        <h2 id="ritual-title">O ritual da entrega</h2>
        <ol className="ritual-grid">
          {steps.map((step) => <li key={step.title}><Icon name={step.icon} size={31} /><h3>{step.title}</h3><p>{step.detail}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div><Brand light /><p>Arte floral e presentes feitos à mão em Maputo desde 2014.</p></div>
          <div><h2>Explorar</h2><ul>{navigation.map(([name, target]) => <li key={target}><a href={target}>{name}</a></li>)}</ul></div>
          <div><h2>Contactos</h2><ul><li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp · {links.telephone}</a></li><li>Entregas em Maputo e Matola</li><li>Encomendas personalizadas com antecedência</li></ul></div>
          <div><h2>Redes sociais</h2><div className="socials">
            {[['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['facebook', 'Facebook']].map(([id, label]) => (
              <a key={id} href={links[id]} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon name={id} size={17} /></a>
            ))}
          </div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Sweet Flowers Maputo</span><a href="#inicio">Voltar ao topo <Icon name="diagonal" size={13} /></a></div>
      </div>
    </footer>
  );
}

export function App() {
  const [opening, setOpening] = useState(() => (
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      && (!window.location.hash || window.location.hash === '#inicio') ? 'drawing' : 'ready'
  ));
  const [request, setRequest] = useState({ mode: 'order', choice: '' });
  const unveil = useCallback(() => setOpening('unveiling'), []);
  const dismissOpening = useCallback(() => setOpening('ready'), []);

  function choose(event, mode = 'order', choice = '') {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setRequest((current) => ({ mode, choice: choice || current.choice }));
    document.getElementById('order-heading')?.focus({ preventScroll: true });
  }

  return (
    <>
      {opening !== 'ready' && <Opening unveil={unveil} dismiss={dismissOpening} />}
      <div id="inicio" className="site-content" data-opening={opening} inert={opening !== 'ready'}>
        <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>
        <Header choose={choose} />
        <main id="conteudo">
          <Hero choose={choose} />
          <Collections choose={choose} />
          <Atelier />
          <Moments choose={choose} />
          <Ritual />
          <OrderForm request={request} setRequest={setRequest} />
          <section className="section wrap faq" aria-labelledby="faq-title">
            <div className="section-heading" data-reveal="heading"><span className="eyebrow">Antes de encomendar</span><h2 id="faq-title">Perguntas <em>frequentes.</em></h2></div>
            <div className="faq-list">
              {questions.map(({ title, answer }) => <details key={title}><summary>{title}<Icon name="down" size={18} /></summary><p>{answer}</p></details>)}
            </div>
          </section>
        </main>
        <Footer />
        {opening === 'ready' && <GrowingBranch />}
      </div>
    </>
  );
}
