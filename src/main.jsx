import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster position="bottom-right" toastOptions={{
        style:{background:'#161616',color:'#F5F1E8',border:'1px solid rgba(201,168,76,0.2)',fontFamily:'DM Sans',fontSize:'.85rem'},
        success:{iconTheme:{primary:'#C9A84C',secondary:'#0B0B0B'}},
        error:{iconTheme:{primary:'#E74C3C',secondary:'#fff'}},
      }}/>
    </BrowserRouter>
  </React.StrictMode>
)
