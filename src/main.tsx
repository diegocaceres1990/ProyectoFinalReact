// Punto de entrada: monta la app dentro del Provider para que todos lean los datos
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SalesProvider } from './context/SalesProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SalesProvider>
      <App />
    </SalesProvider>
  </StrictMode>,
)
