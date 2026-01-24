
import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import logo from '../assets/linkedin.png';


const Navbar = () => {
  return (
    <div>
    <div className='nav-header'>
      <h3>Linkedin</h3>
      <div className='nav-right'>
      <Link to="/login">Login</Link>
      <Link to="/register">SingUp</Link>
      </div>
    </div>
    <div className='nav-para'>
        <h1>Welcome to your professional community</h1>
      </div>
      <div className='nav-img'>
        <img src={logo} alt="linkedIn" className="nav-logo" />
      </div>
    </div>
  )
}

export default Navbar
