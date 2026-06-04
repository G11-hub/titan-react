import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import CarCard from '../components/cars/CarCard'
import { cars } from '../data/cars'
import toast from 'react-hot-toast'

export default function Inventory() {
  const [searchParams] = useSearchParams()
  const [f, setF] = useState({
    search: '', brand: searchParams.get('brand')||'', fuel: '', year: '', trans: '', maxPrice: ''
  })
  const [sort, setSort] = useState('default')

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('.fade-up').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })

  const filtered = useMemo(() => {
    let r = [...cars]
    if (f.search) r = r.filter(c => `${c.brand} ${c.model}`.toLowerCase().includes(f.search.toLowerCase()))
    if (f.brand) r = r.filter(c => c.brand === f.brand)
    if (f.fuel) r = r.filter(c => c.fuel === f.fuel)
    if (f.year) r = r.filter(c => c.year >= parseInt(f.year))
    if (f.trans) r = r.filter(c => c.trans === f.trans)
    if (f.maxPrice) r = r.filter(c => c.price <= parseInt(f.maxPrice))
    if (sort === 'price-asc') r.sort((a,b) => a.price-b.price)
    if (sort === 'price-desc') r.sort((a,b) => b.price-a.price)
    if (sort === 'year-desc') r.sort((a,b) => b.year-a.year)
    if (sort === 'km-asc') r.sort((a,b) => a.km-b.km)
    return r
  }, [f, sort])

  const reset = () => {
    setF({search:'',brand:'',fuel:'',year:'',trans:'',maxPrice:''})
    toast.success('Filteri resetovani')
  }
  const upd = (k,v) => setF(p => ({...p,[k]:v}))

  return (
    <div style={{paddingTop:'72px'}}>
      <div className="inventory-header">
        <h1>Sva vozila</h1>
        <p>Pregledajte našu ekskluzivnu kolekciju luksuznih automobila</p>
      </div>
      <div className="container" style={{paddingTop:'2rem'}}>
        <div className="filters-bar">
          <div className="filter-group">
            <label className="filter-label">Pretraga</label>
            <input type="text" className="filter-input" placeholder="Marka, model..." value={f.search} onChange={e=>upd('search',e.target.value)}/>
          </div>
          <div className="filter-group">
            <label className="filter-label">Marka</label>
            <select className="filter-select" value={f.brand} onChange={e=>upd('brand',e.target.value)}>
              <option value="">Sve marke</option>
              {['BMW','Mercedes','Audi','Porsche','Lamborghini','Ferrari'].map(b=><option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Gorivo</label>
            <select className="filter-select" value={f.fuel} onChange={e=>upd('fuel',e.target.value)}>
              <option value="">Sve vrste</option>
              {['Benzin','Diesel','Hibrid','Električni'].map(v=><option key={v}>{v}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Od godine</label>
            <select className="filter-select" value={f.year} onChange={e=>upd('year',e.target.value)}>
              <option value="">Sva godišta</option>
              {['2024','2023','2022','2021','2020'].map(y=><option key={y}>{y}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Transmisija</label>
            <select className="filter-select" value={f.trans} onChange={e=>upd('trans',e.target.value)}>
              <option value="">Sve</option>
              <option>Automatik</option><option>Manuelni</option>
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label">Max cijena (€)</label>
            <input type="number" className="filter-input" placeholder="Npr. 200000" value={f.maxPrice} onChange={e=>upd('maxPrice',e.target.value)}/>
          </div>
          <button className="filter-btn" onClick={reset}>Resetuj</button>
        </div>

        <div className="inventory-toolbar">
          <div className="result-count">Prikazano <span>{filtered.length}</span> vozila</div>
          <select className="sort-select" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="default">Sortiraj po</option>
            <option value="price-asc">Cijena: niža → viša</option>
            <option value="price-desc">Cijena: viša → niža</option>
            <option value="year-desc">Najnoviji</option>
            <option value="km-asc">Km: najmanje</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:'center',padding:'5rem 0',color:'var(--muted)'}}>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:'2rem',letterSpacing:'.05em',marginBottom:'1rem'}}>Nema rezultata</div>
            <p>Pokušajte sa drugačijim filterima</p>
          </div>
        ) : (
          <div className="vehicles-grid">
            {filtered.map((car,i) => (
              <div key={car.id} className="fade-up" style={{transitionDelay:`${Math.min(i*.05,.4)}s`}}>
                <CarCard car={car}/>
              </div>
            ))}
          </div>
        )}

        <div className="pagination">
          <button className="page-btn active">1</button>
          <button className="page-btn" onClick={()=>toast('Stranica 2','info')}>2</button>
          <button className="page-btn" onClick={()=>toast('Stranica 3','info')}>3</button>
        </div>
      </div>
    </div>
  )
}
