import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* HashRouter funciona em qualquer hospedagem estática, sem configurar o servidor */}
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)
