import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//importing the function component
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*Calling the function component */}
    <App />
  </StrictMode>,
)
