import React, { useState,useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './CSS/Signup.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'

const Signup = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const [agree, setAgree] = useState(false)

  const api_url = import.meta.env.VITE_API_URL
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit =async (e) => {
    e.preventDefault()

    console.log("Signup Form data",formData);
    try{
        const res = await axios.post(`${api_url}/api/user/register`,formData)
        if(res.success){
            alert("Signup Successfully")
        }
    }catch(error){
        console.log(error)
        }

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert('Please fill all fields!')
      return
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters!')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    if (!agree) {
      alert('Please accept Terms & Conditions!')
      return
    }

    console.log('Signup Data:', formData)
    alert('Signup Successful!')

    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    })

    setAgree(false)
  }

  useEffect(()=>{
      if(sessionStorage.getItem('token')){
        navigate('/profile')
      }
    },[])

  return (
    <>
    <Header/>
    <div className="signup-page">

      <div className="signup-container">

        <div className="signup-heading">
          <h1>Create Account<span>.</span></h1>
          <p>Join us and start your journey today!</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

          </div>

          <div className="terms">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />

            <label>
              I agree to the Terms & Conditions
            </label>
          </div>

          <button type="submit" className="signup-submit">
            Create Account
          </button>

          <p className="login-text">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </form>

      </div>

    </div>
    <Footer/>

    </>
  )
}
export default Signup
