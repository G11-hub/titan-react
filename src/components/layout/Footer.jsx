import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="titan-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">TITAN AUTO IMPORT</div>
          <p className="footer-desc">Premium uvoz i prodaja luksuznih automobila. Vaš san, naša misija.</p>
          <div style={{marginTop:'1.5rem',fontSize:'.7rem',letterSpacing:'.15em',textTransform:'uppercase',color:'var(--gold)'}}>Beograd, Srbija</div>
        </div>
        <div>
          <h4>Navigacija</h4>
          <ul className="footer-links">
            <li><Link to="/">Početna</Link></li>
            <li><Link to="/vozila">Vozila</Link></li>
            <li><Link to="/o-nama">O nama</Link></li>
            <li><Link to="/finansiranje">Finansiranje</Link></li>
            <li><Link to="/kontakt">Kontakt</Link></li>
          </ul>
        </div>
        <div>
          <h4>Marke</h4>
          <ul className="footer-links">
            <li><a href="#">BMW</a></li>
            <li><a href="#">Mercedes-Benz</a></li>
            <li><a href="#">Porsche</a></li>
            <li><a href="#">Lamborghini</a></li>
            <li><a href="#">Ferrari</a></li>
            <li><a href="#">Audi</a></li>
          </ul>
        </div>
        <div>
          <h4>Kontakt</h4>
          <ul className="footer-links">
            <li><a href="#">+381 11 123 4567</a></li>
            <li><a href="#">info@titanauto.rs</a></li>
            <li><a href="#">Knez Mihailova 15, Beograd</a></li>
            <li><a href="#">Pon–Sub: 09:00–19:00</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Titan Auto Import. Sva prava zadržana.</div>
        <div className="footer-social">
          {['IG','FB','YT','LI'].map(s => <div key={s} className="social-link">{s}</div>)}
        </div>
      </div>
    </footer>
  )
}
