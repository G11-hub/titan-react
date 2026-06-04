import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
export default function Login() {
  const [tab,setTab]=useState('login')
  const nav=useNavigate()
  const doLogin=()=>{toast.success('Dobrodošli nazad!');setTimeout(()=>nav('/admin'),1200)}
  const doReg=()=>{toast.success('Nalog kreiran! Prijavite se.');setTab('login')}
  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--bg)'}}>
      <div className="auth-box">
        <div className="auth-logo">TITAN AUTO</div>
        <div className="auth-sub">Premium automotive platform</div>
        <div className="auth-tabs">
          <button className={`auth-tab${tab==='login'?' active':''}`} onClick={()=>setTab('login')}>Prijava</button>
          <button className={`auth-tab${tab==='register'?' active':''}`} onClick={()=>setTab('register')}>Registracija</button>
        </div>
        {tab==='login'?(
          <div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="vas@email.com"/></div>
            <div className="form-group"><label className="form-label">Lozinka</label><input type="password" className="form-control" placeholder="••••••••"/></div>
            <button className="btn-primary" style={{width:'100%',marginTop:'1rem'}} onClick={doLogin}>Prijavite se</button>
            <p style={{textAlign:'center',marginTop:'1rem',fontSize:'.8rem',color:'var(--muted)'}}>Zaboravili ste lozinku? <a href="#" style={{color:'var(--gold)'}}>Resetuj</a></p>
          </div>
        ):(
          <div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
              <div className="form-group"><label className="form-label">Ime</label><input type="text" className="form-control" placeholder="Vaše ime"/></div>
              <div className="form-group"><label className="form-label">Prezime</label><input type="text" className="form-control" placeholder="Vaše prezime"/></div>
            </div>
            <div className="form-group"><label className="form-label">Email</label><input type="email" className="form-control" placeholder="vas@email.com"/></div>
            <div className="form-group"><label className="form-label">Lozinka</label><input type="password" className="form-control" placeholder="Min 8 karaktera"/></div>
            <button className="btn-primary" style={{width:'100%',marginTop:'1rem'}} onClick={doReg}>Kreiraj nalog</button>
          </div>
        )}
        <p style={{textAlign:'center',marginTop:'2rem',fontSize:'.75rem',color:'var(--muted)'}}><Link to="/" style={{color:'var(--gold)'}}>← Nazad na sajt</Link></p>
      </div>
    </div>
  )
}
