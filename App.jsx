import { useEffect, useState } from 'react'
import { perfil } from './data/perfil'
import { projetos } from './data/projetos'
import { tecnologias } from './data/tecnologias'

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Habilidades', href: '#habilidades' },
  { label: 'Formação', href: '#formacao' },
  { label: 'Projetos', href: '#projetos' },
]

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow-icon">{diagonal ? '↗' : '→'}</span>
}

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Todos')

  useEffect(() => {
    document.title = `${perfil.nome} — Portfólio`
  }, [])

  const filters = ['Todos', ...tecnologias]
  const filteredProjects = activeFilter === 'Todos'
    ? projetos
    : projetos.filter((project) => project.tecnologias.some(
      (technology) => technology.toLowerCase() === activeFilter.toLowerCase(),
    ))

  return (
    <div className="site-shell">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Voltar ao início">
          <span className="brand__mark">EN<span>.</span></span>
          <span className="brand__name">ERICK NOGUEIRA</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span />
        </button>

        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
          <a className="nav-contact" href="#contato" onClick={() => setMenuOpen(false)}>
            Vamos conversar <ArrowIcon diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="inicio">
          <div className="hero__content">
            <div className="availability"><span className="availability__dot" /> PORTFÓLIO • 2026</div>
            <p className="hero__intro">Olá, eu sou</p>
            <h1>Erick<br /><span>Nogueira.</span></h1>
            <div className="hero__role"><span className="role-line" /> {perfil.cargo} &nbsp;·&nbsp; Desenvolvedor em formação</div>
            <p className="hero__description">
              Construindo minha jornada na tecnologia, explorando desenvolvimento de software,
              lógica de programação e criação de soluções digitais.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projetos">Explorar projetos <ArrowIcon diagonal /></a>
              <a className="text-link" href="#sobre">Conheça minha trajetória <ArrowIcon /></a>
            </div>
            <div className="hero__location"><span className="location-pin" /> {perfil.cidade}, Brasil</div>
          </div>

          <div className="hero-art" aria-label="Composição abstrata em azul inspirada na atmosfera de Persona 3 Reload">
            <div className="hero-art__index">P3 / 01</div>
            <div className="hero-art__orbit hero-art__orbit--outer" />
            <div className="hero-art__orbit hero-art__orbit--inner" />
            <div className="hero-art__moon" />
            <div className="hero-art__cross hero-art__cross--one" />
            <div className="hero-art__cross hero-art__cross--two" />
            <div className="hero-art__vertical">PERSONAL PORTFOLIO&nbsp; — &nbsp;BRAZIL</div>
            <div className="hero-art__caption"><span>01</span><span>FOCUS / CREATE / EVOLVE</span></div>
          </div>
          <div className="hero__bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
        </section>

        <section className="about section-wrap section-block" id="sobre">
          <SectionHeading number="01" eyebrow="UM POUCO SOBRE MIM" title="Aprendizado em movimento." />
          <div className="about__grid">
            <div className="about__statement">
              <span className="quote-mark">“</span>
              <p>Tenho interesse em tecnologia e gosto de transformar conhecimento em projetos práticos.</p>
            </div>
            <div className="about__body">
              <p>
                Sou estudante e estou desenvolvendo minha base em programação e desenvolvimento de software.
                Minha trajetória envolve aprendizado contínuo, experimentação e construção de projetos.
              </p>
              <p>
                Atualmente, busco ampliar minhas habilidades técnicas, colaborar com outras pessoas e
                transformar desafios em oportunidades de aprendizado.
              </p>
              <div className="about__facts">
                <div><span className="fact-label">LOCALIZAÇÃO</span><strong>{perfil.cidade}, BA</strong></div>
                <div><span className="fact-label">FORMAÇÃO</span><strong>UFRB</strong></div>
                <div><span className="fact-label">STATUS</span><strong>Em desenvolvimento</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-block" id="habilidades">
          <div className="section-wrap">
            <SectionHeading number="02" eyebrow="FERRAMENTAS E CONHECIMENTOS" title="Tecnologias que estudo." description="Uma seleção das tecnologias presentes na minha jornada de aprendizado." />
            <div className="skills__grid">
              {perfil.habilidades.map((skill, index) => (
                <div className="skill-card" key={skill}>
                  <span className="skill-card__index">0{index + 1}</span>
                  <span className="skill-card__name">{skill}</span>
                  <span className="skill-card__symbol">✳</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-wrap section-block" id="formacao">
          <SectionHeading number="03" eyebrow="FORMAÇÃO E APRENDIZADO" title="Minha trajetória." description="Etapas que contribuíram para construir minha base em tecnologia." />
          <div className="timeline">
            {perfil.formacao.map((item, index) => (
              <article className="timeline-item" key={item.id}>
                <div className="timeline-item__marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <div className="timeline-item__content">
                  <span className="timeline-item__place">{item.local}</span>
                  <h3>{item.curso}</h3>
                  <p>{item.descricao}</p>
                </div>
                <span className="timeline-item__arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section-block" id="projetos">
          <div className="section-wrap">
            <SectionHeading number="04" eyebrow="TRABALHOS SELECIONADOS" title="Projetos em construção." description="Experimentos e projetos que fazem parte do meu desenvolvimento como programador." />
            <div className="project-toolbar">
              <span>{String(filteredProjects.length).padStart(2, '0')} PROJETOS</span>
              <div className="project-filters" aria-label="Filtrar projetos por tecnologia">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={activeFilter === filter ? 'filter-button is-active' : 'filter-button'}
                    onClick={() => setActiveFilter(filter)}
                  >{filter}</button>
                ))}
              </div>
            </div>
            <div className="project-grid">
              {filteredProjects.map((project, index) => (
                <article className="project-card" key={project.id}>
                  <div className={`project-card__visual project-card__visual--${(index % 3) + 1}`}>
                    <span className="project-card__number">PROJECT / {String(project.id).padStart(2, '0')}</span>
                    <div className="project-card__graphic"><span>{String(project.id).padStart(2, '0')}</span></div>
                    <span className="project-card__type">{project.tecnologias.slice(0, 2).join(' / ')}</span>
                  </div>
                  <div className="project-card__content">
                    <div className="project-card__heading"><h3>{project.titulo}</h3><span>0{project.id}</span></div>
                    <p>{project.descricao}</p>
                    <div className="project-card__tags">
                      {project.tecnologias.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                    <a className="project-card__link" href={project.repositorio} target="_blank" rel="noreferrer">
                      Ver repositório <ArrowIcon diagonal />
                    </a>
                  </div>
                </article>
              ))}
              {filteredProjects.length === 0 && <p className="empty-state">Nenhum projeto encontrado com essa tecnologia.</p>}
            </div>
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contato">
          <div className="contact__panel">
            <div className="contact__orb" />
            <div className="contact__content">
              <span className="eyebrow">05 / CONTATO</span>
              <h2>Vamos criar<br /><span>algo juntos?</span></h2>
              <p>Estou aberto a conversas, oportunidades de estágio e conexões com pessoas da área de tecnologia.</p>
              <a className="button button--light" href={`mailto:${perfil.email}`}>Entrar em contato <ArrowIcon diagonal /></a>
            </div>
            <div className="contact__email"><span>E-MAIL</span><a href={`mailto:${perfil.email}`}>{perfil.email}</a></div>
            <span className="contact__coordinates">12°40' S — 39°06' W</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand brand--footer" href="#inicio"><span className="brand__mark">EN<span>.</span></span></a>
        <span>© {new Date().getFullYear()} {perfil.nome}. Desenvolvido com intenção.</span>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a>
      </footer>
    </div>
  )
}

export default App
