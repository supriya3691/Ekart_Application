import React from 'react'
import { useContext } from 'react'
import { EkartApi } from '../Api/ContextApi'
import { useLocation } from 'react-router-dom'

const Navbar = () => {
  let {handleSearchBar} = useContext(EkartApi)
  let location = useLocation()
  let path = location.pathname
  let pathBoolMain = path.startsWith(`/adminportal`)
  let pathBoolNested = path.startsWith(`/adminportal/addproducts`)
  return (
    <>
    <div className="navbar">
        <div className="logo">Logo</div>

        {!pathBoolNested && 
        <div className="search">
            <input type="text" placeholder='search'
             name= 'name'
             onChange={handleSearchBar} />
        </div>}

        {!pathBoolMain && 
        <div className="links">
            <div className="login">👤</div>
            <div className="cart">🛒</div>          
        </div>}
    </div>
    </>
  )
}

export default Navbar
