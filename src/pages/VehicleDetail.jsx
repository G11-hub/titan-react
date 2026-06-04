import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import CarCard from '../components/cars/CarCard'
import { cars } from '../data/cars'

const FALLBACK = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'

export default function VehicleDetail() {
  const { id } = useParams()
  const car = cars.find(c => c.id === parseInt(id))
  const [mainImg, setMainImg] = useState(0)
  const [imgErrs, setImgErrs] = useState({})
  const [down, setDown] = useState(20)
  const [period, setPeriod] = useState(60)

  useEffect(() => { window.scrollTo(0,0) }, [id])
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), {threshold:.1})
    document.querySelectorAll('.fade-up,.slide-left,.slide-right').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })

  if (!car) return (
    <div style={{paddingTop:'72px',textAlign:'center',padding:'10rem 5%',color:'var(--muted)'}}>
      <div style={{fontFamily:"'Bebas Neue'",fontSize:'3rem',letterSpacing:'.05em'}}>Vozilo nije pronađeno</div>
      <Link to="/vozila" className="btn-outline" style={{marginTop:'2rem',display:'inline-block'}}>← Nazad na vozila</Link>
    </div>
  )

  const similar = cars.filter(c => c.brand === car.brand && c.id !== car.id).slice(0,3)
  const rate = 3.5
  const loan = car.price * (1 - down/100)
  const mr = rate/100/12
  const monthly = Math.round(mr > 0 ? loan*(mr*Math.pow(1+mr,period))/(Math.pow(1+mr,period)-1) : loan/period)

  return (
    <div style={{paddingTop:'72px'}}>
      {/* Gallery */}
      <div className="detail-gallery">
        <img className="detail-gallery-main"
          src={imgErrs[mainImg] ? FALLBACK : (car.imgs[mainImg]||car.img)}
          alt={`${car.brand} ${car.model}`}
          onError={() => setImgErrs(p=>({...p,[mainImg]:true}))}
        />
        <div className="gallery-thumbs">
          {car.imgs.map((img,i) => (
            <img key={i}
              className={`gallery-thumb${i===mainImg?' active':''}`}
              src={imgErrs[`t${i}`] ? FALLBACK : img}
              onClick={() => setMainImg(i)}
              onError={() => setImgErrs(p=>({...p,[`t${i}`]:true}))}
              alt=""
            />
          ))}
        </div>
      </div>

      {/* Layout */}
      <div className="detail-layout">
        <div className="detail-main">
          <div style={{marginBottom:'2rem'}} className="slide-left">
            <span className="section-tag">{car.brand}</span>
            <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'3.5rem',letterSpacing:'.05em',margin:'.3rem 0'}}>{car.model}</h1>
            <p style={{color:'var(--muted)',fontSize:'.85rem'}}>{car.year} · {car.color} · {car.body}</p>
          </div>
          <p style={{color:'rgba(245,241,232,.7)',lineHeight:1.8,fontSize:'.95rem',marginBottom:'2rem'}} className="fade-up">{car.desc}</p>

          <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.4rem',letterSpacing:'.05em',marginBottom:'1rem'}} className="fade-up">Specifikacije</h3>
          <div className="specs-grid fade-up">
            {[['Motor',car.engine],['Snaga',`${car.hp} KS`],['Gorivo',car.fuel],['Mjenjač',car.trans],['Kilometraža',`${car.km.toLocaleString()} km`],['Godište',car.year],['Boja',car.color],['Karoserija',car.body]].map(([k,v])=>(
              <div key={k} className="spec-cell">
                <div className="spec-cell-key">{k}</div>
                <div className="spec-cell-val">{v}</div>
              </div>
            ))}
          </div>

          {similar.length > 0 && (
            <>
              <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.4rem',letterSpacing:'.05em',margin:'2rem 0 1rem'}}>Slična vozila</h3>
              <div className="vehicles-grid" style={{gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))'}}>
                {similar.map(c => <CarCard key={c.id} car={c}/>)}
              </div>
            </>
          )}
        </div>

        {/* Sticky sidebar */}
        <div className="detail-sticky">
          <div className="price-card">
            <div className="price-card-label">Cijena</div>
            <div className="price-card-price">€{car.price.toLocaleString()}</div>
            <div style={{fontSize:'.75rem',color:'var(--muted)',marginTop:'.3rem',marginBottom:'1.5rem'}}>PDV uključen</div>
            <button className="btn-primary" style={{width:'100%',marginBottom:'.75rem'}} onClick={()=>toast.success('Zakazujemo test-vožnju!')}>Zakažite test-vožnju</button>
            <button className="btn-outline" style={{width:'100%'}} onClick={()=>toast.success('Dodano u wishlist ♥')}>♡ Wishlist</button>
          </div>

          <div className="financing-calc">
            <div className="calc-title">Kalkulator rata</div>
            <div className="calc-row">
              <div className="calc-label">Učešće <span>{down}%</span></div>
              <input type="range" min="10" max="60" value={down} onChange={e=>setDown(+e.target.value)}/>
            </div>
            <div className="calc-row">
              <div className="calc-label">Period <span>{period} mes.</span></div>
              <input type="range" min="12" max="84" step="6" value={period} onChange={e=>setPeriod(+e.target.value)}/>
            </div>
            <div className="calc-result">
              <div style={{fontSize:'.65rem',letterSpacing:'.1em',textTransform:'uppercase',color:'var(--muted)'}}>Mesečno</div>
              <div className="calc-monthly">€{monthly.toLocaleString()}</div>
            </div>
          </div>

          <div className="contact-form" style={{marginTop:'1.5rem'}}>
            <h4 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.2rem',letterSpacing:'.05em',marginBottom:'1rem'}}>Kontaktiraj dilera</h4>
            <div className="form-group"><input type="text" className="form-control" placeholder="Vaše ime"/></div>
            <div className="form-group"><input type="tel" className="form-control" placeholder="Telefon"/></div>
            <div className="form-group"><textarea className="form-control" style={{minHeight:'70px'}} placeholder="Poruka..."/></div>
            <button className="btn-primary" style={{width:'100%'}} onClick={()=>toast.success('Poruka poslata!')}>Pošalji upit</button>
          </div>
        </div>
      </div>
    </div>
  )
}
