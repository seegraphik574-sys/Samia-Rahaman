import { useEffect, useRef, useState } from 'react'
import { Menu, X, Facebook, Instagram, Linkedin, Smartphone, PenTool, CreditCard, Layers, Phone, Mail, MapPin, Send } from 'lucide-react'
import { portrait, categories, projects, socials } from './data.js'

const links = ['Home','About','Skills','Portfolio','Experience','Contact']
const icons = { Facebook, Instagram, LinkedIn: Linkedin }
const EMAIL = 'seegraphik574@gmail.com'

const Socials = () => <div className="socials">{socials.map(([name,url]) => {
  const Icon = icons[name]
  return <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>{Icon ? <Icon size={19}/> : <b>Bē</b>}</a>
})}</div>

function Nav() {
  const [open,setOpen] = useState(false)
  return <header className="nav"><div className="wrap">
    <a href="#home" className="logo">SAMIA RAHAMAN</a>
    <button className="toggle" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'open':''} onClick={()=>setOpen(false)}>
      {links.map(l=><a key={l} href={'#'+l.toLowerCase()}>{l}</a>)}
      <a href="#contact" className="btn">Let’s Talk</a>
    </nav>
  </div></header>
}

function Portfolio() {
  const [filter,setFilter] = useState('All')
  const [active,setActive] = useState(null)
  const dialog = useRef(null)
  useEffect(()=>{ if(active) dialog.current.showModal() },[active])
  return <section id="portfolio" className="mint"><div className="wrap">
    <h2>My Creative Works</h2>
    <p className="muted">These are placeholder concepts, not client work.</p>
    <div className="filters">{categories.map(c=><button key={c} aria-pressed={c===filter} onClick={()=>setFilter(c)}>{c}</button>)}</div>
    <div className="gallery">{projects.filter(p=>filter==='All'||p.category===filter).map(p=>
      <button key={p.title} className="work" onClick={()=>setActive(p)}>
        <img src={p.image} alt={p.title} loading="lazy"/><strong>{p.title}</strong><span>{p.category}</span>
      </button>)}</div>
    <dialog ref={dialog} onClose={()=>setActive(null)} onClick={e=>e.target===dialog.current&&dialog.current.close()}>
      {active && <figure><button className="close" onClick={()=>dialog.current.close()} aria-label="Close preview"><X/></button>
        <img src={active.image} alt={active.title}/><figcaption><strong>{active.title}</strong><br/>{active.category}</figcaption></figure>}
    </dialog>
  </div></section>
}

const empty = { name:'', email:'', subject:'', message:'' }
function ContactForm() {
  const [v,setV] = useState(empty), [err,setErr] = useState({}), [status,setStatus] = useState('')
  const submit = async e => {
    e.preventDefault()
    const x = {}
    for (const k in empty) if (!v[k].trim()) x[k] = `Enter your ${k}.`
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) x.email = 'Enter a valid email, like name@example.com.'
    if (v.message.trim() && v.message.trim().length < 10) x.message = 'Write at least 10 characters.'
    setErr(x); setStatus('')
    if (Object.keys(x).length) return
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT
    if (!endpoint) {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name}\n${v.email}`)}`
      return setStatus('Finish sending in your email app. If nothing opened, email ' + EMAIL)
    }
    setStatus('Sending…')
    try {
      const r = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(v)})
      if (!r.ok) throw new Error()
      setV(empty); setStatus('Message sent.')
    } catch { setStatus('Message not sent. Please email ' + EMAIL) }
  }
  return <form onSubmit={submit} noValidate>
    {Object.keys(empty).map(k => {
      const Tag = k==='message'?'textarea':'input'
      return <label key={k}>{k[0].toUpperCase()+k.slice(1)}
        <Tag type={k==='email'?'email':undefined} rows={k==='message'?5:undefined} value={v[k]} aria-invalid={!!err[k]} onChange={e=>setV({...v,[k]:e.target.value})}/>
        {err[k] && <small role="alert">{err[k]}</small>}</label>
    })}
    <button className="btn">Send Message <Send size={17}/></button>
    <p role="status">{status}</p>
  </form>
}

export default function App() {
  useEffect(()=>{
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)} }),{threshold:.1})
    document.querySelectorAll('h2').forEach(h=>io.observe(h))
    return ()=>io.disconnect()
  },[])
  const skills = [[Smartphone,'Social Media Post Design','Eye-catching posts made for feeds and campaigns.'],[PenTool,'Logo Design','Simple, memorable marks with character.'],[CreditCard,'Business Card Design','Clear, elegant cards that leave an impression.'],[Layers,'Branding','Consistent colour, type and visual style.']]
  return <>
    <Nav/>
    <main>
      <section id="home" className="hero"><div className="wrap two">
        <div className="intro">
          <p className="hello">HELLO, I’M</p>
          <h1>Samia Rahaman</h1>
          <h3>Creative Graphic Designer</h3>
          <p>Transforming ideas into meaningful visual experiences through creative design, thoughtful branding, and beautiful visuals.</p>
          <div className="actions"><a className="btn" href="#portfolio">View My Portfolio</a><a className="btn alt" href="#contact">Contact Me</a></div>
          <Socials/>
        </div>
        <div className="frame"><img src={portrait} alt="Portrait of Samia Rahaman"/><i/><i/><i/><i/></div>
      </div></section>

      <section id="about"><div className="wrap two">
        <h2>About Me</h2>
        <p className="lead">Graphic design enthusiast with practice in social media posts, logos, business cards and professional branding projects. Looking for an opportunity to apply these skills and keep learning in a creative team.</p>
      </div></section>

      <section id="skills" className="dark"><div className="wrap">
        <h2>My Creative Skills</h2>
        <div className="cards">{skills.map(([Icon,t,d])=><article key={t}><Icon size={30}/><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>

      <Portfolio/>

      <section id="experience"><div className="wrap two">
        <div><h2>My Experience</h2>
          <ul className="timeline">{['Created social media post designs.','Designed logos and business cards.','Practiced professional branding projects.'].map(t=><li key={t}>{t}</li>)}</ul></div>
        <div><h2>Languages</h2>
          {[['Bangla','Native',100],['English','Intermediate',60]].map(([l,level,n])=><div className="lang" key={l}><b>{l}</b><span>{level}</span><meter min="0" max="100" value={n} aria-label={`${l}: ${level}`}/></div>)}</div>
      </div></section>

      <section id="contact" className="mint"><div className="wrap two top">
        <div><h2>Let’s Create Something Amazing Together</h2>
          <p><a href="tel:+8801346016909"><Phone size={18}/> 01346016909</a></p>
          <p><a href={'mailto:'+EMAIL}><Mail size={18}/> {EMAIL}</a></p>
          <p><MapPin size={18}/> Laxmipur, Bangladesh</p>
          <h3>Find me online</h3><Socials/></div>
        <ContactForm/>
      </div></section>
    </main>
    <footer><div className="wrap">
      <b className="logo">SAMIA RAHAMAN</b><p>Graphic Designer</p>
      <nav>{links.map(l=><a key={l} href={'#'+l.toLowerCase()}>{l}</a>)}</nav>
      <Socials/>
      <a href={'mailto:'+EMAIL}>{EMAIL}</a>
      <p>© {new Date().getFullYear()} Samia Rahaman. All rights reserved.</p>
    </div></footer>
  </>
}
