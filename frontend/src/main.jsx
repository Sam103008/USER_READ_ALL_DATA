import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="container w-80">
      <h1 className="text-center">Password Vault (Metadata Only)</h1>
    </div>
    <App />
  </StrictMode>,
)
