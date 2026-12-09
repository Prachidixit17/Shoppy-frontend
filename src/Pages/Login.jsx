import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaGoogle } from 'react-icons/fa'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import './CSS/Login.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'

const Login = () => {
  const api_url = import.meta.env.VITE_API_URL
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async(e) => {
   e.preventDefault();
    try{
      const res = await axios.post(`${api_url}/api/user/login`,formData)
      sessionStorage.setItem('token',res.data.token)
      alert("Login Form submitted Successfully");
      console.log(res);
      
    }catch(error) {
      console.log(error);
    }

    // if (!formData.email || !formData.password) {
    //   alert('Please fill all fields!')
    //   return
    // }

    // console.log('Login Data:', {
    //   ...formData,
    //   rememberMe
    // })

    // alert('Login Successful!')
  }

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      navigate('/profile')
    }
  })

  return (
    <>
    <Header/>
    <div className="login-page">

      <div className="login-container">

        {/* Heading */}

        <div className="login-heading">
          <h1>
            Welcome Back<span>.</span>
          </h1>

          <p>Please login to your account</p>
        </div>

        {/* Login Form */}

        <form onSubmit={handleSubmit}>

          <div className="login-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="login-group">
            <label>Password</label>

            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />

              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
          </div>

          {/* Remember Me */}

          <div className="login-options">

            <label className="remember">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(e.target.checked)
                }
              />
              Remember Me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          {/* Login Button */}

          <button type="submit" className="login-submit">
            Login
          </button>

          {/* Divider */}

          <div className="login-divider">
            <span>OR</span>
          </div>

          {/* Google Login */}

          <button
            type="button"
            className="google-login"
            onClick={() => alert('Google login integration coming soon!')}
          >
            <FaGoogle />
            Login with Google
          </button>

          {/* Signup Link */}

          <p className="signup-link">
            Don't have an account?
            <Link to="/signup"> Signup</Link>
          </p>

        </form>

      </div>

    </div>
    <Footer/>
    </>
  )
}

export default Login
