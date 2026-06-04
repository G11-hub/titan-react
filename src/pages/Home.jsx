import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import CarCard from '../components/cars/CarCard'
import { cars, heroImages, galleryImages } from '../data/cars'

const FALLBACK_HERO = [
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=60',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=60',
  'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=1920&q=60',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=60',
]

const FALLBACK_GALLERY = [
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80',
  'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80',
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80',
  'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80',
  'https://images.unsplash.com/photo-1493238792000-8113da705763?w=600&q=80',
  'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=600&q=80',
]

// Counter animacija
function Counter({ target, suffix }) {
  const [val, setVal] = useState(0)
  const ref = useRef()
  const started = useRef(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        let cur = 0
        const step = target / 60
        const t = setInterval(() => {
          cur = Math.min(cur + step, target)
          setVal(Math.floor(cur))
          if (cur >= target) clearInterval(t)
        }, 16)
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [target])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// Fade-up hook
function useFadeUp() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' })
    document.querySelectorAll('.fade-up,.slide-left,.slide-right').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function Home() {
  const canvasRef = useRef(null)
  const navigate = useNavigate()
  useFadeUp()

  // Hero canvas - identičan HTML verziji
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const resize = () => { canvas.width = canvas.offsetWidth || 1920; canvas.height = canvas.offsetHeight || 900 }
    resize()
    const imgs = []
    let current = 0
    let frame
    // Probaj lokalne slike, ako ne rade koristi fallback
    const urls = heroImages.map((local, i) => local)
    const fallbacks = FALLBACK_HERO

    urls.forEach((url, i) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => { imgs[i] = img }
      img.onerror = () => {
        const fb = new Image()
        fb.crossOrigin = 'anonymous'
        fb.onload = () => { imgs[i] = fb }
        fb.src = fallbacks[i]
      }
      img.src = url
    })
    function draw() {
      if (imgs[current]) {
        ctx.globalAlpha = 1
        ctx.drawImage(imgs[current], 0, 0, canvas.width, canvas.height)
      } else {
        ctx.fillStyle = '#1a0e00'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    const interval = setInterval(() => { current = (current + 1) % 4 }, 5000)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); clearInterval(interval); window.removeEventListener('resize', resize) }
  }, [])

  // Hero animacija pri učitavanju
  useEffect(() => {
    const els = document.querySelectorAll('#hero .fade-up')
    els.forEach((el, i) => setTimeout(() => el.classList.add('visible'), 300 + i * 150))
  }, [])

  const featured = cars.filter(c => c.featured).slice(0, 6)

  return (
    <>
      {/* HERO */}
      <section id="hero">
        <div className="hero-video-bg">
          <canvas ref={canvasRef} style={{width:'100%',height:'100%',position:'absolute',inset:0}}/>
        </div>
        <div className="hero-gradient"/>
        <div className="hero-content">
          <div className="hero-tag fade-up">Premium Automotive Experience</div>
          <h1 className="hero-headline fade-up" style={{transitionDelay:'.1s'}}>
            Drive<br/><span>Your</span> Dream.
          </h1>
          <p className="hero-sub fade-up" style={{transitionDelay:'.2s'}}>
            Ekskluzivni uvoz i prodaja luksuznih automobila. Svaki detalj, savršeno izabran.
          </p>
          <div className="hero-ctas fade-up" style={{transitionDelay:'.3s'}}>
            <Link to="/vozila" className="btn-primary">Pogledaj vozila</Link>
            <Link to="/kontakt" className="btn-outline">Uvezi vozilo</Link>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="hero-scroll-line"/>
          <span>Skroluj</span>
        </div>
      </section>

      {/* STATS */}
      <section id="stats">
        <div className="stats-inner">
          {[{t:847,l:'Prodatih vozila',s:'+'},{t:1200,l:'Zadovoljnih klijenata',s:'+'},{t:12,l:'Godina iskustva',s:''},{t:98,l:'% Zadovoljstvo',s:'%'}].map((s,i)=>(
            <div key={i} className="stat-item fade-up" style={{transitionDelay:`${i*.1}s`}}>
              <div className="stat-num"><Counter target={s.t} suffix={s.s}/></div>
              <div className="stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED VEHICLES */}
      <section id="featured">
        <div className="container">
          <div className="section-header fade-up">
            <span className="section-tag">Ekskluzivna selekcija</span>
            <h2 className="section-title">Izdvojena vozila</h2>
            <div className="gold-line"><div className="gold-diamond"/></div>
            <p className="section-sub">Pažljivo odabrana kolekcija najekskluzivnijih automobila dostupnih danas</p>
          </div>
          <div className="vehicles-grid">
            {featured.map((car, i) => (
              <div key={car.id} className="fade-up" style={{transitionDelay:`${i*.08}s`}}>
                <CarCard car={car}/>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:'3rem'}}>
            <Link to="/vozila" className="btn-outline">Sva vozila →</Link>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section id="brands">
        <div className="brands-strip">
          {['BMW','Mercedes','Audi','Porsche','Lamborghini','Ferrari'].map((b,i)=>(
            <div key={b} className="brand-item fade-up" style={{transitionDelay:`${i*.05}s`}}
              onClick={()=>navigate(`/vozila?brand=${b}`)}>
              <div className="brand-logo">{b.toUpperCase()}</div>
              <div className="brand-line"/>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{background:'var(--bg)'}}>
        <div className="container">
          <div className="section-header fade-up">
            <span className="section-tag">Klijenti govore</span>
            <h2 className="section-title">Iskustva kupaca</h2>
            <div className="gold-line"><div className="gold-diamond"/></div>
          </div>
          <div className="testimonials-grid">
            {[
              {text:'Profesionalan pristup od prvog kontakta do predaje ključeva. Moj Porsche 911 stigao je u savršenom stanju. Jedinstven doživljaj.',name:'Marko Jovanović',car:'Porsche 911 Carrera S',initials:'MJ'},
              {text:'Titan Auto Import je promijenio moje viđenje kupovine automobila. Transparentnost, brzina, i neverovatna selekcija vozila.',name:'Ana Nikolić',car:'Mercedes AMG GT',initials:'AN'},
              {text:'Uvezao sam BMW M5 Competition kroz Titan i iskustvo je bilo fantastično. Preporučujem svima koji traže premium servis.',name:'Stefan Babić',car:'BMW M5 Competition',initials:'SB'},
            ].map((t,i)=>(
              <div key={i} className="testimonial-card fade-up" style={{transitionDelay:`${i*.1}s`}}>
                <div className="stars">★★★★★</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initials}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-car">{t.car}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section style={{background:'var(--bg2)',borderTop:'1px solid var(--border)'}}>
        <div className="container">
          <div className="section-header fade-up">
            <span className="section-tag">Galerija</span>
            <h2 className="section-title">Naš showroom</h2>
            <div className="gold-line"><div className="gold-diamond"/></div>
          </div>
          <div className="gallery-grid">
            {FALLBACK_GALLERY.map((img,i)=>(
              <div key={i} className={`gallery-item${i===2?' featured':''}`}>
                <img src={img} alt={`Gallery ${i+1}`} loading="lazy"/>
                <div className="gallery-overlay">
                  <span style={{fontFamily:"'Bebas Neue',sans-serif",letterSpacing:'.15em',fontSize:'1rem'}}>+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
