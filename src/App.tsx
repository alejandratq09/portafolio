import { useState, type FormEvent, type ReactNode } from 'react'

type IconName = 'server' | 'web' | 'terminal' | 'spark' | 'html' | 'css' | 'js' | 'node' | 'python' | 'database' | 'arrow' | 'menu' | 'close' | 'mail' | 'phone' | 'check'

const paths: Record<IconName, ReactNode> = {
  server: <><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" /></>,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" /></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3M13 15h4" /></>,
  spark: <><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>,
  html: <path d="m7 8-4 4 4 4M17 8l4 4-4 4M14 4l-4 16" />,
  css: <><path d="M4 4h16l-1.5 16L12 22l-6.5-2L4 4Z" /><path d="M8 9h8l-.5 7-3.5 1-3.5-1" /></>,
  js: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v7c0 2-1 3-3 2M15 16c1 1.5 4 1.3 4-.8 0-2.2-4-1.2-4-3.5 0-2 3-2.3 4-1" /></>,
  node: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M9 9v6M9 11c2-2 6-1 6 2v2" /></>,
  python: <><path d="M12 3c-5 0-5 2-5 5v2h10c2 0 3 1 3 3v3c0 3-2 5-5 5h-3" /><path d="M12 21c5 0 5-2 5-5v-2H7c-2 0-3-1-3-3V8c0-3 2-5 5-5h3M10 6h.01M14 18h.01" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
  arrow: <path d="M5 12h14M14 7l5 5-5 5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  phone: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-2-2 2c-3.5-1.5-6.5-4.5-8-8l2-2-2-4Z" />,
  check: <path d="m5 12 4 4L19 6" />,
}

function Icon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a className={secondary ? 'button button-secondary' : 'button'} href={href}>{children}<Icon name="arrow" /></a>
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
}

function ContactForm({ context }: { context: string }) {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = context ? `Consulta sobre: ${context}` : 'Consulta desde mi portafolio'
    const body = `Hola Maria Alejandra,\n\nSoy ${data.get('name')} (${data.get('email')}).\n\n${data.get('message')}`
    setSent(true)
    window.location.href = `mailto:alejandratq09@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-row">
      <label><span>Nombre</span><input name="name" autoComplete="name" placeholder="¿Cómo te llamas?" required /></label>
      <label><span>Correo</span><input name="email" type="email" autoComplete="email" placeholder="tu@correo.com" required /></label>
    </div>
    {context && <div className="form-context"><Icon name="check" />Consulta: {context}</div>}
    <label><span>Cuéntame sobre tu idea</span><textarea name="message" rows={4} placeholder="Objetivo, alcance o problema que quieres resolver..." required /></label>
    <button className="button form-submit" type="submit">{sent ? 'Mensaje preparado' : 'Preparar mensaje'}<Icon name={sent ? 'check' : 'arrow'} /></button>
    <small>Se abrirá tu aplicación de correo con el mensaje listo para enviar.</small>
  </form>
}

const services = [
  { icon: 'server' as IconName, title: 'Desarrollo backend', text: 'APIs y servicios mantenibles para aplicaciones web.', items: ['Endpoints', 'Lógica de negocio', 'Conexión con bases de datos'] },
  { icon: 'web' as IconName, title: 'Desarrollo web', text: 'Estructura y estilos para experiencias web responsive.', items: ['Maquetación con HTML', 'Estilos con CSS', 'Interacción con JavaScript'] },
  { icon: 'terminal' as IconName, title: 'Node.js y Python', text: 'Soluciones backend según las necesidades del proyecto.', items: ['Servicios', 'Procesamiento de datos', 'Lógica de aplicación'] },
  { icon: 'spark' as IconName, title: 'Exploración de aplicaciones con IA', text: 'Análisis de ideas para integrar inteligencia artificial en productos digitales.', items: ['Definición del caso de uso', 'Propuesta de integración'] },
]

const technologies = [
  { icon: 'html' as IconName, name: 'HTML', text: 'Estructura de interfaces web.' },
  { icon: 'css' as IconName, name: 'CSS', text: 'Estilos y diseño responsive.' },
  { icon: 'js' as IconName, name: 'JavaScript', text: 'Lógica y desarrollo de aplicaciones web.' },
  { icon: 'node' as IconName, name: 'Node.js', text: 'Desarrollo de servicios y APIs backend.' },
  { icon: 'python' as IconName, name: 'Python', text: 'Desarrollo backend y exploración de soluciones con IA.' },
  { icon: 'database' as IconName, name: 'PostgreSQL', text: 'Modelado y gestión de bases de datos relacionales.' },
]

const projects = [
  { title: 'API para una aplicación web', problem: 'Un producto digital necesita organizar y exponer sus datos de forma segura.', approach: 'Diseño de endpoints, lógica de negocio y persistencia.', tags: ['Node.js', 'PostgreSQL', 'JavaScript'] },
  { title: 'Aplicación web con asistente inteligente', problem: 'Una idea de producto busca responder a una necesidad concreta con asistencia inteligente.', approach: 'Concepto de interfaz web y propuesta de integración de IA.', tags: ['HTML', 'CSS', 'Python'] },
  { title: 'Automatización de procesos', problem: 'Tareas repetitivas consumen tiempo y dispersan la información.', approach: 'Servicio backend de ejemplo para organizar tareas y gestionar datos.', tags: ['Python', 'PostgreSQL'] },
]

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['Inicio', 'inicio'], ['Servicios', 'servicios'], ['Tecnologías', 'tecnologias'], ['Proyectos', 'proyectos'], ['Contacto', 'contacto']]
  return <header className="nav-wrap">
    <nav className="container nav" aria-label="Navegación principal">
      <a className="brand" href="#inicio"><span>{'{ }'}</span>Maria Alejandra Torres</a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}><Icon name={open ? 'close' : 'menu'} /></button>
      <div className={`nav-links ${open ? 'open' : ''}`}>{links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contacto" onClick={() => setOpen(false)}>Hablemos</a></div>
    </nav>
  </header>
}

function App() {
  const [contactContext, setContactContext] = useState('')

  function askAboutProject(title: string) {
    setContactContext(title)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  return <div className="site-shell">
    <Nav />
    <main>
      <section className="hero container" id="inicio">
        <div className="hero-copy">
          <div className="hero-overline"><span className="eyebrow"><span className="status-dot" />DESARROLLADORA BACKEND</span><span className="overline-code">01 / PORTFOLIO</span></div>
          <h1><span className="title-line">Construyo sistemas</span><span className="title-line title-outline">que sostienen ideas</span><span className="title-line title-gradient">inteligentes.</span></h1>
          <p>Desarrollo soluciones web y servicios backend con tecnologías como Node.js y Python. Me interesa crear aplicaciones que integren inteligencia artificial de forma útil, segura y mantenible.</p>
          <div className="hero-tags"><span>BACKEND</span><span>WEB</span><span>AI EXPLORATION</span></div>
          <div className="hero-actions"><ButtonLink href="#contacto">Hablemos de tu proyecto</ButtonLink><ButtonLink href="#proyectos" secondary>Ver proyectos</ButtonLink></div>
          <div className="availability"><span className="status-dot" />Disponible para nuevos proyectos <a href="https://wa.me/573022453372?text=Hola%20Maria%20Alejandra%2C%20vi%20tu%20portafolio" target="_blank" rel="noreferrer">Contactar ahora</a></div>
        </div>
        <div className="architecture-card" aria-label="Ejemplo de flujo de una API">
          <div className="card-glow" />
          <span className="corner-mark corner-one">+</span><span className="corner-mark corner-two">+</span>
          <div className="window-bar"><span /><span /><span /><small>assistant.route</small></div>
          <div className="code-line"><b>POST</b> <code>/api/assistant</code></div>
          <div className="flow"><span><i>01</i>validar solicitud</span><span><i>02</i>procesar información</span><span><i>03</i>preparar respuesta</span></div>
          <div className="flow-footer"><span>request</span><div><i /><i /><i /></div><span>response</span></div>
        </div>
      </section>

      <div className="capability-strip" aria-label="Áreas de trabajo">
        <div className="capability-track">
          {[0, 1].map(copy => <div className="capability-set" aria-hidden={copy === 1} key={copy}>
            <span>Backend development</span><i>✦</i><span>API architecture</span><i>✦</i><span>Web experiences</span><i>✦</i><span>Smart products</span><i>✦</i><span>Data systems</span><i>✦</i>
          </div>)}
        </div>
      </div>

      <section className="section container" id="servicios">
        <SectionHeading eyebrow="SERVICIOS" title="Cómo puedo ayudarte" description="Desarrollo web y backend, con interés en explorar nuevas soluciones con inteligencia artificial." />
        <div className="service-grid">{services.map((item, index) => <article className="service-card" key={item.title}><div className="card-top"><span className="icon-box"><Icon name={item.icon} /></span><small>0{index + 1}</small></div><h3>{item.title}</h3><p>{item.text}</p><ul>{item.items.map(x => <li key={x}>{x}</li>)}</ul></article>)}</div>
      </section>

      <section className="section tech-section" id="tecnologias"><div className="container">
        <SectionHeading eyebrow="STACK" title="Tecnologías con las que trabajo" description="Mi stack actual para construir aplicaciones web y servicios backend." />
        <div className="tech-grid">{technologies.map(item => <article className="tech-card" key={item.name}><span className="tech-icon"><Icon name={item.icon} /></span><div><h3>{item.name}</h3><p>{item.text}</p></div></article>)}</div>
      </div></section>

      <section className="section container" id="proyectos">
        <SectionHeading eyebrow="TRABAJO SELECCIONADO" title="Proyectos seleccionados" description="Ejemplos del tipo de problemas que puedo resolver." />
        <div className="projects">{projects.map((item, index) => <article className="project-card" key={item.title}>
          <div className="project-index">0{index + 1}</div><div className="project-body"><span className="example-label">PROYECTO DE EJEMPLO</span><h3>{item.title}</h3><div className="project-details"><div><small>EL PROBLEMA</small><p>{item.problem}</p></div><div><small>EL ENFOQUE</small><p>{item.approach}</p></div></div><div className="project-bottom"><div>{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div><button onClick={() => askAboutProject(item.title)}>Consultar proyecto <Icon name="arrow" /></button></div></div>
        </article>)}</div>
      </section>

      <section className="section process-section"><div className="container">
        <SectionHeading eyebrow="PROCESO" title="Un proceso claro, de principio a fin" />
        <div className="process-grid">{[
          ['Entender', 'Aterrizar objetivos, usuarios y restricciones.'],
          ['Diseñar', 'Definir la estructura de la solución y cómo se organizarán los datos.'],
          ['Construir', 'Implementar en iteraciones pequeñas y revisables.'],
          ['Mejorar', 'Revisar la solución y preparar los siguientes pasos.'],
        ].map((step, i) => <article className="process-step" key={step[0]}><span>0{i + 1}</span><div className="process-line" /><h3>{step[0]}</h3><p>{step[1]}</p></article>)}</div>
      </div></section>

      <section className="section container" id="contacto">
        <div className="contact-card">
          <div className="contact-intro"><span className="eyebrow">HABLEMOS</span><h2>¿Tienes un producto o una idea en mente?</h2><p>Cuéntame qué quieres construir y exploramos juntos el siguiente paso.</p>
            <div className="contact-methods">
              <a href="mailto:alejandratq09@gmail.com"><span><Icon name="mail" /></span><div><small>EMAIL</small><strong>alejandratq09@gmail.com</strong></div></a>
              <a href="https://wa.me/573022453372?text=Hola%20Maria%20Alejandra%2C%20vi%20tu%20portafolio" target="_blank" rel="noreferrer"><span><Icon name="phone" /></span><div><small>WHATSAPP</small><strong>+57 302 245 3372</strong></div></a>
            </div>
          </div>
          <ContactForm context={contactContext} />
        </div>
      </section>
    </main>
    <a className="floating-contact" href="https://wa.me/573022453372?text=Hola%20Maria%20Alejandra%2C%20vi%20tu%20portafolio" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><Icon name="phone" /><span>Hablemos</span></a>
    <footer><div className="container footer-inner"><div><a className="brand" href="#inicio"><span>{'{ }'}</span>Maria Alejandra Torres</a><p>Desarrolladora backend con interés en inteligencia artificial</p></div><div className="footer-meta"><div><a href="mailto:alejandratq09@gmail.com">Correo</a><a href="tel:+573022453372">Teléfono</a><a href="#inicio">Volver arriba</a></div><small>2025 · Construido con intención.</small></div></div></footer>
  </div>
}

export default App
