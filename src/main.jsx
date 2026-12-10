import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import "./i18n";
import App from './App.jsx'
import { BrowserRouter as Router } from 'react-router-dom';

if (!window.location.hash) {
  window.location.hash = "#home";
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
