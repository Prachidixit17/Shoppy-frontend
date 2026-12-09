
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import axios from 'axios'
import './CSS/Product.css'

const Product = () => {

  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  // Fetch All Products
  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        'http://localhost:4000/api/product/get-all'
      )

      setProducts(res.data.products || [])

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Open Order Modal
  const handleBuyNow = (product) => {
    setSelectedProduct(product)

    setFormData({
      name: '',
      email: '',
      phone: '',
      address: ''
    })
  }

  // Close Modal
  const closeModal = () => {
    setSelectedProduct(null)
  }

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  // Place Order
  const handlePlaceOrder = async(e) => {
    e.preventDefault()

    const res = await axios.post('http://localhost:4000/api/order/create',{
      productId:selectedProduct._id,
      name:formData.name,
      email:formData.email,
      phone:formData.phone,
      address:formData.address,
    })
    console.log(res)

    const opt ={
      key:res.data.key,
      ammout:res.data.order.amount,
      currency:'INR',
      name:"My store",
      description:"Order Payment",
      order_id:res.data.order.id,

      handler:async(response)=>{
        
        const res = await axios.post('http://localhost:4000/api/order/verify',response)
        console.log(res);

      }
    }

    const payment = new window.Razorpay(opt)
    payment.open()


     const totalAmount = Number(
       String(selectedProduct.productPrice).replace(/,/g, '')
     )

    // console.log("Product ID:", selectedProduct._id)
    // console.log("Form Data:", formData)
    // console.log("Total Amount:", totalAmount)

    alert("Order placed successfully!")

    closeModal()
  }

  return (
    <>
      <Header />

      <div className="product-page">

        <div className="product-heading">
          <h1>Explore Our Products</h1>
          <p>
            Discover amazing products at the best prices.
            Shop your favorites today!
          </p>
        </div>

        {/* Product Cards */}
        <div className="product-container">

          {products.length > 0 ? (

            products.map((data, index) => (

              <div className="product-card" key={data._id || index}>

                <div className="product-image">
                  <img
                    src={
                      Array.isArray(data.productImage)
                        ? data.productImage[0]
                        : data.productImage || data.image
                    }
                    alt={data.productName || 'Product'}
                  />
                </div>

                <div className="product-details">

                  <span className="product-category">
                    {typeof data.productCategory === 'object'
                      ? data.productCategory?.categoryName
                      : data.productCategory || data.category?.categoryName || data.category}
                  </span>

                  <h3>{data.productName}</h3>

                  <p className="product-description">
                    {data.productDescription}
                  </p>

                  <div className="product-bottom">

                    <h2>
                      ₹{Number(
                        String(data.productPrice).replace(/,/g, '')
                      ).toLocaleString('en-IN')}
                    </h2>

                    <button
                      className="buy-btn"
                      onClick={() => handleBuyNow(data)}
                    >
                      Buy Now
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="no-products">
              <h2>No Products Available!</h2>
              <p>Please check back later.</p>
            </div>

          )}

        </div>

      </div>

      {/* Order Modal */}
      {selectedProduct && (

        <div className="order-modal-overlay">

          <div className="order-modal">

            <button
              className="modal-close"
              onClick={closeModal}
              type="button"
            >
              &times;
            </button>

            <div className="modal-heading">
              <h2>Place Your Order</h2>
              <p>Enter your details to complete your order.</p>
            </div>

            {/* Selected Product */}
            <div className="selected-product">

              <img
                src={
                  Array.isArray(selectedProduct.productImage)
                    ? selectedProduct.productImage[0]
                    : selectedProduct.productImage || selectedProduct.image
                }
                alt={selectedProduct.productName}
              />

              <div>
                <h3>{selectedProduct.productName}</h3>

                <p>
                  ₹{Number(
                    String(selectedProduct.productPrice).replace(/,/g, '')
                  ).toLocaleString('en-IN')}
                </p>
              </div>

            </div>

            {/* Order Form */}
            <form onSubmit={handlePlaceOrder}>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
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
                  required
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
                  pattern="[0-9]{10}"
                  maxLength="10"
                  required
                />
              </div>

              <div className="form-group">
                <label>Delivery Address</label>
                <textarea
                  name="address"
                  placeholder="Enter your complete address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  required
                />
              </div>

              {/* Total Amount */}
              <div className="order-total">
                <span>Total Amount</span>

                <h3>
                  ₹{Number(
                    String(selectedProduct.productPrice).replace(/,/g, '')
                  ).toLocaleString('en-IN')}
                </h3>
              </div>

              <button
                type="submit"
                className="place-order-btn"
              >
                Place Order
              </button>

            </form>

          </div>

        </div>

      )}

      <Footer />
    </>
  )
}

export default Product
