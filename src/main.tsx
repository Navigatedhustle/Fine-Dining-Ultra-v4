import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import FineDiningCoach from './FineDiningCoach'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FineDiningCoach />
  </React.StrictMode>
)
