import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Roleseclect from "./Pages/Roleseclect"
import Adminlogin from "./Pages/Adminlogin"
import Admindashboard from "./Pages/Admindashboard"
import Studentdashboard from "./Pages/Studentdashboard"

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Roleseclect />} />
        <Route path='/Admin-login' element={<Adminlogin />} />
        <Route path='/Admin' element={<Admindashboard />} />
        <Route path='/Student' element={<Studentdashboard />} />
      </Routes>
    </div>
  )
}

export default App
