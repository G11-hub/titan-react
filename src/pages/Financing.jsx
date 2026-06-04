import { useState } from 'react'
import toast from 'react-hot-toast'
export default function Financing() {
  const [price,setPrice]=useState(80000),[down,setDown]=useState(20),[period,setPeriod]=useState(60),[rate,setRate]=useState(3.5)
  const loan=price*(1-down/100),mr=rate/100/12
  const monthly=Math.round(mr>0?loan*(mr*Math.pow(1+mr,period))/(Math.pow(1+mr,period)-1):loan/period)
  const total=monthly*period,interest=total-Math.round(loan)
  return (
    <div style={{paddingTop:'72px'}}>
      <div className="financing-hero">
        <span className="section-tag">Finansiranje</span>
        <h1>Vaš san,<br/>dostupan odmah.</h1>
        <p style={{color:'rgba(245,241,232,.6)',maxWidth:'500px',marginTop:'1rem'}}>Fleksibilne opcije finansiranja prilagođene vašim potrebama. Odlučite se za pravo vozilo danas.</p>
      </div>
      <div className="container">
        <div className="financing-options">
          {[{name:'Standard',rate:'4.9',featured:false,features:['Do 60 meseci otplate','Min. učešće 20%','Brza odobracija (48h)','Bez skrivenih naknada']},
            {name:'Premium',rate:'3.5',featured:true,features:['Do 84 meseci otplate','Min. učešće 10%','Odobrenje istog dana','Besplatno osiguranje (1 god)','Servisni paket uključen']},
            {name:'Leasing',rate:'799',featured:false,features:['Operativni leasing','Promjena vozila svake 3 god','Sve troškove snosi kompanija','Pogodan za firme']}
          ].map(p=>(
            <div key={p.name} className={`finance-plan${p.featured?' featured':''}`}>
              <div className="plan-name">{p.name}</div>
              <div className="plan-rate">{p.name==='Leasing'?'Mesečna rata od':'Kamatna stopa od'}<br/><span>{p.rate}</span>{p.name==='Leasing'?'€':'%'}</div>
              <ul className="plan-features">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
              <button className={p.featured?'btn-primary':'btn-outline'} style={{width:'100%'}} onClick={()=>toast.success('Ponuda zatražena!')}>Zatraži ponudu</button>
            </div>
          ))}
        </div>
        <div className="big-calc">
          <h2>Kalkulator rata</h2>
          <div className="calc-grid">
            <div>
              <div className="calc-row"><div className="calc-label">Cijena vozila<span>€{price.toLocaleString()}</span></div><input type="range" min="15000" max="500000" step="1000" value={price} onChange={e=>setPrice(+e.target.value)}/></div>
              <div className="calc-row"><div className="calc-label">Učešće<span>{down}%</span></div><input type="range" min="10" max="60" value={down} onChange={e=>setDown(+e.target.value)}/></div>
            </div>
            <div>
              <div className="calc-row"><div className="calc-label">Period<span>{period} mes.</span></div><input type="range" min="12" max="84" step="6" value={period} onChange={e=>setPeriod(+e.target.value)}/></div>
              <div className="calc-row"><div className="calc-label">Kamata<span>{rate}%</span></div><input type="range" min="1" max="8" step="0.5" value={rate} onChange={e=>setRate(+e.target.value)}/></div>
            </div>
          </div>
          <div className="result-box">
            <div><div style={{fontSize:'.65rem',letterSpacing:'.2em',textTransform:'uppercase',color:'var(--muted)',marginBottom:'.4rem'}}>Mesečna rata</div><div className="monthly">€{monthly.toLocaleString()}</div></div>
            <div style={{textAlign:'right'}}><div style={{fontSize:'.7rem',color:'var(--muted)',marginBottom:'.3rem'}}>Ukupno: <span style={{color:'var(--text)'}}>€{total.toLocaleString()}</span></div><div style={{fontSize:'.7rem',color:'var(--muted)'}}>Kamata: <span style={{color:'var(--gold)'}}>€{interest.toLocaleString()}</span></div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
