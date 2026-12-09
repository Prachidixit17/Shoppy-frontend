import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from 'react-icons/fa'

import './CSS/Footer.css'

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About Section */}
        <div className="footer-box">
          <h2 className="footer-logo">
            Shoppy🛍️<span>...</span>
          </h2>

          <p>
            Creating amazing digital experiences with
            creativity, innovation and passion.
            Explore our website and discover something
            amazing.
          </p>

          <div className="social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>

            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/product">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-box">
          <h3>Useful Links</h3>

          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-box">
          <h3>Get In Touch</h3>

          <div className="contact-info">
            <p>
              <FaEnvelope />
              prachidixit196@gmail.com
            </p>

            <p>
              <FaPhone />
              +91 81158 46753
            </p>

            <p>
              <FaMapMarkerAlt />
              India
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © 2026 MyWebsite. All Rights Reserved.
        </p>
      </div>

    </footer>
  )
}

export default Footer
