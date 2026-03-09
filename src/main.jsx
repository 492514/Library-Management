import { StrictMode } from 'react'
import {BrowserRouter} from "react-router-dom"
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.jsx'
import StudentContext from './Context/StudentContext.jsx'

createRoot(document.getElementById('root')).render(
 
    <BrowserRouter>
    <StudentContext>
    <App />
    </StudentContext>
    </BrowserRouter>
   
  
)
