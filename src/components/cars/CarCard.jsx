import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const FALLBACK = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'

export default function CarCard({ car }) {
  const [wished, setWished] = useState(false)
  const [err, setErr] = useState(false)
  const navigate = useNavigate()

  const toggleWish = (e) => {
    e.stopPropagation()
    setWished(!wished)
    toast.success(wished ? 'Uklonjeno iz wishlist-a' : 'Dodato u wishlist! ♥')
  }

  return (
    <div className="car-card" onClick={() => navigate(`/vozila/${car.id}`)}>
      <div className="car-img">
        <img
          src={err ? FALLBACK : car.img}
          alt={`${car.brand} ${car.model}`}
          onError={() => setErr(true)}
          loading="lazy"
        />
        {car.badge && (
          <div className={`car-badge${car.badge==='Rare'||car.badge==='Limited'?' red':''}`}>
            {car.badge}
          </div>
        )}
        <div className={`car-wishlist${wished?' active':''}`} onClick={toggleWish}>
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
      </div>
      <div className="car-body">
        <div className="car-brand">{car.brand}</div>
        <div className="car-name">{car.model}</div>
        <div className="car-year">{car.year} · {car.color}</div>
        <div className="car-specs">
          <div className="car-spec"><span className="spec-val">{car.hp} KS</span><span className="spec-key">Snaga</span></div>
          <div className="car-spec"><span className="spec-val">{car.km.toLocaleString()} km</span><span className="spec-key">Kilometraža</span></div>
          <div className="car-spec"><span className="spec-val">{car.fuel}</span><span className="spec-key">Gorivo</span></div>
          <div className="car-spec"><span className="spec-val">{car.trans}</span><span className="spec-key">Mjenjač</span></div>
        </div>
        <div className="car-footer">
          <div className="car-price">
            <small>Cijena</small>
            €{car.price.toLocaleString()}
          </div>
          <Link
            to={`/vozila/${car.id}`}
            className="btn-sm"
            onClick={e => e.stopPropagation()}
          >
            Detalji →
          </Link>
        </div>
      </div>
    </div>
  )
}
