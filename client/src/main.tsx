import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LocalizationProvider } from './store/LocalizationUtils.tsx'
import { CartProvider } from './store/CartContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocalizationProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </LocalizationProvider>
  </StrictMode>,
)
