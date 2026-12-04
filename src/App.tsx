import { useState, useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, MapPin, Menu, X } from 'lucide-react'

type Project = { name: string; category: string; year: string; description: string; stack: string[]; repo: string; live?: string; mark: string; tone: string; featured?: boolean }
const projects: Project[] = [
  { name: 'TESO Engine', category: 'Full-Stack & Mobile', year: '2026', description: 'An adaptive learning and real-time exam platform. Live rooms, synchronized timers, automated scoring, and a multilingual PDF-to-paper workflow.', stack: ['Next.js', 'FastAPI', 'Socket.IO', 'PostgreSQL'], repo: 'https://github.com/nayanajithRajapaksha', mark: 'T', tone: 'mint', featured: true },
  { name: 'TESO AI', category: 'AI & Agents', year: '2026', description: 'A dedicated exam and knowledge engine with multi-provider LLM routing, vector retrieval, and asynchronous document ingestion.', stack: ['Python', 'FastAPI', 'RAG', 'PostgreSQL'], repo: 'https://github.com/nayanajithRajapaksha', mark: '✳', tone: 'purple', featured: true },
  { name: 'Serendib Trails', category: 'AI & Agents', year: '2026', description: 'A multi-agent travel planning and booking platform that builds budget-aware itineraries with human approval and live map routes.', stack: ['LangGraph', 'ASP.NET Core', 'Gemini', 'Flutter'], repo: 'https://github.com/IT24101200/AI-Travel-Planning-Booking-Management-System', mark: 'S', tone: 'orange' },
  { name: 'CareMate', category: 'Full-Stack & Mobile', year: '2026', description: 'Maternal and child healthcare coordination across families, midwives, and clinics, with reminders and multilingual support.', stack: ['React Native', 'Node.js', 'PostgreSQL', 'Expo'], repo: 'https://github.com/nayanajithRajapaksha/CareMateApp', live: 'https://caremateappweb.onrender.com', mark: 'C', tone: 'pink' },
  { name: 'NeuroLearn', category: 'AI & Agents', year: '2026', description: 'A voice-connected AI learning companion and LMS. Built with a four-person team in a 12-hour hackathon; 2nd runner-up at Innohack ’26.', stack: ['Next.js', 'Whisper', 'RAG', 'Node.js'], repo: 'https://github.com/nayanajithRajapaksha', mark: 'N', tone: 'blue' },
  { name: 'DataLens', category: 'ML & Data', year: '2026', description: 'A natural-language data tutor that connects spreadsheets and SQL databases to an agent for insights and visual explanations.', stack: ['LangGraph', 'FastAPI', 'Pandas', 'PostgreSQL'], repo: 'https://github.com/nayanajithRajapaksha/DataLens', mark: 'D', tone: 'yellow' },
  { name: 'QuickBite', category: 'Full-Stack & Mobile', year: '2026', description: 'A smart campus pre-ordering app that helps students find available meals and pick up lunch between lectures.', stack: ['React Native', 'Express', 'MongoDB', 'JWT'], repo: 'https://github.com/nayanajithRajapaksha/QuickBite', mark: 'Q', tone: 'orange' },
  { name: 'WAIS', category: 'ML & Data', year: '2026', description: 'A real-time market activity research prototype using anomaly scoring and a paper-trading simulator. No live order execution.', stack: ['Python', 'Asyncio', 'Scikit-learn', 'Streamlit'], repo: 'https://github.com/nayanajithRajapaksha', mark: 'W', tone: 'mint' },
  { name: 'Vehicle-IQ', category: 'ML & Data', year: '2026', description: 'A vehicle price prediction web app with gradient boosting, aligned preprocessing, user accounts, and saved prediction history.', stack: ['Python', 'Scikit-learn', 'Flask', 'SQLite'], repo: 'https://github.com/nayanajithRajapaksha/Vehicle-IQ', mark: 'V', tone: 'purple' },
  { name: 'SovereignQA', category: 'AI & Agents', year: '2026', description: 'A state-driven compliance audit prototype that passes structured data through analyst, auditor, and executive stages.', stack: ['Python', 'Pydantic', 'Asyncio', 'Streamlit'], repo: 'https://github.com/nayanajithRajapaksha/SovereignQA', mark: 'S', tone: 'blue' },
  { name: 'Sell & Buy Property', category: 'Full-Stack & Mobile', year: '2025', description: 'A real estate listing and management application with property search, CRUD workflows, and user authentication.', stack: ['Java', 'SQL', 'HTML', 'CSS'], repo: 'https://github.com/nayanajithRajapaksha', mark: '⌂', tone: 'yellow' },
]
const filters = ['All', 'AI & Agents', 'Full-Stack & Mobile', 'ML & Data']
const email = 'nayanajithrajapaksha75@gmail.com'

function App() {
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const [menu, setMenu] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.section-heading, .filter-row, .project-card, .about-intro, .about-details, .detail-block, .timeline-item, .contact-content > .eyebrow, .contact-content > h2, .contact-content > p, .contact-actions, .contact-form, .contact-grid',
    )
    targets.forEach((target, index) => {
      target.classList.add('reveal-on-scroll')
      if (target.classList.contains('project-card')) {
        target.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`)
      }
    })

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${email}` }
  }

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`From: ${data.get('name')} (${data.get('reply')})\n\n${data.get('message')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return <>
    <div className="cursor-glow" ref={cursorRef} />
    <header className="nav-wrap"><nav className="nav shell"><a href="#top" className="wordmark" aria-label="Chathuranga Nayanajith home"><span className="mark">cn</span><span>CHATHURANGA<br/><b>NAYANAJITH</b></span></a><button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label="Toggle navigation">{menu ? <X/> : <Menu/>}</button><div className={`nav-links ${menu ? 'open' : ''}`}><a href="#work" onClick={() => setMenu(false)}>Work</a><a href="#about" onClick={() => setMenu(false)}>About</a><a href="#experience" onClick={() => setMenu(false)}>Experience</a><a href="#contact" className="nav-cta" onClick={() => setMenu(false)}>Let’s talk <ArrowUpRight size={15}/></a></div></nav></header>
    <main id="top">
      <section className="hero shell"><div className="hero-copy"><div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/></div><h1><span className="hero-title-wide">Building<br/>software<br/>with <em>purpose.</em></span><span className="hero-title-narrow">Building<br/>software<br/>with <em>purpose.</em></span></h1><p className="hero-lede">I’m Chathuranga, a full-stack and applied AI engineer turning complex problems into useful, considered products.</p><div className="hero-actions"><a className="button button-solid" href="#work">Explore my work <ArrowDownRight size={17}/></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div><div className="hero-meta"><span><MapPin size={14}/> Malabe, Sri Lanka</span><span className="meta-divider"/><span>BSc (Hons) IT · AI</span></div></div><div className="hero-art" aria-label="Abstract project preview collage"><div className="art-grid"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><span>cn</span><i/></div><span className="art-label label-a">SYSTEMS / 01</span><span className="art-label label-b">AI × HUMAN</span><span className="art-coordinate">6°54' N<br/>79°58' E</span><span className="art-cross cross-a">+</span><span className="art-cross cross-b">+</span></div><a className="scroll-note" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a></section>
      <section className="ticker" aria-label="Project showcase"><div className="ticker-track">{[...projects, ...projects].map((p,i)=><a className="ticker-project" href="#work" key={`${p.name}-${i}`}><span className={`ticker-thumb ${p.tone}`}><b>{p.mark}</b><i>{String((i % projects.length)+1).padStart(2,'0')}</i></span><span className="ticker-caption">{p.name}<small>{p.category}</small></span></a>)}</div></section>
      <section id="work" className="section shell"><div className="section-heading"><div><div className="eyebrow">SELECTED WORK <span className="eyebrow-line"/></div><h2>Things I’ve <em>built.</em></h2></div><p className="section-aside">A mix of real products, ambitious prototypes, and experiments in making technology more useful.</p></div><div className="filter-row" role="group" aria-label="Filter projects">{filters.map((f) => <button key={f} className={`filter ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}<span>{f === 'All' ? projects.length : projects.filter(p => p.category === f).length}</span></button>)}</div><div className="project-grid">{visible.map((p,i)=><article className={`project-card ${p.featured ? 'featured' : ''}`} key={p.name} style={{'--order': i} as React.CSSProperties}><div className={`project-visual ${p.tone}`}><div className="visual-noise"/><span className="project-index">PROJECT / {String(projects.indexOf(p)+1).padStart(2,'0')}</span><div className="project-glyph">{p.mark}</div><div className="visual-bottom"><span>{p.category}</span><span>{p.year}</span></div></div><div className="project-info"><div className="project-title"><h3>{p.name}</h3><a href={p.repo} target="_blank" rel="noreferrer" aria-label={`View ${p.name} repository`}><ArrowUpRight size={17}/></a></div><p>{p.description}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="card-links"><a href={p.repo} target="_blank" rel="noreferrer"><Github size={14}/> Repo <ArrowUpRight size={13}/></a>{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live <ArrowUpRight size={13}/></a>}</div></div></article>)}</div></section>
      <section id="about" className="about-section"><div className="shell about-layout"><div className="about-intro"><div className="eyebrow">A LITTLE ABOUT ME <span className="eyebrow-line"/></div><h2>Curious by nature.<br/><em>Engineer by craft.</em></h2><p>I’m an IT undergraduate specializing in Artificial Intelligence at SLIIT. I enjoy working across the stack—from shaping a clear interface to building the systems and models behind it.</p><p>I care about thoughtful engineering: software that is dependable, useful, and made with the people who will use it in mind.</p><a className="text-link" href="#contact">Let’s make something matter <ArrowRight size={16}/></a></div><div className="about-details"><div className="detail-block"><span className="detail-label">CURRENTLY STUDYING</span><h3>Information Technology<br/><span>Specializing in Artificial Intelligence</span></h3><p>Sri Lanka Institute of Information Technology · Expected July 2028</p></div><div className="detail-block"><span className="detail-label">OUTSIDE THE EDITOR</span><div className="interest-list"><span>Portrait drawing</span><span>Hiking & camping</span><span>Robotics & automation</span></div></div><div className="detail-block"><span className="detail-label">TOOLS I REACH FOR</span><div className="tool-cloud"><span>TypeScript</span><span>React / Next.js</span><span>Python</span><span>FastAPI</span><span>PostgreSQL</span><span>LLMs & RAG</span><span>Docker</span><span>Node.js</span></div></div></div></div></section>
      <section id="experience" className="section shell experience-section"><div className="section-heading"><div><div className="eyebrow">WHERE I’VE BEEN <span className="eyebrow-line"/></div><h2>Experience & <em>growth.</em></h2></div><p className="section-aside">Learning through collaboration, shipping real software, and asking better questions.</p></div><div className="timeline">{[
        {role:'Intern AI Engineer',company:'Guardian Solutions',place:'Kandy, Sri Lanka',date:'NOV 2026 — PRESENT',desc:'Developing and debugging applied AI services, REST APIs, and LLM/RAG workflows in Python. Working with senior engineers on data processing and modular delivery.'},
        {role:'Co-Developer · Full-Stack & AI Engineer',company:'TESO.LK',place:'EdTech Startup · Sri Lanka',date:'JUN 2026 — PRESENT',desc:'Co-architecting an adaptive learning and exam platform. Built real-time Socket.IO exam rooms, multilingual PDF OCR pipelines, and multi-provider LLM and vector retrieval services.'},
        {role:'Intern Software Engineer',company:'EGoTechworld (Pvt) Ltd',place:'Mawanella, Sri Lanka',date:'JUL 2026 — NOV 2026',desc:'Developed full-stack features, REST APIs, and relational schemas with React, Node.js, TypeScript, and SQL. Contributed fixes and improvements through team code reviews.'},
      ].map((e,i)=><article className="timeline-item" key={e.company}><div className="timeline-marker"><span>0{i+1}</span><i/></div><div className="timeline-main"><div className="timeline-top"><div><h3>{e.role}</h3><p className="company">{e.company} <span>· {e.place}</span></p></div><time>{e.date}</time></div><p className="timeline-desc">{e.desc}</p></div></article>)}</div></section>
      <section id="contact" className="contact-section"><div className="shell contact-content"><div className="eyebrow">HAVE A GOOD ONE IN MIND? <span className="eyebrow-line"/></div><h2>Let’s build<br/><em>what’s next.</em></h2><p>I’m open to interesting projects, internships, and conversations about applied AI and software engineering.</p><div className="contact-actions"><a className="button button-light" href={`mailto:${email}`}>Start a conversation <ArrowUpRight size={17}/></a><button className="button button-outline" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={15}/>} {copied ? 'Email copied' : 'Copy email'}</button></div><form className="contact-form" onSubmit={sendMessage}><label>Your name<input name="name" required autoComplete="name" placeholder="Jane Smith"/></label><label>Your email<input name="reply" type="email" required autoComplete="email" placeholder="jane@example.com"/></label><label className="message-field">Your message<textarea name="message" required rows={3} placeholder="Tell me a little about what you have in mind…"/></label><button className="button button-light" type="submit">Prepare email <ArrowUpRight size={16}/></button></form><div className="contact-grid"><div><span className="detail-label">EMAIL</span><button className="contact-value copy-value" onClick={copyEmail}>{email}<Copy size={14}/></button></div><div><span className="detail-label">PHONE</span><a className="contact-value" href="tel:+94760836384">+94 76 083 6384 <ArrowUpRight size={14}/></a></div><div><span className="detail-label">BASED IN</span><span className="contact-value">Malabe, Colombo, Sri Lanka</span></div><div><span className="detail-label">ELSEWHERE</span><div className="socials"><a href="https://github.com/nayanajithRajapaksha" target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/nayanajith-rajapaksha" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn <ArrowUpRight size={13}/></a></div></div></div></div></section>
    </main><footer className="footer"><div className="shell footer-inner"><a href="#top" className="wordmark footer-brand"><span className="mark">cn</span><span>CHATHURANGA<br/><b>NAYANAJITH</b></span></a><span>Designed & built with care <i>✳</i> © 2026</span><a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={13}/></a></div></footer>
  </>
}
export default App
