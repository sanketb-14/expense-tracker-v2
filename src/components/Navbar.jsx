import React from 'react'
import {  NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='navbar'>
      <ul>
        <li>  <NavLink className={({isActive}) => isActive ? "badge badge-primary" : "badge"} to="/">Home</NavLink> </li>
        <li>  <NavLink className={({isActive}) => isActive ? "badge badge-primary" : "badge"} to="/login">Login</NavLink> </li>
         <li>  <NavLink className={({isActive}) => isActive ? "badge badge-primary" : "badge"} to="/dashboard">Dashboard</NavLink> </li>
        </ul>     
    </nav>
  )
}

export default Navbar
