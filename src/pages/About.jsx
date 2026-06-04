import { useEffect } from 'react'
export default function About() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible') }), {threshold:.1})
    document.querySelectorAll('.fade-up,.slide-left,.slide-right').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  })
  return (
    <div style={{paddingTop:'72px'}}>
      <div className="about-hero">
        <div className="about-hero-bg"/>
        <div className="about-content">
          <span className="section-tag">O nama</span>
          <h1 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(3rem,6vw,5.5rem)',letterSpacing:'.05em',marginTop:'.5rem'}}>Naša priča</h1>
        </div>
      </div>
      <div className="container">
        <div className="about-grid">
          <div className="about-text slide-left">
            <h2>12 godina excellence-a</h2>
            <div className="gold-line"><div className="gold-diamond"/></div>
            <p>Titan Auto Import osnovan je 2013. godine s jednom misijom — donijeti premium automotive iskustvo na tržište Srbije. Kroz godine, izgradili smo reputaciju koja govori sama za sebe.</p>
            <p>Naš tim stručnjaka pažljivo bira svako vozilo koje ulazi u našu kolekciju. Svaki automobil prolazi detaljnu inspekciju i certifikaciju pre nego što postane dio naše ponude.</p>
            <p>Sa mrežom partnera u Njemačkoj, Italiji, UK i UAE, garantujemo pristup najekskluzivnijim vozilima na tržištu.</p>
          </div>
          <div className="about-values slide-right">
            {[['🏆','Ekscelencija','Svako vozilo ispunjava naše stroge standarde kvaliteta'],['🤝','Transparentnost','Potpuna istorija vozila, bez skrivenih troškova'],['⚡','Brzina','Efikasna isporuka, od ugovora do ključeva'],['💎','Ekskluzivnost','Pristup vozilima nedostupnim na domaćem tržištu']].map(([icon,title,text])=>(
              <div key={title} className="value-card">
                <div className="value-icon">{icon}</div>
                <div className="value-title">{title}</div>
                <div className="value-text">{text}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="section-header fade-up" style={{marginTop:'3rem'}}>
          <span className="section-tag">Naš tim</span>
          <h2 className="section-title">Eksperti koji vas vode</h2>
          <div className="gold-line"><div className="gold-diamond"/></div>
        </div>
        <div className="team-grid">
          {[['M','Miloš Petrović','Osnivač & CEO'],['I','Ivan Kostić','Direktor uvoza'],['J','Jovana Marić','Sales Manager'],['D','Dragan Simić','Tehnički direktor']].map(([init,name,role],i)=>(
            <div key={name} className="team-card fade-up" style={{transitionDelay:`${i*.1}s`}}>
              <div className="team-img"><div className="team-img-placeholder">{init}</div></div>
              <div className="team-info"><div className="team-name">{name}</div><div className="team-role">{role}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
