import { useState, useEffect } from 'react'

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const errors = {}
    let valid = true
    const check = (id, fn) => { const el = form.querySelector(`#${id}`); if (!fn(el.value.trim())) { errors[id] = true; valid = false } }
    check('f-name', v => v.length > 0)
    check('f-email', v => v.length > 0 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))
    check('f-type', v => v.length > 0)
    check('f-message', v => v.length > 0)
    setFormErrors(errors)
    if (valid) setFormSubmitted(true)
  }

  const clearErr = (id) => setFormErrors(prev => {
    if (!prev[id]) return prev
    const n = { ...prev }; delete n[id]; return n
  })

  const lookbookTiles = [
    { cls: 't-a', cat: 'wuuw editorial', ph: '', corner: '01', alt: 'Experimental pink garment with sculptural shoulder detail', label: '[ Sculptural Shoulder · Pink ]' },
    { cls: 't-b', cat: 'textile wuuw', ph: 'water', corner: '02', alt: 'Close-up of macramé texture resembling fish scales', label: '[ Macramé · Fish Scale ]' },
    { cls: 't-c', cat: 'runway editorial wuuw', ph: 'marine', corner: '03', alt: 'Model wearing fluid pink and blue layered textile piece', label: '[ Layered · Coral + Cyan ]' },
    { cls: 't-d', cat: 'textile', ph: 'deep', corner: '04', alt: 'Transparent organza moving like water', label: '[ Organza · Drift ]' },
    { cls: 't-e', cat: 'textile', ph: 'warm', corner: '05', alt: 'Pink fabric gathered and manipulated by hand', label: '[ Gathered · Handwork ]' },
    { cls: 't-f', cat: 'sketches', ph: '', corner: '06', alt: 'Designer sketch with aquatic silhouettes', label: '[ Sketch · Aquatic Silhouette ]' },
    { cls: 't-g', cat: 'fittings', ph: 'warm', corner: '07', alt: 'Fitting moment in the atelier', label: '[ Fitting · Atelier ]' },
    { cls: 't-h', cat: 'runway wuuw', ph: 'deep', corner: '08', alt: 'Runway presentation image with underwater lighting', label: '[ Runway · Underwater Light ]' },
    { cls: 't-i', cat: 'textile wuuw', ph: 'water', corner: '09', alt: 'Detail of stitching, knots, and textile surface', label: '[ Knots · Surface Detail ]' },
    { cls: 't-j', cat: 'editorial wuuw', ph: '', corner: '10', alt: 'Portrait with soft pink underwater lighting', label: '[ Portrait · Pink Underwater Light ]' },
  ]

  const filterLabels = { all: 'All', wuuw: 'WUUW', textile: 'Textile Details', sketches: 'Sketches', fittings: 'Fittings', editorial: 'Editorial', runway: 'Runway' }

  return (
    <>
      {/* ===== NAV ===== */}
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="nav-inner">
          <a href="#top" className="logo">
            <span><span className="logo-mark">Izabel</span> Ranja</span>
            <span className="logo-sub">IzaCriza · Bucharest</span>
          </a>
          <div className={`nav-links${mobileMenuOpen ? ' open' : ''}`}>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#wuuw" onClick={() => setMobileMenuOpen(false)}>WUUW</a>
            <a href="#collections" onClick={() => setMobileMenuOpen(false)}>Collections</a>
            <a href="#atelier" onClick={() => setMobileMenuOpen(false)}>Atelier</a>
            <a href="#lookbook" onClick={() => setMobileMenuOpen(false)}>Lookbook</a>
            <a href="#press" onClick={() => setMobileMenuOpen(false)}>Press</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
          <a href="#contact" className="nav-cta">Contact the Atelier</a>
          <button className={`menu-toggle${mobileMenuOpen ? ' is-open' : ''}`} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenuOpen(o => !o)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="hero" id="top">
        <svg className="hero-ripples" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="rippleLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#D9367F" stopOpacity="0"/>
              <stop offset=".4" stopColor="#D9367F" stopOpacity=".5"/>
              <stop offset=".6" stopColor="#5BBBC9" stopOpacity=".5"/>
              <stop offset="1" stopColor="#5BBBC9" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0 620 Q400 560 800 620 T1600 620" fill="none" stroke="url(#rippleLine)" strokeWidth="1"/>
          <path d="M0 680 Q400 740 800 680 T1600 680" fill="none" stroke="url(#rippleLine)" strokeWidth="1"/>
          <path d="M0 740 Q400 700 800 740 T1600 740" fill="none" stroke="url(#rippleLine)" strokeWidth="1"/>
          <path d="M0 800 Q400 860 800 800 T1600 800" fill="none" stroke="url(#rippleLine)" strokeWidth="1"/>
        </svg>
        <div className="container">
          <div className="hero-side-label">Fashion · Art · Underwater Forms</div>
          <div className="hero-inner">
            <div className="hero-text">
              <span className="hero-tag reveal">Wake Up UnderWater · MMXXV — MMXXVI</span>
              <h1 className="h-display reveal reveal-delay-1">
                Fashion<br/>Beneath<br/><span className="ital">the</span> <span className="cyan">Surface</span>.
              </h1>
              <p className="lede reveal reveal-delay-2">
                Experimental fashion by Izabel Ranja — where pink light, fluid textures, aquatic forms, and handcrafted details become wearable worlds.
              </p>
              <div className="hero-ctas reveal reveal-delay-3">
                <a href="#collections" className="btn btn-dark">Explore the Portfolio <span className="arrow"></span></a>
                <a href="#atelier" className="btn btn-ghost">Enter the Atelier <span className="arrow"></span></a>
              </div>
            </div>
            <div className="hero-image reveal reveal-delay-2">
              <div className="ph water" aria-label="Editorial portrait — experimental fashion silhouette in pink, coral and watery blue tones, sculptural fluid handmade">
                <div className="ph-corner">WUUW · Look 04</div>
                <div className="ph-frame"></div>
                <div className="ph-label">[ Editorial · Pink + Cyan · Sculptural Drape ]</div>
              </div>
              <div className="pisces-mark" title="Pisces">
                <span style={{fontFamily:'var(--serif)',fontStyle:'italic'}}>♓</span>
              </div>
              <div className="float-card">
                <div className="num">07</div>
                <div className="lbl">Looks in the<br/>WUUW capsule</div>
              </div>
            </div>
          </div>
          <div className="hero-meta">
            <span>Izabel Ranja · Fashion Designer</span>
            <span>Bucharest — Europe ↘</span>
            <span>Vol. I · Soft Power</span>
          </div>
        </div>
      </header>

      {/* ===== MARQUEE ===== */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Wake Up UnderWater</span><span>Fluid Silhouettes</span><span>Macramé · Weaving · Drape</span><span>Pisces · Symmetry · Duality</span><span>Experimental Couture</span><span>Pink as Atmosphere</span>
          <span>Wake Up UnderWater</span><span>Fluid Silhouettes</span><span>Macramé · Weaving · Drape</span><span>Pisces · Symmetry · Duality</span><span>Experimental Couture</span><span>Pink as Atmosphere</span>
        </div>
      </div>

      {/* ===== DESIGNER ===== */}
      <section className="designer section-pad" id="about">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter I · The Designer</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>The <em className="accent">Designer</em>.</h2>
            </div>
            <div className="meta">N° 01 / 13<br/>Izabel Ranja · b. Bucharest</div>
          </div>
          <div className="designer-grid">
            <div className="designer-text reveal">
              <p>Izabel Ranja creates fashion as a visual language of movement, texture, and transformation. Trained in fashion design at the National University of Arts in Bucharest, her practice brings together experimental construction, artistic sensitivity, and a fascination with the emotional power of clothing.</p>
              <p>Her work explores fluid silhouettes, layered materials, handcrafted surfaces, and feminine strength. Pink becomes more than a colour — it becomes atmosphere, softness, tension, fantasy, and identity.</p>
              <div className="signatures">
                <div className="sig">
                  <span className="label">Discipline</span>
                  <span className="value">Experimental Fashion</span>
                </div>
                <div className="sig">
                  <span className="label">Studio</span>
                  <span className="value">Bucharest · Europe</span>
                </div>
                <div className="sig">
                  <span className="label">Education</span>
                  <span className="value">UNARTE · National University of Arts</span>
                </div>
                <div className="sig">
                  <span className="label">Practice</span>
                  <span className="value">Handcraft &amp; Material Manipulation</span>
                </div>
              </div>
            </div>
            <div className="reveal reveal-delay-1">
              <div className="collage">
                <div className="ph warm c-portrait" aria-label="Portrait of designer Izabel Ranja in studio">
                  <div className="ph-corner">Portrait</div>
                  <div className="ph-frame"></div>
                  <div className="ph-label">[ Designer Portrait · Natural Light ]</div>
                </div>
                <div className="ph c-1" aria-label="Sketch with aquatic silhouettes">
                  <div className="ph-label">[ Sketch ]</div>
                </div>
                <div className="ph water c-2" aria-label="Macramé detail in pink thread">
                  <div className="ph-label">[ Macramé ]</div>
                </div>
                <div className="ph deep c-3" aria-label="Blue translucent organza swatch">
                  <div className="ph-label">[ Organza ]</div>
                </div>
              </div>
            </div>
          </div>
          <div className="designer-quote reveal">
            <p className="q">"Pink is not decoration. <span>It is a current</span> — soft, strange, alive."</p>
          </div>
        </div>
      </section>

      {/* ===== WUUW ===== */}
      <section className="wuuw section-pad" id="wuuw">
        <div className="container">
          <div className="wuuw-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter II · Featured Project</span>
              <h2 className="h-1">WUUW — <em className="accent">Wake Up</em> <em className="cyan" style={{color:'var(--water)'}}>UnderWater</em>.</h2>
              <p className="lede" style={{margin:'24px 0 0'}}>A collection inspired by the hidden choreography of the marine world.</p>
            </div>
            <div className="wuuw-meta">
              Collection · 2024 — 2025<br/>
              Romanian Design Week<br/>
              Seven Looks · Macramé · Drape
            </div>
          </div>
          <div className="wuuw-body">
            <div className="wuuw-image reveal">
              <div className="ph marine" aria-label="WUUW collection — fluid silhouette in coral and cyan, layered macramé scale-like surface">
                <div className="ph-corner">WUUW · Look 01</div>
                <div className="ph-frame"></div>
                <div className="ph-label">[ Marine Silhouette · Macramé Surface ]</div>
              </div>
              <div className="ripple">
                <div className="num">≈</div>
                <div className="lbl">Pisces · Symmetry<br/>Duality · Drift</div>
              </div>
            </div>
            <div className="wuuw-side reveal reveal-delay-1">
              <p className="lede">WUUW is a fashion project shaped by aquatic life, fluid textures, layered materials, and the symbolic world of Pisces — underwater movement translated into garments through symmetry, duality, macramé, gathering, weaving, and sculptural surfaces.</p>
              <div className="concept-grid">
                <div className="concept">
                  <span className="c-num">01 · Reference</span>
                  <h4>Marine <span className="ital">World</span></h4>
                  <p>Corals, anemones, jellyfish, scales, drift.</p>
                </div>
                <div className="concept">
                  <span className="c-num">02 · Surface</span>
                  <h4>Fluid <span className="ital">Textures</span></h4>
                  <p>Washed organza, satin, mesh, layered tulle.</p>
                </div>
                <div className="concept">
                  <span className="c-num">03 · Form</span>
                  <h4>Symmetry &amp; <span className="ital">Duality</span></h4>
                  <p>Mirrored cuts, twin elements, Pisces logic.</p>
                </div>
                <div className="concept">
                  <span className="c-num">04 · Handwork</span>
                  <h4>Macramé <span className="ital">Scales</span></h4>
                  <p>Knotted surfaces echoing scales and shells.</p>
                </div>
                <div className="concept">
                  <span className="c-num">05 · Astrology</span>
                  <h4>Pisces<br/>as <span className="ital">Compass</span></h4>
                  <p>Water sign as conceptual gravity for the work.</p>
                </div>
                <div className="concept">
                  <span className="c-num">06 · Construction</span>
                  <h4>Layered <span className="ital">Materials</span></h4>
                  <p>Translucent overlaps, weighted bases, hidden seams.</p>
                </div>
                <div className="concept">
                  <span className="c-num">07 · Motion</span>
                  <h4>Movement<br/>through <span className="ital">Fabric</span></h4>
                  <p>Garments built to drift, gather, and reveal.</p>
                </div>
                <div className="concept">
                  <span className="c-num">08 · Context</span>
                  <h4>Wearable<br/><span className="ital">Versatility</span></h4>
                  <p>From editorial pulls to private commissions.</p>
                </div>
              </div>
              <a href="#" className="btn btn-rose">View Project Story <span className="arrow"></span></a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COLLECTIONS ===== */}
      <section className="collections section-pad" id="collections">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter III · Selected Works</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Collections &amp; <em className="accent">Concepts</em>.</h2>
            </div>
            <div className="meta">Four chapters<br/>2024 — onward</div>
          </div>
          <div className="collections-grid">
            <article className="collection-card c-1 reveal">
              <div className="img-wrap">
                <div className="ph deep" aria-label="WUUW — fluid silhouettes, aquatic textures, Pisces symbolism, handcrafted macramé details">
                  <div className="ph-corner">N° 01 · Look 02</div>
                  <div className="ph-frame"></div>
                  <div className="ph-label">[ Coral Macramé · Layered Mesh ]</div>
                </div>
              </div>
              <div className="meta-row"><span className="num">N° 01</span><span>2024 — 2025</span></div>
              <h3>WUUW — Wake Up <span className="ital">UnderWater</span></h3>
              <p>Fluid silhouettes, aquatic textures, Pisces symbolism, and handcrafted macramé details.</p>
              <div className="tags">
                <span className="tag">Macramé</span><span className="tag">Organza</span><span className="tag">Drape</span><span className="tag">Pisces</span>
              </div>
              <a href="#wuuw" className="view-story">Open Story →</a>
            </article>
            <article className="collection-card c-2 reveal reveal-delay-1">
              <div className="img-wrap">
                <div className="ph" aria-label="Pink Current — a visual study of pink as movement, softness, and resistance">
                  <div className="ph-corner">N° 02 · Look 03</div>
                  <div className="ph-frame"></div>
                  <div className="ph-label">[ Pink Current · Layered Textile ]</div>
                </div>
              </div>
              <div className="meta-row"><span className="num">N° 02</span><span>Capsule · 2025</span></div>
              <h3>Pink <span className="ital">Current</span></h3>
              <p>A visual study of pink as movement, softness, and resistance — built through layered textiles and sculptural form.</p>
              <div className="tags">
                <span className="tag">Layering</span><span className="tag">Sculptural</span><span className="tag">Capsule</span>
              </div>
              <a href="#" className="view-story">Open Story →</a>
            </article>
            <article className="collection-card c-3 reveal">
              <div className="img-wrap">
                <div className="ph water" aria-label="Soft Anatomy — experimental garments exploring the body through structure, transparency, gathering, emotional color">
                  <div className="ph-corner">N° 03 · Look 05</div>
                  <div className="ph-frame"></div>
                  <div className="ph-label">[ Transparency · Gathering · Skin Tones ]</div>
                </div>
              </div>
              <div className="meta-row"><span className="num">N° 03</span><span>Study · 2025</span></div>
              <h3>Soft <span className="ital">Anatomy</span></h3>
              <p>Experimental garments exploring the body through structure, transparency, gathering, and emotional colour.</p>
              <div className="tags">
                <span className="tag">Transparency</span><span className="tag">Gathering</span><span className="tag">Body</span>
              </div>
              <a href="#" className="view-story">Open Story →</a>
            </article>
            <article className="collection-card c-4 reveal reveal-delay-1">
              <div className="img-wrap">
                <div className="ph warm" aria-label="Surface Tension — textile-led silhouettes inspired by water, skin, reflection">
                  <div className="ph-corner">N° 04 · Look 07</div>
                  <div className="ph-frame"></div>
                  <div className="ph-label">[ Reflection · Stretched Mesh · Skin ]</div>
                </div>
              </div>
              <div className="meta-row"><span className="num">N° 04</span><span>In Progress · 2026</span></div>
              <h3>Surface <span className="ital">Tension</span></h3>
              <p>Textile-led silhouettes inspired by water, skin, reflection, and the fragile boundary between garment and sculpture.</p>
              <div className="tags">
                <span className="tag">Textile-led</span><span className="tag">Reflection</span><span className="tag">In Progress</span>
              </div>
              <a href="#" className="view-story">Open Story →</a>
            </article>
          </div>
        </div>
      </section>

      {/* ===== LOOKBOOK ===== */}
      <section className="lookbook section-pad" id="lookbook">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter IV · The Archive</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Look<em className="accent">book</em>.</h2>
            </div>
            <div className="meta">Visual archive<br/>2023 — onward</div>
          </div>
          <div className="filter-row reveal" role="tablist" aria-label="Lookbook categories">
            {Object.entries(filterLabels).map(([f, label]) => (
              <button
                key={f}
                className={`chip${activeFilter === f ? ' active' : ''}`}
                data-filter={f}
                role="tab"
                aria-selected={activeFilter === f}
                onClick={() => setActiveFilter(f)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="lookbook-grid reveal">
            {lookbookTiles.map(t => {
              const visible = activeFilter === 'all' || t.cat.split(' ').includes(activeFilter)
              return (
                <div key={t.cls} className={`tile ${t.cls}${!visible ? ' hidden' : ''}`} data-cat={t.cat}>
                  <div className={`ph${t.ph ? ' ' + t.ph : ''}`} aria-label={t.alt}>
                    <div className="ph-corner">{t.corner}</div>
                    <div className="ph-frame"></div>
                    <div className="ph-label">{t.label}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===== ATELIER ===== */}
      <section className="atelier section-pad" id="atelier">
        <div className="container">
          <div className="atelier-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter V · The Hand</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Inside the <em className="accent">Atelier</em>.</h2>
            </div>
            <p className="lede">Each piece begins as a sensation — a current, a shape, a texture, a colour memory. From sketch to textile manipulation, Izabel's process moves between intuition and construction.</p>
          </div>
          <div className="process-steps">
            <div className="step reveal">
              <span className="num">I.</span>
              <svg className="icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <path d="M4 20 Q12 10 20 20 T36 20"/><path d="M4 28 Q12 18 20 28 T36 28"/><circle cx="32" cy="10" r="2.5"/>
              </svg>
              <h4>Research &amp; Mood</h4>
              <p>Marine references, astrology, colour, texture, and emotional atmosphere.</p>
            </div>
            <div className="step reveal reveal-delay-1">
              <span className="num">II.</span>
              <svg className="icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <path d="M8 32 L26 14 L32 20 L14 38 Z" transform="translate(0 -4)"/><path d="M16 22 L24 30"/>
              </svg>
              <h4>Sketch &amp; Form</h4>
              <p>Silhouettes are drawn as movements before they become garments.</p>
            </div>
            <div className="step reveal reveal-delay-2">
              <span className="num">III.</span>
              <svg className="icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <path d="M6 10 L34 10 M6 16 L34 16 M6 22 L34 22 M6 28 L34 28"/>
                <path d="M12 6 L12 34 M22 6 L22 34 M32 6 L32 34" strokeDasharray="2 3"/>
              </svg>
              <h4>Textile Experimentation</h4>
              <p>Layering, macramé, gathering, weaving, and material manipulation shape the surface.</p>
            </div>
            <div className="step reveal reveal-delay-3">
              <span className="num">IV.</span>
              <svg className="icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <path d="M20 4 L20 36 M12 10 Q20 16 28 10 M10 20 Q20 26 30 20 M8 30 Q20 36 32 30"/>
              </svg>
              <h4>Draping &amp; Construction</h4>
              <p>Fabric is tested on the body to find balance, tension, and fluidity.</p>
            </div>
            <div className="step reveal reveal-delay-3">
              <span className="num">V.</span>
              <svg className="icon" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <circle cx="20" cy="20" r="14"/><path d="M14 20 Q20 14 26 20 Q20 26 14 20 Z"/><circle cx="20" cy="20" r="1.4" fill="currentColor"/>
              </svg>
              <h4>Final Presentation</h4>
              <p>The garment becomes a visual world — wearable, expressive, and alive.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="values section-pad">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter VI · Design Language</span>
              <h2 className="h-1" style={{margin:'18px 0 0', color:'var(--pearl)'}}>A Study in <em className="cyan" style={{color:'var(--water)'}}>Soft Power</em>.</h2>
            </div>
            <div className="meta">Six principles<br/>One practice</div>
          </div>
          <div className="values-grid">
            <div className="value-card reveal">
              <span className="v-num">01 · Movement</span>
              <h4>Flu<span className="ital">idity</span></h4>
              <p>Garments move like water — adapting to body, context, and emotion.</p>
              <div className="mark">≈</div>
            </div>
            <div className="value-card reveal reveal-delay-1">
              <span className="v-num">02 · Hand</span>
              <h4>Craft</h4>
              <p>Handmade textures, material layering, and surface details bring individuality to each piece.</p>
              <div className="mark">≈</div>
            </div>
            <div className="value-card reveal reveal-delay-2">
              <span className="v-num">03 · Softness</span>
              <h4>Feminine<br/><span className="ital">Experimentation</span></h4>
              <p>Softness is treated as a design force, not an ornament.</p>
              <div className="mark">≈</div>
            </div>
            <div className="value-card reveal">
              <span className="v-num">04 · Voice</span>
              <h4>Artistic <span className="ital">Identity</span></h4>
              <p>Fashion becomes a space for storytelling, performance, and self-expression.</p>
              <div className="mark">≈</div>
            </div>
            <div className="value-card reveal reveal-delay-1">
              <span className="v-num">05 · Context</span>
              <h4>Versa<span className="ital">tility</span></h4>
              <p>Pieces are imagined for different contexts, events, and visual narratives.</p>
              <div className="mark">≈</div>
            </div>
            <div className="value-card reveal reveal-delay-2">
              <span className="v-num">06 · Atmosphere</span>
              <h4>Colour as<br/><span className="ital">Atmosphere</span></h4>
              <p>Pink, blue, coral, and plum build an emotional landscape around the body.</p>
              <div className="mark">≈</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CREATIVE PATH ===== */}
      <section className="path section-pad">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter VII · Education</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Creative <em className="accent">Path</em>.</h2>
            </div>
            <div className="meta">Formation &amp; presentations<br/>Bucharest · Spain · Europe</div>
          </div>
          <div className="timeline">
            <div className="timeline-row featured reveal">
              <span className="when">Ongoing</span>
              <div>
                <h4>National University of Arts, Bucharest <span className="ital">— Fashion Design</span></h4>
                <span className="place">UNARTE · Faculty of Decorative Arts &amp; Design</span>
              </div>
              <p>Core formation in fashion design, textile, and artistic practice. The studio grounding for Izabel's experimental approach to garment construction.</p>
            </div>
            <div className="timeline-row reveal reveal-delay-1">
              <span className="when">Studio Practice</span>
              <div>
                <h4>UNARTE — <span className="ital">Artistic Formation</span></h4>
                <span className="place">Bucharest · Studio &amp; Workshop</span>
              </div>
              <p>Continued artistic formation across fashion, textile experimentation, and conceptual design — a context that shaped the studio's hand-led methodology.</p>
            </div>
            <div className="timeline-row featured reveal">
              <span className="when">2024</span>
              <div>
                <h4>Romanian Design Week <span className="ital">— WUUW</span></h4>
                <span className="place">Wake Up UnderWater · Bucharest</span>
              </div>
              <p>Presentation of the WUUW collection — an aquatic-inspired fashion project built around macramé, layered materials, and Pisces symbolism.</p>
            </div>
            <div className="timeline-row reveal reveal-delay-1">
              <span className="when">Erasmus · Spain</span>
              <div>
                <h4>Erasmus Exchange <span className="ital">— Santander</span></h4>
                <span className="place">Northern Spain · Cultural &amp; Studio Exchange</span>
              </div>
              <p>European studio exchange — extending the practice across cultures, materials, and design contexts beyond Bucharest.</p>
            </div>
            <div className="timeline-row reveal reveal-delay-2">
              <span className="when">Spain</span>
              <div>
                <h4>EASD Valencia <span className="ital">— Miscelánea Catwalk</span></h4>
                <span className="place">Escola d'Art i Superior de Disseny · Valencia</span>
              </div>
              <p>Creative context within the Miscelánea catwalk programme — a young-designer platform connecting emerging European fashion practices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRESS ===== */}
      <section className="press section-pad" id="press">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter VIII · Features</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Features &amp; <em className="accent">Presentations</em>.</h2>
            </div>
            <div className="meta">Selected references<br/>2024 — onward</div>
          </div>
          <div className="press-grid">
            <div className="press-cell reveal">
              <span className="pub">— Romanian Design Week</span>
              <p className="desc">Public presentation of <em>WUUW — Wake Up UnderWater</em>, a collection built around macramé, aquatic textures, and Pisces symbolism.</p>
              <span className="when">2024 · Bucharest</span>
            </div>
            <div className="press-cell reveal reveal-delay-1">
              <span className="pub">— UNARTE</span>
              <p className="desc">Creative formation within the fashion design programme — context for studio practice, textile experimentation, and artistic identity.</p>
              <span className="when">Ongoing · Bucharest</span>
            </div>
            <div className="press-cell reveal reveal-delay-2">
              <span className="pub">— EASD Valencia</span>
              <p className="desc">Creative context within the <em>Miscelánea Catwalk</em> programme — a platform for emerging European fashion practices.</p>
              <span className="when">Spain · Reference</span>
            </div>
            <div className="press-cell reveal reveal-delay-3">
              <span className="pub">— Emerging Designer Portfolio</span>
              <p className="desc">Selected portfolio works available for stylists, editorial pulls, exhibition curators, and creative collaborators on request.</p>
              <span className="when">By Inquiry</span>
            </div>
          </div>
          <div className="press-cta reveal">
            <a href="#contact" className="btn btn-dark">Request Portfolio / Press Kit <span className="arrow"></span></a>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIAL ===== */}
      <section className="testimonial section-pad">
        <div className="water-glow" aria-hidden="true"></div>
        <div className="testimonial-inner reveal">
          <blockquote>
            Her work feels like a garment caught between water and memory — soft, strange, sculptural, and alive.
          </blockquote>
          <cite><span className="dash">—</span> Editorial note · Emerging Designer Review</cite>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section className="contact section-pad" id="contact">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow"><span className="dot"></span>Chapter IX · The Invitation</span>
              <h2 className="h-1" style={{margin:'18px 0 0'}}>Contact the <em className="accent">Atelier</em>.</h2>
            </div>
            <div className="meta">By appointment<br/>or project request</div>
          </div>
          <div className="contact-grid">
            <div className="contact-left reveal">
              <p className="lede">For styling requests, editorial pulls, collaborations, presentations, custom projects, or press inquiries — write to Izabel Ranja.</p>
              <div className="contact-detail">
                <span className="lbl">Instagram</span>
                <span className="val">@izabel_ranja<small>Studio &amp; work-in-progress</small></span>
              </div>
              <div className="contact-detail">
                <span className="lbl">Label</span>
                <span className="val">@izacriza<small>Project &amp; capsule signature</small></span>
              </div>
              <div className="contact-detail">
                <span className="lbl">Location</span>
                <span className="val">Bucharest · Europe<small>Available for creative collaborations</small></span>
              </div>
              <div className="contact-detail">
                <span className="lbl">Availability</span>
                <span className="val">By appointment<small>Or by project request</small></span>
              </div>
            </div>
            <form
              className={`form reveal reveal-delay-1${formSubmitted ? ' is-submitted' : ''}`}
              id="inquiry-form"
              noValidate
              onSubmit={handleSubmit}
            >
              <div className="form-body">
                <div className="row">
                  <div className={`field${formErrors['f-name'] ? ' error' : ''}`}>
                    <label htmlFor="f-name">Your Name</label>
                    <input id="f-name" name="name" type="text" placeholder="First and last name" required onChange={() => clearErr('f-name')} />
                    <span className="err-msg">Please enter your name</span>
                  </div>
                  <div className={`field${formErrors['f-email'] ? ' error' : ''}`}>
                    <label htmlFor="f-email">Email</label>
                    <input id="f-email" name="email" type="email" placeholder="name@studio.com" required onChange={() => clearErr('f-email')} />
                    <span className="err-msg">A valid email is required</span>
                  </div>
                </div>
                <div className={`field${formErrors['f-type'] ? ' error' : ''}`}>
                  <label htmlFor="f-type">Inquiry Type</label>
                  <select id="f-type" name="type" required defaultValue="" onChange={() => clearErr('f-type')}>
                    <option value="">Select the nature of your enquiry</option>
                    <option>Styling / Editorial</option>
                    <option>Collaboration</option>
                    <option>Press</option>
                    <option>Custom Piece</option>
                    <option>Portfolio Request</option>
                    <option>Other</option>
                  </select>
                  <span className="err-msg">Please choose an inquiry type</span>
                </div>
                <div className={`field${formErrors['f-message'] ? ' error' : ''}`}>
                  <label htmlFor="f-message">Your Message</label>
                  <textarea id="f-message" name="message" placeholder="Tell us about the project, publication, or moment you have in mind…" required onChange={() => clearErr('f-message')}></textarea>
                  <span className="err-msg">A short message helps Izabel reply thoughtfully</span>
                </div>
                <div className="form-foot">
                  <span className="note">By appointment or project request · Replies sent personally.</span>
                  <button type="submit" className="btn btn-rose">Send Inquiry <span className="arrow"></span></button>
                </div>
              </div>
              <div className="submitted">
                Thank you. Your message has been delivered to the atelier — Izabel will reply personally.
                <span style={{fontStyle:'normal',fontFamily:'var(--mono)',fontSize:'12px',letterSpacing:'.2em',color:'var(--shell)',display:'block',marginTop:'14px'}}>— Izabel Ranja · IzaCriza</span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#top" className="logo">
                <span><span className="logo-mark">Izabel</span> Ranja</span>
                <span className="logo-sub">IzaCriza · Bucharest</span>
              </a>
              <p>Fashion beneath the surface — experimental garments shaped by pink atmosphere, aquatic movement, and the slow art of handwork.</p>
            </div>
            <div className="footer-col">
              <h5>The Practice</h5>
              <a href="#about">About</a>
              <a href="#wuuw">WUUW</a>
              <a href="#collections">Collections</a>
              <a href="#atelier">Atelier</a>
              <a href="#lookbook">Lookbook</a>
            </div>
            <div className="footer-col">
              <h5>Engage</h5>
              <a href="#contact">Styling &amp; Editorial</a>
              <a href="#contact">Collaboration</a>
              <a href="#press">Press &amp; Features</a>
              <a href="#contact">Custom Projects</a>
            </div>
            <div className="footer-col">
              <h5>Elsewhere</h5>
              <a href="#">Instagram · @izabel_ranja</a>
              <a href="#">Label · @izacriza</a>
              <a href="#">Portfolio (PDF)</a>
              <a href="#">Press Kit</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© MMXXVI · Izabel Ranja · All rights reserved</span>
            <span className="made">Portfolio presentation website — Bucharest.</span>
            <span>Privacy · Imprint</span>
          </div>
        </div>
      </footer>
    </>
  )
}
