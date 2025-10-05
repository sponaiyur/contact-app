import React from 'react'
import ReactDOM from 'react-dom/client'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import { UserProvider } from './context/userContext.jsx'
import App from './App.jsx'
import './index.css'

// Add dark class to html element
document.documentElement.classList.add('dark')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <UserProvider>
      <App />
    </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
