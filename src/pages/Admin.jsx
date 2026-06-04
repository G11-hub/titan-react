import { useState } from 'react'
import toast from 'react-hot-toast'
import { cars } from '../data/cars'

const TABS = ['Dashboard','Vozila','Korisnici','Poruke','Analitika']

export default function Admin() {
  const [tab,setTab]=useState('Dashboard')
  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <div className="admin-sidebar-logo"><span>TITAN ADMIN</span></div>
        {TABS.map(t=>(
          <button key={t} className={`admin-nav-item${tab===t?' active':''}`} onClick={()=>setTab(t)}>{t}</button>
        ))}
        <button className="admin-nav-item" style={{marginTop:'auto',borderTop:'1px solid var(--border)'}} onClick={()=>window.location.href='/'}>← Nazad</button>
      </div>
      <div className="admin-main">
        {tab==='Dashboard'&&(
          <>
            <div className="admin-header"><h1>Dashboard</h1><button className="btn-primary" style={{fontSize:'.8rem',padding:'10px 20px'}} onClick={()=>toast.success('Podaci osveženi')}>Osveži</button></div>
            <div className="admin-cards">
              {[['Ukupno vozila','15','↑ 3 novi ovaj mesec'],['Prodato (mesec)','7','↑ 40% vs prošli'],['Prihod (mesec)','€842K','↑ 18% rast'],['Novi upiti','23','5 neodgovorenih']].map(([l,n,c])=>(
                <div key={l} className="admin-card"><div className="admin-card-label">{l}</div><div className="admin-card-num">{n}</div><div className="admin-card-change">{c}</div></div>
              ))}
            </div>
            <div className="admin-table-wrap">
              <div className="admin-table-header"><div className="admin-table-title">Najnoviji upisi</div><button className="btn-sm" onClick={()=>setTab('Vozila')}>Sve →</button></div>
              <div style={{overflowX:'auto'}}>
              <table><thead><tr><th>ID</th><th>Vozilo</th><th>Cijena</th><th>KM</th><th>Status</th><th>Akcije</th></tr></thead>
              <tbody>{cars.slice(0,6).map(c=>(
                <tr key={c.id}><td>#{c.id}</td><td><strong>{c.brand} {c.model}</strong><br/><span style={{fontSize:'.75rem',color:'var(--muted)'}}>{c.year}</span></td><td style={{color:'var(--gold)'}}>€{c.price.toLocaleString()}</td><td>{c.km.toLocaleString()}</td>
                <td><span className="status-badge status-active">Aktivno</span></td>
                <td style={{display:'flex',gap:'.5rem'}}><button className="btn-sm" onClick={()=>toast.success(`#${c.id} uređeno`)}>Uredi</button><button className="btn-sm" style={{borderColor:'rgba(192,57,43,.4)',color:'#E74C3C'}} onClick={()=>toast.error(`#${c.id} obrisano`)}>Briši</button></td></tr>
              ))}</tbody></table>
              </div>
            </div>
          </>
        )}
        {tab==='Vozila'&&(
          <>
            <div className="admin-header"><h1>Upravljanje vozilima</h1><button className="btn-primary" style={{fontSize:'.8rem',padding:'10px 20px'}} onClick={()=>toast.success('Forma otvorena')}>+ Novo vozilo</button></div>
            <div className="admin-table-wrap" style={{overflowX:'auto'}}>
              <table style={{minWidth:'700px'}}><thead><tr><th>Marka</th><th>Model</th><th>Godina</th><th>Cijena</th><th>KM</th><th>Gorivo</th><th>Status</th><th>Akcije</th></tr></thead>
              <tbody>{cars.map(c=>(
                <tr key={c.id}><td>{c.brand}</td><td>{c.model}</td><td>{c.year}</td><td style={{color:'var(--gold)'}}>€{c.price.toLocaleString()}</td><td>{c.km.toLocaleString()}</td><td>{c.fuel}</td>
                <td><span className="status-badge status-active">Aktivno</span></td>
                <td><button className="btn-sm" onClick={()=>toast.success(`${c.brand} ${c.model} uređeno`)}>Uredi</button></td></tr>
              ))}</tbody></table>
            </div>
          </>
        )}
        {tab==='Analitika'&&(
          <>
            <div className="admin-header"><h1>Analitika</h1></div>
            <div className="admin-cards">
              {[['Pregledi','8,432','↑ 24%'],['Konverzija','3.8%','↑ 0.5%'],['Avg. vreme','4m 12s','↑ 32s'],['Prihod YTD','€4.2M','↑ 31%']].map(([l,n,c])=>(
                <div key={l} className="admin-card"><div className="admin-card-label">{l}</div><div className="admin-card-num">{n}</div><div className="admin-card-change">{c}</div></div>
              ))}
            </div>
          </>
        )}
        {(tab==='Korisnici'||tab==='Poruke')&&(
          <><div className="admin-header"><h1>{tab}</h1></div>
          <div className="admin-table-wrap" style={{padding:'3rem',textAlign:'center',color:'var(--muted)'}}>
            <div style={{fontFamily:"'Bebas Neue'",fontSize:'1.5rem',letterSpacing:'.05em',marginBottom:'.5rem'}}>{tab} modul</div>
            <div style={{fontSize:'.85rem'}}>Povežite sa backend API-jem</div>
          </div></>
        )}
      </div>
    </div>
  )
}
