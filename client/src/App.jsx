import React from 'react'
import{ Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import Navbar from './Component/Navbar'
import Viewmore from './pages/Viewmore'
import AdminPortal from './Admin/AdminPortal'
import AddProducts from './Admin/AddProducts'

const App = () => {
  return (
   <>
    <Navbar/>
     <Routes>
      <Route element={<LandingPage/>} path='/' />
      <Route element={<Viewmore/>}path='/viewmore'/>
      <Route element= {<AdminPortal/>} path='/adminportal' />
      <Route element={<AddProducts/>} path='/adminportal/addproducts' />
     </Routes>
   </>
  )
}

export default App
