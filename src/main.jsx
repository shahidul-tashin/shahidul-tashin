import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

// basename must match the "base" value in vite.config.js so routing
// works correctly once deployed under a GitHub Pages subpath.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename="/shahidul-tashin/">
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
