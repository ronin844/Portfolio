import React, { useState, useRef, useEffect, useCallback } from 'react'
import {
  LuMenu, LuArrowUpRight, LuArrowLeft, LuArrowRight,
  LuGithub, LuLinkedin, LuCode, LuChefHat, LuTerminal,
  LuExternalLink, LuYoutube
} from 'react-icons/lu'
import portrait from './assets/images/IMAGE_3.png'
import jsLanding from './assets/images/jeevan-setu/landing.png'
import jsPatient from './assets/images/jeevan-setu/patient.png'
import jsDoctor from './assets/images/jeevan-setu/doctor.png'
import jsPharmacy from './assets/images/jeevan-setu/pharmacy.png'
import ragApp from './assets/images/BAJAJ/rag-app.png'
import ragFlow from './assets/images/BAJAJ/workflow.png'
import sketchLobby from './assets/images/SketchSpace/lobby.png'
import sketchRoom from './assets/images/SketchSpace/room.png'
import mdCode from './assets/images/Market_data_handler/code.png'
import mdDemo from './assets/images/Market_data_handler/demo.gif'


/* ============================================================
   Content — sourced from Prasoon Singh's resume
   ============================================================ */

const EMAIL = 'prasoonofficial48@gmail.com'

// ┌─────────────────────────────────────────────────────────────────────┐
// │ CONTACT FORM: paste your free Web3Forms access key below.            │
// │ Get one in 30s: https://web3forms.com → enter your email → they      │
// │ email you an access key. Submissions then arrive in that inbox.      │
// │ Until you paste a real key, the form will show a friendly error.     │
// └─────────────────────────────────────────────────────────────────────┘
const WEB3FORMS_ACCESS_KEY = 'f40bec61-c350-444d-ac16-5aabda75560a'

const SOCIALS = [
  { label: 'GitHub', icon: 'github', href: 'https://github.com/ronin844' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/prasoonsingh08/' },
  { label: 'LeetCode', icon: 'code', href: 'https://leetcode.com/u/pras_oon48/' },
  { label: 'CodeChef', icon: 'chef-hat', href: 'https://www.codechef.com/users/ronin84' },
  { label: 'Codeforces', icon: 'terminal', href: 'https://codeforces.com/profile/roni_n48' }
]

const ICONS = { github: LuGithub, linkedin: LuLinkedin, code: LuCode, 'chef-hat': LuChefHat, terminal: LuTerminal }

const ACHIEVEMENTS = [
  { value: '1000+', label: 'DSA problems solved' },
  { value: 'Top 5%', label: 'LeetCode Contest 485' },
  { value: '3★', label: 'CodeChef · 1607 peak' },
  { value: '8.53', label: 'CGPA / 10' }
]

const EXPERIENCE = [
  {
    org: 'Pollux Engineering',
    role: 'Product Intern — BOAS client',
    note: 'QA of end-to-end AI fashion image-generation workflows; logged reproducible defects and flagged errors pre-production to cut downstream rework.',
    dates: 'May — Jul 2026',
    link: 'https://drive.google.com/file/d/1qaUP1zaKvkmPmRUoqowk8LZSkiniweYT/view?usp=sharing',
    linkLabel: 'Certificate'
  },
  {
    org: 'GeeksforGeeks',
    role: 'Competitive Programming Co-head',
    note: 'Organised 5+ coding contests engaging 300+ participants across the campus community.',
    dates: '2024 — 2026'
  }
]

const PROJECTS_BASE = [
  {
    title: 'Jeevan Setu', category: 'Healthcare platform', year: '2025', role: 'Full-stack · team (SIH)', duration: '10 weeks',
    live: 'https://jeevansetu-sih2025.vercel.app/en', github: 'https://github.com/Harsh-Kumar14/SIH-main_frontend',
    hero: jsLanding, gallery: [{ src: jsPatient }, { src: jsDoctor }, { src: jsPharmacy }],
    desc: 'A patient-to-provider platform with AI symptom analysis, real-time consultations, digital prescriptions and appointment scheduling — no paperwork detour.',
    tags: ['Next.js', 'React', 'Node.js', 'API Integration'], stack: 'Next.js · React · Node.js',
    sections: [
      { num: '01', head: 'Problem', body: 'Patients, doctors and pharmacies coordinate across phone calls, paper files and spreadsheets. Nothing is queryable, and nothing is auditable.' },
      { num: '02', head: 'Solution', body: 'One record per patient, one queue per clinic, and role-scoped views so front desk, doctor and patient each see only what they need.' },
      { num: '03', head: 'Architecture', body: 'Next.js app router for the surface, a Node service for scheduling, records and secure auth, with AI symptom analysis wired into the intake flow.' },
      { num: '04', head: 'Implementation', body: 'Real-time consultations and chat over a persistent connection; digital prescriptions and appointments flow through a single scheduling service.' },
      { num: '05', head: 'Results', body: 'Booking dropped from a multi-minute phone call to under a minute, with every consultation and prescription captured in one auditable record.' }
    ]
  },
  {
    title: 'RAG Agent', category: 'Applied AI', year: '2025', role: 'AI engineer', duration: '6 weeks',
    live: 'https://bajaj-hackerrx-backend.vercel.app/', github: 'https://github.com/ronin844/Bajaj_Hackerrx_backend',
    hero: ragApp, gallery: [{ src: ragFlow, fit: 'contain', wide: true }],
    desc: 'A retrieval-augmented claim-approval agent, built for Bajaj HackRx 6.0, that reads policy documents and drafts a decision with its source clauses attached.',
    tags: ['LangChain', 'Gemini', 'Pinecone', 'FastAPI'], stack: 'LangChain · Gemini · Pinecone · FastAPI',
    sections: [
      { num: '01', head: 'Problem', body: 'Claim decisions depend on clauses buried across long policy PDFs. Reviewers spend most of their time finding the clause, not judging the claim.' },
      { num: '02', head: 'Solution', body: 'Chunk and embed the policy corpus, retrieve the clauses that actually govern a claim, and make the model cite them in its draft decision.' },
      { num: '03', head: 'Architecture', body: 'FastAPI query endpoints, a Pinecone vector store for semantic search, and Gemini for synthesis, orchestrated through a LangChain retrieval graph.' },
      { num: '04', head: 'Implementation', body: 'Tuned chunk size and retrieval depth across 10+ scenarios to reduce hallucination, returning the source policy clauses behind each decision.' },
      { num: '05', head: 'Results', body: 'Every draft ships with clause-level citations, which makes the output explainable and auditable instead of merely plausible.' }
    ]
  },
  {
    title: 'SketchSpace', category: 'Real-time collaboration', year: '2026', role: 'Full-stack engineer', duration: '6–7 weeks',
    live: '#', github: 'https://github.com/ronin844/SketchSpace',
    hero: sketchLobby, gallery: [{ src: sketchRoom }],
    desc: 'A collaborative whiteboard where multiple users draw, chat and edit simultaneously across multi-page canvases, with state that survives a dropped connection.',
    tags: ['React', 'TypeScript', 'Socket.IO', 'MongoDB'], stack: 'React · TypeScript · Node · Socket.IO · MongoDB',
    sections: [
      { num: '01', head: 'Problem', body: 'Shared drawing surfaces break in the boring ways: reconnects lose strokes, and two people editing one board fight each other.' },
      { num: '02', head: 'Solution', body: 'Live WebSocket synchronisation of stroke, undo/redo and page-management events, with role-based access control for host, editor and viewer.' },
      { num: '03', head: 'Architecture', body: 'React + TypeScript canvas client, an Express + Socket.IO server, and MongoDB persistence with an in-memory fallback for zero-config local development.' },
      { num: '04', head: 'Implementation', body: 'Granular permission toggles per role, plus resolving production-grade connectivity issues including DNS-based MongoDB Atlas failures for reliable persistence.' },
      { num: '05', head: 'Results', body: 'Rooms restore full state on rejoin and stay in sync across concurrent users, with board and message data durable across restarts.' }
    ]
  },
  {
    title: 'Market Data Feed Handler', category: 'Systems / C++', year: '2025', role: 'Systems engineer', duration: '5 weeks',
    live: '#', github: 'https://github.com/ronin844/Market_Data_Feed_Handler', demo: 'https://youtu.be/BgulRV9hDXU',
    hero: mdCode, gallery: [{ src: mdDemo }],
    desc: 'A real-time UDP market-data receiver with a producer-consumer pipeline and live order-book reconstruction at sub-millisecond latency.',
    tags: ['C++17', 'Winsock2', 'Multithreading', 'UDP'], stack: 'C++17 · Winsock2 · Multithreading · UDP Sockets',
    sections: [
      { num: '01', head: 'Problem', body: 'Exchange feeds arrive as a firehose of UDP packets. Parsing them serially drops packets; the order book has to stay correct at line rate.' },
      { num: '02', head: 'Solution', body: 'A producer-consumer pipeline using std::thread, std::mutex and condition variables so receiving and processing never block each other.' },
      { num: '03', head: 'Architecture', body: 'A UDP receiver thread hands packets to a processing thread; live order-book reconstruction of bid/ask levels is maintained via std::map.' },
      { num: '04', head: 'Implementation', body: 'Sustained 120+ packets/sec with sub-millisecond latency, validated over a college LAN with 2+ simultaneous exchange-to-handler connections.' },
      { num: '05', head: 'Results', body: 'A reliable cross-device feed handler that keeps the order book accurate under load, with clean separation between transport and book logic.' }
    ]
  }
]

// Display order (numbering follows this order automatically)
const PROJECT_ORDER = ['SketchSpace', 'Market Data Feed Handler', 'RAG Agent', 'Jeevan Setu']
const PROJECTS = PROJECT_ORDER.map((title, i) => ({
  ...PROJECTS_BASE.find(p => p.title === title),
  num: '0' + (i + 1)
}))

const SKILL_GROUPS = [
  { num: '01', name: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript', 'MATLAB'] },
  { num: '02', name: 'Frontend', items: ['React', 'Next.js', 'CSS3', 'Responsive UI'] },
  { num: '03', name: 'Backend & Web', items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT'] },
  { num: '04', name: 'AI / LLM', items: ['LangChain', 'Gemini API', 'Google Generative AI', 'Pinecone', 'RAG'] },
  { num: '05', name: 'Libraries', items: ['NumPy', 'Pandas', 'Matplotlib', 'PySpark', 'scikit-learn'] },
  { num: '06', name: 'Tools & Platforms', items: ['Git', 'GitHub', 'Postman', 'Jupyter', 'LaTeX', 'Winsock2'] }
]

const SERVICES = [
  { num: '01', title: 'Full-stack development', desc: 'Product surfaces and the services behind them, built to be handed over rather than admired.', tech: 'React · Next.js · Node · Express · MongoDB' },
  { num: '02', title: 'AI engineering', desc: 'Retrieval-augmented agents and LLM applications that behave predictably on real, messy data.', tech: 'RAG · Embeddings · LangChain · Gemini · Pinecone' },
  { num: '03', title: 'Backend engineering', desc: 'APIs, auth, data modelling and the unglamorous work that decides whether a system stays up.', tech: 'FastAPI · REST · JWT · MongoDB' },
  { num: '04', title: 'Systems & problem solving', desc: 'Low-level, latency-sensitive code and the algorithmic instinct sharpened by 1000+ problems.', tech: 'C++ · Multithreading · Sockets · DSA' }
]

const COURSEWORK = ['DSA', 'Operating Systems', 'DBMS', 'Computer Networks', 'Linear Algebra', 'Probability & Statistics', 'Financial Engineering', 'OOP']

const SCHOOLING = [
  { org: 'CBSE Board', level: 'Senior Secondary', note: 'Class XII · 81%', dates: '2022' },
  { org: 'CBSE Board', level: 'Secondary', note: 'Class X · 88%', dates: '2020' }
]

const PAGES = [
  ['home', 'Home'], ['about', 'About'], ['experience', 'Experience'],
  ['projects', 'Projects'], ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact']
]

const EASE_MS = 620

/* ============================================================
   Design-system primitives (Button / Tag / Input / Slot)
   ============================================================ */

const BTN_SIZES = {
  sm: { padding: '8px 16px', font: "500 14px/1 var(--font-sans)" },
  md: { padding: '12px 24px', font: 'var(--text-button)' }
}

function Button({ variant = 'dark', size = 'md', href, children, onClick, style, ...rest }) {
  const [hover, setHover] = useState(false)
  const [press, setPress] = useState(false)
  const s = BTN_SIZES[size] || BTN_SIZES.md
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    padding: s.padding, font: s.font, borderRadius: 'var(--radius-pill)',
    border: '1px solid transparent', textDecoration: 'none', cursor: 'pointer',
    transition: 'background-color var(--dur-base) var(--ease), color var(--dur-base) var(--ease), border-color var(--dur-base) var(--ease)',
    minHeight: 44, boxSizing: 'border-box', whiteSpace: 'nowrap'
  }
  const variants = {
    dark: { background: press ? '#000' : hover ? '#242628' : 'var(--black)', color: 'var(--white)' },
    secondary: { background: hover ? 'var(--surface-hover)' : 'transparent', color: 'var(--text)', borderColor: 'var(--border)' }
  }
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setPress(false) }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)}
      style={{ ...base, ...(variants[variant] || variants.secondary), ...style }} {...rest}
    >{children}</Tag>
  )
}

function Tag({ children }) {
  const [hover, setHover] = useState(false)
  return (
    <span
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', padding: '6px 14px',
        font: 'var(--text-body-sm)', borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border)',
        background: hover ? 'var(--surface-hover)' : 'transparent',
        color: 'var(--text-secondary)', transition: 'var(--transition)'
      }}
    >{children}</span>
  )
}

function Input({ label, placeholder, multiline, rows = 4, name, type = 'text', value, onChange, required }) {
  const [focus, setFocus] = useState(false)
  const field = {
    width: '100%', padding: '12px 14px', font: 'var(--text-body)', color: 'var(--text)',
    background: 'var(--surface)', border: 'none', outline: 'none', borderRadius: 'inherit',
    resize: multiline ? 'vertical' : undefined, boxSizing: 'border-box', fontFamily: 'var(--font-sans)'
  }
  const shared = { name, placeholder, value, onChange, required, onFocus: () => setFocus(true), onBlur: () => setFocus(false), style: field }
  return (
    <label style={{ display: 'block' }}>
      <span style={{ display: 'block', font: 'var(--text-caption)', letterSpacing: 'var(--text-caption-ls)', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-sm)' }}>{label}</span>
      <span style={{
        display: 'flex', alignItems: 'center', background: 'var(--surface)',
        border: '1px solid ' + (focus ? 'var(--ink-deepest)' : 'var(--border)'),
        borderRadius: 'var(--radius-md)', transition: 'var(--transition)'
      }}>
        {multiline
          ? <textarea rows={rows} {...shared} />
          : <input type={type} {...shared} />}
      </span>
    </label>
  )
}

const CAP = { font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', textTransform: 'uppercase', color: '#8d8d8d' }
const H1 = { margin: '0 0 56px', fontSize: 'clamp(40px,8.6vw,132px)', lineHeight: .9, letterSpacing: '-0.045em', fontWeight: 700, textTransform: 'uppercase' }

function ProjImg({ src, alt, fit = 'cover' }) {
  if (fit === 'natural') return <img src={src} alt={alt || ''} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
  return <img src={src} alt={alt || ''} loading="lazy" style={{ width: '100%', height: '100%', objectFit: fit, objectPosition: 'top center', display: 'block' }} />
}

function Slot({ label }) {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e2e4dd' }}>
      <span style={{ ...CAP }}>{label}</span>
    </div>
  )
}

function SocialLink({ s }) {
  const IconEl = ICONS[s.icon] || LuCode
  return (
    <a data-social="" href={s.href} target="_blank" rel="noreferrer" style={{
      display: 'inline-flex', alignItems: 'center', gap: 9, padding: '10px 18px',
      border: '1px solid rgba(0,0,0,.09)', borderRadius: 112, background: '#fff',
      textDecoration: 'none', color: '#000', font: "400 14px/1 'Schibsted Grotesk',sans-serif",
      transition: 'transform .35s cubic-bezier(.76,0,.24,1),background .35s ease'
    }}>
      <IconEl size={15} strokeWidth={2} />{s.label}
    </a>
  )
}

/* ============================================================
   App
   ============================================================ */

export default function App() {
  const [route, setRoute] = useState('home')
  const [index, setIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', brief: '' })
  const [formStatus, setFormStatus] = useState(null) // null | 'sending' | 'success' | 'error'
  const veilRef = useRef(null)
  const labelRef = useRef(null)

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const onFormChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  async function handleContactSubmit(e) {
    e.preventDefault()
    if (formStatus === 'sending') return
    setFormStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'Portfolio enquiry from ' + (form.name || 'a visitor'),
          from_name: form.name || 'Portfolio visitor',
          name: form.name,
          email: form.email,
          message: form.brief
        })
      })
      const data = await res.json()
      if (data.success) { setFormStatus('success'); setForm({ name: '', email: '', brief: '' }) }
      else setFormStatus('error')
    } catch (err) { setFormStatus('error') }
  }

  /* Reveal-on-scroll / hero-line / portrait entrance animations.
     Pass replay=true to reset them and play again (used when re-clicking the active page). */
  const playReveals = useCallback((replay = false) => {
    const isReduced = reduced()
    const show = (n, delay) => setTimeout(() => { n.dataset.shown = '1' }, isReduced ? 0 : delay)
    const observe = (selector, stagger) => {
      const nodes = Array.from(document.querySelectorAll(selector)).filter(n => !n._obs)
      if (!nodes.length) return
      nodes.forEach(n => { n._obs = true })
      if (isReduced) { nodes.forEach(n => show(n, 0)); return }
      const delayFor = n => Math.max(0, Math.min(
        Array.from(n.parentElement.children).filter(c => c.matches(selector)).indexOf(n), 6)) * stagger
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return
        show(e.target, delayFor(e.target)); io.unobserve(e.target)
      }), { rootMargin: '0px 0px -14% 0px', threshold: 0.05 })
      nodes.forEach(n => io.observe(n))
      requestAnimationFrame(() => nodes.forEach(n => {
        if (n.dataset.shown) return
        const r = n.getBoundingClientRect()
        if (r.top < window.innerHeight && r.bottom > 0) { io.unobserve(n); show(n, delayFor(n)) }
      }))
    }
    if (replay) {
      const nodes = ['[data-lines]', '[data-reveal]', '[data-portrait]'].flatMap(s => Array.from(document.querySelectorAll(s)))
      nodes.forEach(n => { n.setAttribute('data-noanim', ''); delete n.dataset.shown; n._obs = false })
      void document.body.offsetHeight // reflow so the hidden state snaps in without a fade-out
      nodes.forEach(n => n.removeAttribute('data-noanim'))
    }
    observe('[data-lines]', 60)
    observe('[data-reveal]', 80)
    const p = document.querySelector('[data-portrait]')
    if (p && !p._obs) { p._obs = true; show(p, 420) }
  }, [])

  function go(nextRoute, nextIndex, label) {
    if (nextRoute === route && nextIndex === index) {
      setMenuOpen(false)
      window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })
      playReveals(true)
      return
    }
    const veil = veilRef.current, tag = labelRef.current
    const commit = () => { setRoute(nextRoute); setIndex(nextIndex); setMenuOpen(false); window.scrollTo(0, 0) }
    if (!veil || reduced()) { commit(); return }
    if (tag) tag.textContent = label || ''
    veil.style.transition = 'transform ' + EASE_MS + 'ms cubic-bezier(.76,0,.24,1)'
    veil.style.transform = 'translateY(0)'
    setTimeout(() => {
      commit()
      requestAnimationFrame(() => { veil.style.transform = 'translateY(-100%)' })
      setTimeout(() => { veil.style.transition = 'none'; veil.style.transform = 'translateY(100%)' }, EASE_MS + 40)
    }, EASE_MS)
  }

  /* Motion wiring — reveal-on-scroll, hero fade, magnetic buttons, card hovers.
     Ported from the design system's DCLogic. Runs after each route render. */
  useEffect(() => {
    const isReduced = reduced()

    playReveals(false)

    document.querySelectorAll('[data-magnetic]').forEach(n => {
      if (n._done) return; n._done = true
      n.addEventListener('mousemove', e => {
        if (isReduced) return
        const r = n.getBoundingClientRect()
        n.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.14) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2) + 'px)'
      })
      n.addEventListener('mouseleave', () => { n.style.transform = 'none' })
    })

    document.querySelectorAll('[data-card]').forEach(n => {
      if (n._done) return; n._done = true
      const zoom = n.querySelector('[data-zoom]'), shift = n.querySelector('[data-shift]'), arrow = n.querySelector('[data-arrow]')
      n.addEventListener('mouseenter', () => {
        if (zoom && !isReduced) zoom.style.transform = 'scale(1.04)'
        if (shift && !isReduced) shift.style.transform = 'translateX(10px)'
        if (arrow) { arrow.style.background = '#000'; arrow.style.color = '#fff'; if (!isReduced) arrow.style.transform = 'translate(4px,-4px)' }
      })
      n.addEventListener('mouseleave', () => {
        if (zoom) zoom.style.transform = 'none'
        if (shift) shift.style.transform = 'none'
        if (arrow) { arrow.style.background = '#fff'; arrow.style.color = 'inherit'; arrow.style.transform = 'none' }
      })
    })
  }, [route, index])

  const goHome = () => go('home', index, 'Home')
  const goContact = () => go('contact', index, 'Contact')
  const goProjects = () => go('projects', index, 'Selected work')
  const current = PROJECTS[index]
  const next = (index + 1) % PROJECTS.length
  const isProjectsActive = r => r === 'projects' || r === 'detail'

  const monoLabel = { font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', textTransform: 'uppercase', color: '#8d8d8d' }

  return (
    <div style={{ position: 'relative', background: '#f4f6f4', color: '#000', font: "400 16px/1.55 'Schibsted Grotesk',system-ui,sans-serif", minHeight: '100vh', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>

      {/* drifting background */}
      <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: '-20%', background: 'radial-gradient(42% 38% at 22% 18%,rgba(0,0,0,.055),transparent 70%),radial-gradient(38% 34% at 78% 32%,rgba(0,0,0,.04),transparent 70%),radial-gradient(50% 40% at 50% 96%,rgba(0,0,0,.05),transparent 72%)', animation: 'drift 48s ease-in-out infinite' }} />
      </div>

      {/* page-transition veil */}
      <div ref={veilRef} aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 90, background: '#f4f6f4', transform: 'translateY(100%)', pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span ref={labelRef} style={{ font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', textTransform: 'uppercase', color: '#8d8d8d' }} />
      </div>

      {/* header */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(244,246,244,.82)', backdropFilter: 'blur(14px)', borderBottom: '1px solid rgba(0,0,0,.09)' }}>
        <div data-wrap="" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 24, paddingTop: 16, paddingBottom: 16 }}>
          <span data-avail="" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', border: '1px solid rgba(0,0,0,.09)', borderRadius: 112, background: '#fff', font: "400 13px/1 'Schibsted Grotesk',sans-serif", whiteSpace: 'nowrap' }}>
            <span style={{ width: 7, height: 7, borderRadius: 9999, background: '#2f8f4e', boxShadow: '0 0 0 3px rgba(47,143,78,.18)' }} />Open to SDE / SWE roles & internships
          </span>
          <button data-wordmark="" onClick={goHome} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: "700 18px/1 'Schibsted Grotesk',sans-serif", letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#000' }}>Prasoon Singh</button>
          <nav data-links="" data-open={menuOpen ? '1' : '0'}>
            {PAGES.map(([key, label]) => (
              <button key={key} data-navlink="" data-on={(route === key || (key === 'projects' && isProjectsActive(route))) ? '1' : '0'} onClick={() => go(key, index, label)}>{label}</button>
            ))}
          </nav>
          <Button variant="dark" size="sm" onClick={goContact} data-cta="" style={{ minHeight: 40 }}>Let's Talk</Button>
          <button data-burger="" onClick={() => setMenuOpen(o => !o)} aria-label="Menu" style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: 9999, border: '1px solid rgba(0,0,0,.09)', background: '#fff', cursor: 'pointer' }}><LuMenu size={18} /></button>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 1, flex: 1 }}>

        {/* HOME */}
        {route === 'home' && (
          <section data-wrap="" data-hero="" style={{ paddingTop: 'clamp(24px,4vh,56px)', paddingBottom: 'clamp(24px,4vh,48px)', minHeight: 'calc(100svh - 73px)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
            <h1 data-lines="" data-heroname="" style={{ margin: 0, fontSize: 'clamp(30px,9.1vw,152px)', lineHeight: .9, letterSpacing: '-0.045em', textTransform: 'uppercase', display: 'flex', flexWrap: 'nowrap', justifyContent: 'center', gap: '0.3em', whiteSpace: 'nowrap' }}>
              <span style={{ display: 'block', overflow: 'hidden' }}><span style={{ fontFamily: "'Poppins','Schibsted Grotesk',sans-serif", fontWeight: 700, color: 'transparent', WebkitTextStroke: '2px #000', letterSpacing: '0.05em' }}>Prasoon</span></span>
              <span style={{ display: 'block', overflow: 'hidden' }}><span style={{ fontFamily: "'Poppins','Schibsted Grotesk',sans-serif", fontWeight: 700, letterSpacing: '0.05em' }}>Singh</span></span>
            </h1>
            <div data-herofoot="">
              <div data-portrait="" style={{ position: 'relative', zIndex: 1, filter: 'grayscale(1) contrast(1.08)' }}>
                <img src={portrait} alt="Prasoon Singh" style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'bottom center', display: 'block' }} />
              </div>
              <div data-copy="" data-reveal="" style={{ position: 'relative', zIndex: 2, maxWidth: '36ch' }}>
                <h2 style={{ margin: 0, fontSize: 'clamp(22px,2.4vw,30px)', lineHeight: 1.2, letterSpacing: '-0.025em', fontWeight: 600 }}>Software Engineer</h2>
                <p style={{ margin: '12px 0 24px', font: "400 16px/1.5 'Schibsted Grotesk',sans-serif", color: '#3a3c3a' }}>Building clean, reliable full-stack and AI systems — backend services, retrieval agents, and the infrastructure that keeps them honest.</p>
                <Button variant="dark" size="md" onClick={goContact} data-magnetic="">Let's collaborate</Button>
              </div>
              <div data-socials="" data-reveal="" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }}>
                {SOCIALS.map(s => <SocialLink key={s.label} s={s} />)}
              </div>
            </div>
          </section>
        )}

        {/* ABOUT */}
        {route === 'about' && (
          <section data-wrap="" style={{ paddingTop: 72, paddingBottom: 112 }}>
            <h1 data-lines="" style={H1}><span style={{ display: 'block', overflow: 'hidden' }}><span>/About me</span></span></h1>
            <div data-two="">
              <p data-reveal="" style={{ margin: 0, fontSize: 'clamp(22px,2.6vw,34px)', lineHeight: 1.24, letterSpacing: '-0.02em', fontWeight: 500 }}>B.Tech in Mathematics &amp; Computing at RGIPT. I work on <em style={{ fontStyle: 'normal', color: '#ff6100' }}>backend systems and AI-powered applications</em> — and I care most about the part where a system holds under real load.</p>
              <div data-reveal="">
                <p style={{ margin: '0 0 20px', font: "400 17px/1.6 'Schibsted Grotesk',sans-serif", color: '#3a3c3a' }}>Most of my time goes to three things: designing services that stay predictable as they grow, building retrieval and real-time pipelines that survive messy data, and competitive programming — around a thousand problems in, which is where the instinct for edge cases comes from.</p>
                <p style={{ margin: 0, font: "400 17px/1.6 'Schibsted Grotesk',sans-serif", color: '#3a3c3a' }}>I prefer product-oriented engineering: shipping the smallest correct thing, measuring it, then making it faster.</p>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 48, marginTop: 96, borderTop: '1px solid rgba(0,0,0,.09)', paddingTop: 48 }}>
              {ACHIEVEMENTS.map(a => (
                <div key={a.label} data-reveal="">
                  <div style={{ fontSize: 'clamp(36px,4.6vw,64px)', lineHeight: 1, letterSpacing: '-0.045em', fontWeight: 700 }}>{a.value}</div>
                  <div style={{ marginTop: 12, font: "400 12px/1.4 'JetBrains Mono',monospace", letterSpacing: '.14em', textTransform: 'uppercase', color: '#8d8d8d' }}>{a.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {route === 'experience' && (
          <section data-wrap="" style={{ paddingTop: 72, paddingBottom: 112 }}>
            <h1 data-lines="" style={H1}><span style={{ display: 'block', overflow: 'hidden' }}><span>/Experience</span></span></h1>
            {EXPERIENCE.map(x => (
              <div key={x.org} data-reveal="" data-row="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', padding: '28px 0', display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 32, alignItems: 'baseline' }}>
                <h2 style={{ margin: 0, fontSize: 'clamp(22px,3vw,38px)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 600 }}>{x.org}</h2>
                <div>
                  <div style={{ font: "400 16px/1.5 'Schibsted Grotesk',sans-serif" }}>{x.role}</div>
                  <p style={{ margin: '6px 0 0', font: "400 15px/1.5 'Schibsted Grotesk',sans-serif", color: '#8d8d8d', maxWidth: '44ch' }}>{x.note}</p>
                  {x.link && <a href={x.link} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 12, font: "400 13px/1 'Schibsted Grotesk',sans-serif", color: '#000', textDecoration: 'none', borderBottom: '1px solid rgba(0,0,0,.25)', paddingBottom: 3 }}><LuExternalLink size={14} />{x.linkLabel || 'View'}</a>}
                </div>
                <span style={{ ...monoLabel, whiteSpace: 'nowrap' }}>{x.dates}</span>
              </div>
            ))}
          </section>
        )}

        {/* PROJECTS */}
        {route === 'projects' && (
          <section style={{ paddingTop: 72 }}>
            <div data-wrap="" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24 }}>
              <h1 data-lines="" style={{ ...H1, margin: 0 }}><span style={{ display: 'block', overflow: 'hidden' }}><span>/Selected work</span></span></h1>
              <span data-reveal="" style={{ ...monoLabel, paddingBottom: 10 }}>0{PROJECTS.length} projects</span>
            </div>
            {PROJECTS.map((p, i) => (
              <article key={p.title} data-card="" data-reveal="" onClick={() => go('detail', i, p.title)} style={{ borderTop: '1px solid rgba(0,0,0,.09)', marginTop: 48, cursor: 'pointer' }}>
                <div data-wrap="" style={{ paddingTop: 28 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 24, ...monoLabel }}><span>{p.num} — {p.category}</span><span>{p.year}</span></div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginTop: 16 }}>
                    <h2 data-shift="" style={{ margin: 0, fontSize: 'clamp(28px,5vw,64px)', lineHeight: .96, letterSpacing: '-0.04em', fontWeight: 700, textTransform: 'uppercase', transition: 'transform .5s cubic-bezier(.76,0,.24,1)' }}>{p.title}</h2>
                    <span data-arrow="" style={{ flex: 'none', width: 56, height: 56, borderRadius: 9999, border: '1px solid rgba(0,0,0,.09)', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform .5s cubic-bezier(.76,0,.24,1),background .4s ease,color .4s ease' }}><LuArrowUpRight size={20} /></span>
                  </div>
                  <div data-two="" style={{ marginTop: 24, alignItems: 'start' }}>
                    <p style={{ margin: 0, font: "400 17px/1.5 'Schibsted Grotesk',sans-serif", color: '#3a3c3a', maxWidth: '46ch' }}>{p.desc}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{p.tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
                  </div>
                  <div style={{ marginTop: 24, overflow: 'hidden', background: '#e2e4dd', height: 'clamp(150px,19vw,240px)' }}><div data-zoom="" style={{ width: '100%', height: '100%', filter: 'grayscale(1) contrast(1.08)', transition: 'transform .9s cubic-bezier(.76,0,.24,1),filter .6s ease' }}><ProjImg src={p.hero} alt={p.title} fit="cover" /></div></div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* PROJECT DETAIL */}
        {route === 'detail' && (
          <article data-wrap="" style={{ paddingTop: 48, paddingBottom: 112 }}>
            <button data-back="" onClick={goProjects} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '10px 18px', border: '1px solid rgba(0,0,0,.09)', borderRadius: 112, background: '#fff', cursor: 'pointer', whiteSpace: 'nowrap', font: "400 14px/1 'Schibsted Grotesk',sans-serif", transition: 'transform .35s cubic-bezier(.76,0,.24,1),background .35s ease' }}><LuArrowLeft size={15} />All work</button>
            <div style={{ marginTop: 48, ...monoLabel }}>{current.num} — {current.category}</div>
            <h1 data-lines="" style={{ margin: '16px 0 0', fontSize: 'clamp(40px,8.6vw,132px)', lineHeight: .9, letterSpacing: '-0.045em', fontWeight: 700, textTransform: 'uppercase' }}><span style={{ display: 'block', overflow: 'hidden' }}><span>{current.title}</span></span></h1>
            <p data-reveal="" style={{ margin: '32px 0 0', maxWidth: '56ch', fontSize: 'clamp(19px,2.2vw,26px)', lineHeight: 1.4, letterSpacing: '-0.015em', color: '#242628' }}>{current.desc}</p>
            <div data-detailmeta="" data-reveal="" style={{ marginTop: 56, borderTop: '1px solid rgba(0,0,0,.09)', paddingTop: 24 }}>
              <div><div style={monoLabel}>Role</div><div style={{ marginTop: 8 }}>{current.role}</div></div>
              <div><div style={monoLabel}>Duration</div><div style={{ marginTop: 8 }}>{current.duration}</div></div>
              <div><div style={monoLabel}>Year</div><div style={{ marginTop: 8 }}>{current.year}</div></div>
              <div><div style={monoLabel}>Stack</div><div style={{ marginTop: 8, color: '#3a3c3a' }}>{current.stack}</div></div>
            </div>
            <div data-reveal="" style={{ marginTop: 32, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {current.live && current.live !== '#' && <Button variant="dark" size="md" href={current.live} target="_blank" rel="noreferrer">Live preview</Button>}
              {current.demo && <Button variant={current.live && current.live !== '#' ? 'secondary' : 'dark'} size="md" href={current.demo} target="_blank" rel="noreferrer"><LuYoutube size={16} />Watch demo</Button>}
              {current.github && current.github !== '#' && <Button variant="secondary" size="md" href={current.github} target="_blank" rel="noreferrer"><LuGithub size={16} />GitHub</Button>}
            </div>
            <div data-reveal="" style={{ marginTop: 64, overflow: 'hidden', border: '1px solid rgba(0,0,0,.09)' }}><ProjImg src={current.hero} alt={current.title} fit="natural" /></div>
            {current.sections.map(sec => (
              <section key={sec.num} data-reveal="" data-editrow="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', marginTop: 64, paddingTop: 28 }}>
                <span style={{ font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', color: '#8d8d8d', paddingTop: 8 }}>{sec.num}</span>
                <h2 style={{ margin: 0, fontSize: 'clamp(22px,3vw,38px)', lineHeight: 1.04, letterSpacing: '-0.03em', fontWeight: 600, textTransform: 'uppercase' }}>{sec.head}</h2>
                <p style={{ margin: 0, font: "400 17px/1.6 'Schibsted Grotesk',sans-serif", color: '#3a3c3a' }}>{sec.body}</p>
              </section>
            ))}
            <section data-reveal="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', marginTop: 64, paddingTop: 28 }}>
              <div style={monoLabel}>Gallery</div>
              <div data-gal="" style={{ marginTop: 24 }}>
                {current.gallery.map((g, i) => (
                  <div key={i} data-card="" style={{ overflow: 'hidden', border: '1px solid rgba(0,0,0,.09)', gridColumn: (g.wide || current.gallery.length === 1) ? '1 / -1' : undefined }}><div data-zoom="" style={{ filter: 'grayscale(1) contrast(1.08)', transition: 'transform .9s cubic-bezier(.76,0,.24,1),filter .6s ease' }}><ProjImg src={g.src} alt={current.title + ' screenshot'} fit="natural" /></div></div>
                ))}
              </div>
            </section>
            <button onClick={() => go('detail', next, PROJECTS[next].title)} data-card="" style={{ width: '100%', textAlign: 'left', border: 'none', borderTop: '1px solid rgba(0,0,0,.09)', background: 'transparent', marginTop: 80, padding: '40px 0 0', cursor: 'pointer' }}>
              <div style={monoLabel}>Next project</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 32, marginTop: 12 }}>
                <span data-shift="" style={{ display: 'block', fontSize: 'clamp(30px,6vw,88px)', lineHeight: .96, letterSpacing: '-0.04em', fontWeight: 700, textTransform: 'uppercase', transition: 'transform .5s cubic-bezier(.76,0,.24,1)' }}>{PROJECTS[next].title}</span>
                <span data-arrow="" style={{ flex: 'none', width: 56, height: 56, borderRadius: 9999, border: '1px solid rgba(0,0,0,.09)', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform .5s cubic-bezier(.76,0,.24,1),background .4s ease' }}><LuArrowRight size={20} /></span>
              </div>
            </button>
          </article>
        )}

        {/* SKILLS */}
        {route === 'skills' && (
          <div>
            <section data-wrap="" style={{ paddingTop: 72, paddingBottom: 96 }}>
              <h1 data-lines="" style={H1}><span style={{ display: 'block', overflow: 'hidden' }}><span>/Skills</span></span></h1>
              {SKILL_GROUPS.map(g => (
                <div key={g.name} data-reveal="" data-editrow="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', padding: '28px 0' }}>
                  <span style={{ font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', color: '#8d8d8d', paddingTop: 8 }}>{g.num}</span>
                  <h2 style={{ margin: 0, fontSize: 'clamp(20px,2.6vw,32px)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 600, textTransform: 'uppercase' }}>{g.name}</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{g.items.map(i => <Tag key={i}>{i}</Tag>)}</div>
                </div>
              ))}
            </section>
            <section style={{ background: '#1a1a1a', color: '#f5f6f7' }}>
              <div data-wrap="" style={{ paddingTop: 96, paddingBottom: 96 }}>
                <h2 data-lines="" style={{ margin: '0 0 56px', fontSize: 'clamp(30px,5.4vw,76px)', lineHeight: .94, letterSpacing: '-0.045em', fontWeight: 700, textTransform: 'uppercase' }}><span style={{ display: 'block', overflow: 'hidden' }}><span>/What I do</span></span></h2>
                {SERVICES.map(s => (
                  <div key={s.num} data-reveal="" data-editrow="" style={{ borderTop: '1px solid rgba(255,255,255,.12)', padding: '32px 0' }}>
                    <span style={{ font: "400 12px/1.2 'JetBrains Mono',monospace", letterSpacing: '.14em', color: '#8d8d8d', paddingTop: 10 }}>{s.num}</span>
                    <h3 style={{ margin: 0, fontSize: 'clamp(22px,3.2vw,40px)', lineHeight: 1.02, letterSpacing: '-0.03em', fontWeight: 600, textTransform: 'uppercase' }}>{s.title}</h3>
                    <div>
                      <p style={{ margin: '0 0 12px', font: "400 16px/1.55 'Schibsted Grotesk',sans-serif", color: '#c9cbcd' }}>{s.desc}</p>
                      <span style={{ font: "400 12px/1.6 'JetBrains Mono',monospace", letterSpacing: '.06em', color: '#8d8d8d' }}>{s.tech}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* EDUCATION */}
        {route === 'education' && (
          <section data-wrap="" style={{ paddingTop: 72, paddingBottom: 112 }}>
            <h1 data-lines="" style={H1}><span style={{ display: 'block', overflow: 'hidden' }}><span>/Education</span></span></h1>
            <div data-reveal="" data-row="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', paddingTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 32, alignItems: 'baseline' }}>
              <h2 style={{ margin: 0, fontSize: 'clamp(22px,3vw,38px)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 600 }}>RGIPT</h2>
              <div>
                <div style={{ font: "400 16px/1.5 'Schibsted Grotesk',sans-serif" }}>B.Tech, Mathematics &amp; Computing · CGPA 8.53</div>
                <p style={{ margin: '6px 0 0', font: "400 15px/1.5 'Schibsted Grotesk',sans-serif", color: '#8d8d8d', maxWidth: '44ch' }}>Rajiv Gandhi Institute of Petroleum Technology, Jais.</p>
              </div>
              <span style={{ ...monoLabel, whiteSpace: 'nowrap' }}>2023 — 2027</span>
            </div>
            {SCHOOLING.map(s => (
              <div key={s.level} data-reveal="" data-row="" style={{ borderTop: '1px solid rgba(0,0,0,.09)', paddingTop: 28, marginTop: 0, display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 32, alignItems: 'baseline' }}>
                <h2 style={{ margin: 0, fontSize: 'clamp(20px,2.4vw,30px)', lineHeight: 1.05, letterSpacing: '-0.03em', fontWeight: 600 }}>{s.org}</h2>
                <div>
                  <div style={{ font: "400 16px/1.5 'Schibsted Grotesk',sans-serif" }}>{s.level}</div>
                  <p style={{ margin: '6px 0 0', font: "400 15px/1.5 'Schibsted Grotesk',sans-serif", color: '#8d8d8d', maxWidth: '44ch' }}>{s.note}</p>
                </div>
                <span style={{ ...monoLabel, whiteSpace: 'nowrap' }}>{s.dates}</span>
              </div>
            ))}
            <div data-reveal="" style={{ marginTop: 40, borderTop: '1px solid rgba(0,0,0,.09)', paddingTop: 28 }}>
              <div style={{ ...monoLabel, marginBottom: 16 }}>Relevant coursework</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{COURSEWORK.map(c => <Tag key={c}>{c}</Tag>)}</div>
            </div>
          </section>
        )}

        {/* CONTACT */}
        {route === 'contact' && (
          <section style={{ position: 'relative', overflow: 'hidden' }}>
            <div aria-hidden="true" style={{ position: 'absolute', inset: '-10%', background: 'radial-gradient(46% 44% at 50% 26%,rgba(0,0,0,.06),transparent 70%),radial-gradient(40% 36% at 20% 82%,rgba(0,0,0,.05),transparent 72%)', animation: 'drift 56s ease-in-out infinite', pointerEvents: 'none' }} />
            <div data-wrap="" style={{ position: 'relative', paddingTop: 96, paddingBottom: 120 }}>
              <div style={{ textAlign: 'center' }}>
                <span data-reveal="" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', border: '1px solid rgba(0,0,0,.09)', borderRadius: 112, background: '#fff', font: "400 13px/1 'Schibsted Grotesk',sans-serif", whiteSpace: 'nowrap' }}><span style={{ width: 7, height: 7, borderRadius: 9999, background: '#2f8f4e', boxShadow: '0 0 0 3px rgba(47,143,78,.18)' }} />Open to SDE / SWE roles & internships</span>
                <h1 data-lines="" style={{ margin: '28px 0 0', fontSize: 'clamp(36px,8.4vw,124px)', lineHeight: .9, letterSpacing: '-0.05em', fontWeight: 700, textTransform: 'uppercase' }}>
                  <span style={{ display: 'block', overflow: 'hidden' }}><span>Let's work</span></span>
                  <span style={{ display: 'block', overflow: 'hidden' }}><span>together</span></span>
                </h1>
                <p data-reveal="" style={{ margin: '24px auto 0', maxWidth: '44ch', font: "400 18px/1.6 'Schibsted Grotesk',sans-serif", color: '#3a3c3a' }}>Actively looking for SDE / SWE internships and full-time roles. Recruiters, teammates, or juniors with a question — my inbox is open.</p>
              </div>
              <div data-two="" style={{ marginTop: 72, alignItems: 'start' }}>
                <form data-reveal="" onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <Input label="Name" name="name" placeholder="Your name" value={form.name} onChange={onFormChange} required />
                  <Input label="Email" name="email" type="email" placeholder="you@company.com" value={form.email} onChange={onFormChange} required />
                  <Input label="Brief" name="brief" multiline rows={4} placeholder="What are we building, and when does it ship?" value={form.brief} onChange={onFormChange} required />
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <Button variant="dark" size="md" type="submit" data-magnetic="" style={formStatus === 'sending' ? { opacity: 0.6, pointerEvents: 'none' } : undefined}>{formStatus === 'sending' ? 'Sending…' : 'Send it over'}</Button>
                    <Button variant="secondary" size="md" href={'mailto:' + EMAIL}>Email instead</Button>
                  </div>
                  {formStatus === 'success' && <p style={{ margin: 0, font: "400 15px/1.5 'Schibsted Grotesk',sans-serif", color: '#2f8f4e' }}>Thanks — your message is on its way. I usually reply within a day.</p>}
                  {formStatus === 'error' && <p style={{ margin: 0, font: "400 15px/1.5 'Schibsted Grotesk',sans-serif", color: '#cc4e00' }}>Something went wrong sending that. Please email me directly at <a href={'mailto:' + EMAIL} style={{ color: '#cc4e00' }}>{EMAIL}</a>.</p>}
                </form>
                <div data-reveal="">
                  <div style={monoLabel}>Elsewhere</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
                    {SOCIALS.map(s => <SocialLink key={s.label} s={s} />)}
                  </div>
                  <p style={{ margin: '32px 0 0', font: "400 15px/1.6 'Schibsted Grotesk',sans-serif", color: '#8d8d8d' }}>Replies usually land within a day. If it's urgent, email is fastest.</p>
                </div>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* footer */}
      <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid rgba(0,0,0,.09)' }}>
        <div data-wrap="" style={{ paddingTop: 40, paddingBottom: 40, display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={goHome} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', font: "700 22px/1 'Schibsted Grotesk',sans-serif", letterSpacing: '-0.03em', textTransform: 'uppercase' }}>Prasoon Singh</button>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {SOCIALS.map(s => (
              <a key={s.label} data-footlink="" href={s.href} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#242628', font: "400 14px/1 'Schibsted Grotesk',sans-serif" }}>{s.label}</a>
            ))}
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, ...monoLabel }}><span style={{ width: 7, height: 7, borderRadius: 9999, background: '#2f8f4e' }} />© 2026</span>
        </div>
      </footer>
    </div>
  )
}
