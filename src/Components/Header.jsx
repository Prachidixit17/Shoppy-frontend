import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './CSS/Header.css'

const Header = () => {
  const [token,setToken]= useState(null)

  useEffect(()=>{
    setToken(sessionStorage.getItem('token'))
  },[])

  return (
    <>
    <header className="header">
      <div className="logo">
        Shoppy🛍️<span>...</span>
      </div>

      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/product">Product</Link>
        <Link to="/contact">Contact</Link>
      </nav>
        <div className="auth-buttons">
        {
        token ?
        <a href='/profile' className='signup-btn' aria-label='User-profile'>
          Profile
        </a>
        :
        
        <>
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/signup" className="signup-btn">
          Signup
        </Link>
        </>
      }
      </div>
    </header>
    </>
  )
}

export default Header
