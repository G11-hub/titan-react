import toast from 'react-hot-toast'
export default function Contact() {
  return (
    <div style={{paddingTop:'72px'}}>
      <div className="contact-layout">
        <div>
          <span className="section-tag">Kontaktirajte nas</span>
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'3rem',letterSpacing:'.05em',margin:'.5rem 0 1.5rem'}}>Razgovarajmo<br/>o vašem autu</h2>
          <div className="gold-line"><div className="gold-diamond"/></div>
          <p style={{color:'rgba(245,241,232,.7)',lineHeight:1.8,marginBottom:'2rem',fontSize:'.95rem'}}>Naš tim eksperata je dostupan svakim radnim danom. Zakažite test-vožnju ili konsultaciju o uvozu.</p>
          {[['📞','Telefon','+381 11 123 4567'],['✉️','Email','info@titanauto.rs'],['📍','Adresa','Knez Mihailova 15, 11000 Beograd'],['🕐','Radno vreme','Pon – Sub: 09:00 – 19:00']].map(([icon,label,val])=>(
            <div key={label} className="contact-detail">
              <div className="contact-icon">{icon}</div>
              <div><div className="contact-detail-label">{label}</div><div className="contact-detail-val">{val}</div></div>
            </div>
          ))}
          <div className="map-box">
            <div style={{textAlign:'center',color:'var(--muted)'}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.2rem',letterSpacing:'.1em',color:'var(--gold)',marginBottom:'.5rem'}}>📍 TITAN AUTO IMPORT</div>
              <div style={{fontSize:'.8rem'}}>Knez Mihailova 15, Beograd</div>
            </div>
          </div>
        </div>
        <div>
          <div className="contact-form" style={{margin:0}}>
            <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.8rem',letterSpacing:'.05em',marginBottom:'.5rem'}}>Pošaljite poruku</h3>
            <p style={{fontSize:'.8rem',color:'var(--muted)',marginBottom:'2rem'}}>Odgovaramo u roku od 2 sata</p>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
              <div className="form-group"><label className="form-label">Ime</label><input type="text" className="form-control" placeholder="Vaše ime"/></div>
              <div className="form-group"><label className="form-label">Prezime</label><input type="text" className="form-control" placeholder="Vaše prezime"/></div>
            </div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="vasa@email.com"/></div>
            <div className="form-group"><label className="form-label">Telefon</label><input type="tel" className="form-control" placeholder="+381 ..."/></div>
            <div className="form-group"><label className="form-label">Interes</label>
              <select className="form-control" style={{background:'var(--bg)'}}>
                <option>Kupovina vozila</option><option>Uvoz vozila</option><option>Finansiranje</option><option>Test-vožnja</option>
              </select>
            </div>
            <div className="form-group"><label className="form-label">Poruka</label><textarea className="form-control" placeholder="Opišite vaše potrebe..."/></div>
            <button className="btn-primary" style={{width:'100%',marginTop:'.5rem'}} onClick={()=>toast.success('Poruka poslata! Odgovorićemo uskoro.')}>Pošalji poruku</button>
          </div>
        </div>
      </div>
    </div>
  )
}
