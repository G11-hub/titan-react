import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import FloatingButtons from './components/layout/FloatingButtons'
import Home from './pages/Home'
import Inventory from './pages/Inventory'
import VehicleDetail from './pages/VehicleDetail'
import About from './pages/About'
import Financing from './pages/Financing'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import Login from './pages/Login'

// Page loader
function PageLoader() {
  useEffect(() => {
    const loader = document.getElementById('page-loader')
    if (!loader) return
    setTimeout(() => loader.classList.add('hidden'), 1200)
  }, [])
  return (
    <div id="page-loader">
      <div className="loader-logo">TITAN</div>
      <div className="loader-bar"/>
    </div>
  )
}

// Custom cursor
function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    if (!cursor || !ring) return
    const move = e => {
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
      ring.style.left = e.clientX + 'px'
      ring.style.top = e.clientY + 'px'
    }
    const over = e => {
      if (e.target.matches('a,button,.car-card,.brand-item,.admin-nav-item')) {
        cursor.style.width = '20px'; cursor.style.height = '20px'
        ring.style.width = '60px'; ring.style.height = '60px'
      }
    }
    const out = e => {
      if (e.target.matches('a,button,.car-card,.brand-item,.admin-nav-item')) {
        cursor.style.width = '12px'; cursor.style.height = '12px'
        ring.style.width = '40px'; ring.style.height = '40px'
      }
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [])
  return (
    <>
      <div id="cursor"/>
      <div id="cursor-ring"/>
    </>
  )
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

const NO_FOOTER = ['/prijava', '/admin']

export default function App() {
  const { pathname } = useLocation()
  const showFooter = !NO_FOOTER.some(p => pathname.startsWith(p))

  return (
    <>
      <PageLoader/>
      <Cursor/>
      <ScrollTop/>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/vozila" element={<Inventory/>}/>
        <Route path="/vozila/:id" element={<VehicleDetail/>}/>
        <Route path="/o-nama" element={<About/>}/>
        <Route path="/finansiranje" element={<Financing/>}/>
        <Route path="/kontakt" element={<Contact/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/prijava" element={<Login/>}/>
      </Routes>
      {showFooter && <Footer/>}
      <FloatingButtons/>
    </>
  )
}
