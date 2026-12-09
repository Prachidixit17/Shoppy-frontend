import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import './CSS/Profile.css'

import {
  FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaCalendarAlt, FaVenusMars, FaShoppingCart,
  FaHeart, FaBox, FaEdit, FaSave, FaTimes,
  FaTrash, FaArrowRight
} from 'react-icons/fa'

const Profile = () => {
  const [user, setUser] = useState({})
  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)

  const navigate = useNavigate()
  const api_url = import.meta.env.VITE_API_URL
  const token = sessionStorage.getItem('token')

  // Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await axios.get(`${api_url}/api/user/get-single`, {
        headers: {
          Authorization: token
        }
      })

      console.log("API RESPONSE:", res.data)

      // API response ke according user data set hoga
      setUser(res.data.user || res.data.data || res.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }

    fetchUser()
  }, [])

  // Profile input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setUser(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Save profile
  const handleSave = () => {
    setIsEditing(false)
    alert('Profile updated on this page. Connect your update API to save changes in MongoDB.')
  }

  // These arrays will display data if your API returns them
  const cart = user?.cart || []
  const wishlist = user?.wishlist || []
  const orders = user?.orders || []

  return (
    <>
      <Header />

      <div className="profile-page">
        <div className="profile-container">

          <div className="profile-heading">
            <h1>My Account<span>.</span></h1>
            <p>Welcome back! Manage your account and orders.</p>
          </div>

          <div className="profile-layout">

            {/* Sidebar */}
            <div className="profile-sidebar">

              <div className="sidebar-user">
                <div className="profile-image">
                  {user?.image
                    ? <img src={user.image} alt="Profile" />
                    : <FaUser />
                  }
                </div>

                <h3>{user?.name || 'User Name'}</h3>
                <p>{user?.email || 'user@email.com'}</p>
              </div>

              <div className="sidebar-menu">
                <button
                  className={activeTab === 'profile' ? 'active' : ''}
                  onClick={() => setActiveTab('profile')}
                >
                  <FaUser /> My Profile
                </button>

                <button
                  className={activeTab === 'cart' ? 'active' : ''}
                  onClick={() => setActiveTab('cart')}
                >
                  <FaShoppingCart /> My Cart
                  <span>{cart.length}</span>
                </button>

                <button
                  className={activeTab === 'wishlist' ? 'active' : ''}
                  onClick={() => setActiveTab('wishlist')}
                >
                  <FaHeart /> My Wishlist
                  <span>{wishlist.length}</span>
                </button>

                <button
                  className={activeTab === 'orders' ? 'active' : ''}
                  onClick={() => setActiveTab('orders')}
                >
                  <FaBox /> My Orders
                  <span>{orders.length}</span>
                </button>
              </div>

            </div>

            {/* Main Content */}
            <div className="profile-content">

              {/* PROFILE TAB */}
              {activeTab === 'profile' && (
                <div className="content-card">

                  <div className="content-title">
                    <div>
                      <h2>Personal Information</h2>
                      <p>View and manage your personal details.</p>
                    </div>

                    {!isEditing ? (
                      <button
                        className="edit-btn"
                        onClick={() => setIsEditing(true)}
                      >
                        <FaEdit /> Edit Profile
                      </button>
                    ) : (
                      <div className="edit-actions">
                        <button className="save-btn" onClick={handleSave}>
                          <FaSave /> Save
                        </button>
                        <button
                          className="cancel-btn"
                          onClick={() => {
                            setIsEditing(false)
                            fetchUser()
                          }}
                        >
                          <FaTimes /> Cancel
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="profile-grid">

                    <div className="profile-field">
                      <label><FaUser /> Full Name</label>
                      <input
                        name="name"
                        value={user?.name || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                    <div className="profile-field">
                      <label><FaEnvelope /> Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={user?.email || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                    <div className="profile-field">
                      <label><FaPhone /> Phone Number</label>
                      <input
                        name="phone"
                        value={user?.phone || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                    <div className="profile-field">
                      <label><FaVenusMars /> Gender</label>
                      <input
                        name="gender"
                        value={user?.gender || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                    <div className="profile-field">
                      <label><FaCalendarAlt /> Date of Birth</label>
                      <input
                        name="dob"
                        type="date"
                        value={user?.dob || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                    <div className="profile-field">
                      <label><FaMapMarkerAlt /> Address</label>
                      <input
                        name="address"
                        value={user?.address || ''}
                        onChange={handleChange}
                        readOnly={!isEditing}
                      />
                    </div>

                  </div>
                </div>
              )}

              {/* CART TAB */}
              {activeTab === 'cart' && (
                <div className="content-card">
                  <div className="content-title">
                    <div>
                      <h2>My Cart <span>({cart.length})</span></h2>
                      <p>Products added to your shopping cart.</p>
                    </div>
                  </div>

                  {cart.length > 0 ? (
                    <div className="item-list">
                      {cart.map((item, index) => (
                        <div className="product-item" key={item._id || index}>
                          <img
                            src={item.image || item.product?.image}
                            alt={item.product_name || item.product?.product_name || 'Product'}
                          />
                          <div className="product-info">
                            <h3>{item.product_name || item.product?.product_name || 'Product'}</h3>
                            <p>Quantity: {item.quantity || 1}</p>
                            <strong>₹{item.price || item.product?.price || '0'}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <FaShoppingCart />
                      <h3>Your Cart is Empty</h3>
                      <p>You haven't added any products yet.</p>
                      <button onClick={() => navigate('/product')}>
                        Shop Now <FaArrowRight />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* WISHLIST TAB */}
              {activeTab === 'wishlist' && (
                <div className="content-card">
                  <div className="content-title">
                    <div>
                      <h2>My Wishlist <span>({wishlist.length})</span></h2>
                      <p>Your favourite products in one place.</p>
                    </div>
                  </div>

                  {wishlist.length > 0 ? (
                    <div className="item-list">
                      {wishlist.map((item, index) => (
                        <div className="product-item" key={item._id || index}>
                          <img
                            src={item.image || item.product?.image}
                            alt={item.product_name || item.product?.product_name || 'Product'}
                          />
                          <div className="product-info">
                            <h3>{item.product_name || item.product?.product_name || 'Product'}</h3>
                            <strong>₹{item.price || item.product?.price || '0'}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <FaHeart />
                      <h3>Your Wishlist is Empty</h3>
                      <p>Save your favourite products here.</p>
                      <button onClick={() => navigate('/product')}>
                        Explore Products <FaArrowRight />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ORDERS TAB */}
              {activeTab === 'orders' && (
                <div className="content-card">
                  <div className="content-title">
                    <div>
                      <h2>My Orders <span>({orders.length})</span></h2>
                      <p>Track and view your previous orders.</p>
                    </div>
                  </div>

                  {orders.length > 0 ? (
                    <div className="orders-list">
                      {orders.map((order, index) => (
                        <div className="order-item" key={order._id || index}>
                          <div>
                            <h3>Order #{order._id || index + 1}</h3>
                            <p>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Date not available'}</p>
                          </div>
                          <div className="order-right">
                            <strong>₹{order.totalAmount || order.total || '0'}</strong>
                            <span className="order-status">
                              {order.status || 'Pending'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <FaBox />
                      <h3>No Orders Yet</h3>
                      <p>Your placed orders will appear here.</p>
                      <button onClick={() => navigate('/product')}>
                        Start Shopping <FaArrowRight />
                      </button>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Profile