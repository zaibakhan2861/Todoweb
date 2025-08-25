import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataFetch from './context/DataFetch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DataFetch> <App /></DataFetch>
  </StrictMode>,
)
