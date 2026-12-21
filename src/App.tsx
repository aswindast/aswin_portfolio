import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import './App.css'

const links = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

function Portrait() {
  const frame = useRef<HTMLDivElement>(null)

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || !frame.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = frame.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - .5
    const y = (e.clientY - rect.top) / rect.height - .5
    frame.current.style.setProperty('--tilt-x', `${-y * 7}deg`)
    frame.current.style.setProperty('--tilt-y', `${x * 9}deg`)
  }
  function reset() {
    frame.current?.style.setProperty('--tilt-x', '0deg')
    frame.current?.style.setProperty('--tilt-y', '0deg')
  }
  return <div className="portrait-stage" ref={frame} onPointerMove={tilt} onPointerLeave={reset}>
    <div className="stage-lines" aria-hidden="true" />
    <div className="stage-label left-label"><span>01 / 01</span><span>Portrait</span></div>
    <div className="stage-label right-label"><span className="cross">✳</span><span>Kerala, IN</span></div>
    <img className="portrait" src="/aswin-hero.png" alt="Portrait of Aswin Das T" />
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: .1 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return <div className="site">
    <header className="header">
      <a className="brand" href="#top" aria-label="Aswin Das T, home">AD<span>·</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {links.map(([name, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}
      </nav>
      <a className="header-contact" href="mailto:aswinrono34@gmail.com">Let’s talk <span>↗</span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
    </header>

    <main id="top">
      <section className="hero-section" aria-label="Introduction">
        <div className="hero-meta">
          <span>Full Stack Developer</span>
          <span className="meta-center">Palakkad, Kerala, India</span>
          <span>Since 2026</span>
        </div>
        <h1 className="hero-name" aria-label="ASWIN"><svg viewBox="0 0 1000 210" preserveAspectRatio="none" aria-hidden="true"><text x="0" y="207" textLength="1000" lengthAdjust="spacingAndGlyphs">ASWIN</text></svg></h1>
        <Portrait />
        <div className="hero-bottom">
          <span>ASWIN DAS T <i> / </i> PORTFOLIO</span>
          <a href="#about">Scroll to explore <span>↓</span></a>
        </div>
      </section>

      <section className="about section reveal" id="about">
        <div className="section-index"><span>01</span> / About</div>
        <div className="about-content">
          <h2>About Me<span className="dot">.</span></h2>
          <p>I’m Aswin Das, a Computer Science graduate from Kerala, India, passionate about building modern web applications and interactive digital experiences. I enjoy transforming creative ideas into practical solutions through technology, innovative design, and AI-powered development.</p>
          <a className="text-link" href="/Aswin-Das-T-Resume.pdf" download>Download résumé <span>↓</span></a>
        </div>
        <div className="numbers">
          <div><strong>1+</strong><span>Year Building Experience</span></div>
          <div><strong>3+</strong><span>Years Learning Experience</span></div>
        </div>
      </section>

      <section className="section projects reveal" id="projects">
        <div className="section-index"><span>02</span> / Selected work</div>
        <h2>Projects<span className="dot">.</span></h2>
        <div className="project-grid">
          <article className="project-card">
            <div className="project-art bakery" aria-hidden="true">
              <div className="art-window bakery-window"><small>BAKERY WEBSITE</small><b>Berry</b><div className="cake"><i/><i/><i/></div></div>
            </div>
            <div className="project-info"><span className="project-number">01 / FULL-STACK E-COMMERCE · JUN 2026</span><h3>Berry Project</h3><p>A bakery commerce platform with product discovery, custom cake requests, cart, checkout, reviews, coupons and admin workflows.</p>
              <details><summary>Project details <span>＋</span></summary><p>Implemented authentication, role-based authorization, PostgreSQL Row Level Security, server-side validation and REST APIs. Integrated Supabase Storage for images and deployed on Vercel.</p><div className="tags">{['React','TypeScript','Node.js','Express.js','PostgreSQL','Supabase','Tailwind CSS','Vercel'].map(t => <span key={t}>{t}</span>)}</div></details>
            </div>
          </article>
          <article className="project-card">
            <div className="project-art transit" aria-hidden="true">
              <div className="art-window map-window"><small>TRANSIT / LIVE</small><svg viewBox="0 0 240 110"><path d="M0 80 L55 80 L95 36 L155 36 L200 0 M30 0 L65 44 L130 90 L240 90 M0 22 L240 65 M110 0 L110 110" fill="none" stroke="#9aaa91" strokeWidth="5"/><path d="M25 80 L55 80 L95 36 L155 36 L200 0" fill="none" stroke="#506342" strokeWidth="5"/><circle cx="95" cy="36" r="9" fill="#506342" stroke="#fff" strokeWidth="3"/></svg></div>
            </div>
            <div className="project-info"><span className="project-number">02 / WEB &amp; MOBILE · APR 2026</span><h3>Realtime Public Bus Tracking</h3><p>A web and mobile application displaying live bus locations, routes and estimated arrival information.</p>
              <details><summary>Project details <span>＋</span></summary><p>Built responsive interfaces with React and React Native. Used Socket.IO and WebSocket communication for real-time location updates.</p><div className="tags">{['React','React Native','Node.js','Supabase','PostgreSQL','Socket.IO','Tailwind CSS'].map(t => <span key={t}>{t}</span>)}</div></details>
            </div>
          </article>
        </div>
      </section>

      <section className="section journey reveal" id="journey">
        <div className="section-index"><span>03</span> / Background</div>
        <h2>My Journey<span className="dot">.</span></h2>
        <div className="journey-block">
          <h3>Education</h3>
          <div className="timeline">
            <article><time>Aug 2022 – May 2026</time><h4>Lovely Professional University</h4><p>Bachelor of Technology in Computer Science and Engineering</p><small>Punjab, India</small></article>
            <article><time>Jun 2020 – Apr 2022</time><h4>Government Higher Secondary School</h4><p>Class XII · 80%</p><small>Cherpulassery, Kerala</small></article>
            <article><time>Apr 2017 – Mar 2020</time><h4>Government Higher School</h4><p>Class X · 94.4%</p><small>Cherpulassery, Kerala</small></article>
          </div>
        </div>
        <div className="journey-block">
          <h3>Experience</h3>
          <div className="timeline"><article><time>Nov 2024 – Mar 2025</time><h4>Outlier AI</h4><p>Freelance AI Trainer / Evaluator</p><ul><li>Evaluated AI responses for accuracy, relevance, consistency and instruction adherence.</li><li>Developed and refined prompts, assessed outputs against task criteria and provided structured feedback.</li></ul></article></div>
        </div>
        <div className="journey-block">
          <h3>Technical training</h3>
          <div className="timeline"><article><time>Jun – Jul 2024</time><h4>Lovely Professional University</h4><p>Center for Professional Enhancement · C++ and Object-Oriented Programming</p><small>Six-week training · A grade</small></article>
          <article><time>Sep 2022 – Jan 2023</time><h4>Cipher Schools</h4><p>Front-End Development · HTML, CSS and JavaScript</p></article></div>
        </div>
      </section>
      <section className="section skills reveal" id="skills">
        <div className="section-index"><span>04</span> / Toolkit</div>
        <h2>Technical Skills<span className="dot">.</span></h2>
        <div className="skill-grid">
          {[
            ['Languages', 'Python, JavaScript, TypeScript, C++, Java'],
            ['Frontend', 'React, React Native, HTML5, CSS, Tailwind CSS, responsive web development'],
            ['Backend', 'Node.js, Express.js, REST APIs, Socket.IO'],
            ['Databases', 'PostgreSQL, SQL, Supabase'],
            ['Tools', 'Git, GitHub, VS Code, Vercel, Postman'],
            ['Foundations', 'Object-oriented programming, data structures and algorithms, WebSockets']
          ].map(([title, value]) => <article key={title}><h3>{title}</h3><p>{value}</p></article>)}
        </div>
      </section>
      <section className="section credentials reveal">
        <div className="section-index"><span>05</span> / Continuing education</div>
        <h2>Credentials<span className="dot">.</span></h2>
        <div className="credential-list">
          {[
            ['Forward Deployed Engineer','Solutiongigs · Nov 2026'],
            ['Cloud Computing','NPTEL · Apr 2025'],
            ['Data Structures and Algorithms Specialization','Coursera · Dec 2023'],
            ['Front-End Web Development using JavaScript and React.js','DevTown · Nov 2022'],
            ['Black Belt in Martial Arts','Jun 2021'],
            ['NSS & NCC Volunteer','Jan 2018 – Jan 2022']
          ].map(([title, date]) => <article key={title}><h3>{title}</h3><span>{date}</span></article>)}
        </div>
      </section>
      <section className="section contact reveal" id="contact">
        <div className="section-index"><span>06</span> / Contact</div>
        <h2>Let’s connect<span className="dot">.</span></h2>
        <a className="email-link" href="mailto:aswinrono34@gmail.com">aswinrono34@gmail.com ↗</a>
        <div className="contact-links">
          <a href="https://github.com/aswindast" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/aswindast34/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://instagram.com/aswin_ez" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="tel:+919207916176">Phone ↗</a>
        </div>
      </section>
    </main>
    <footer><span>ASWIN DAS T · 2026</span><a href="#top">Back to top ↑</a></footer>
  </div>
}

export default App



