import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

// Logo On Icon
import Logo from "./assets/images/UsmanLogo.jpg";
const link = document.createElement("link");
link.rel = "icon";
link.href = Logo;
document.head.appendChild(link);
// Logo Icon End 

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
