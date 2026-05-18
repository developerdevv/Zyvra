// =============================================
// main.jsx — Entry point of the entire React app
// =============================================
// This is the FIRST file that runs when the app starts.
// It finds the <div id="root"> in index.html and
// renders our <App /> component inside it.

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// BrowserRouter wraps the app so React Router can read the URL
// and show the right page (Home / Products / Cart)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
