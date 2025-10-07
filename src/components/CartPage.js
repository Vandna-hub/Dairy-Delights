import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CartPage.css";
import axios from "axios";
import { FaHome } from "react-icons/fa";

function CartPage({ customer }) {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  // Fetch customer cart from db.json
  useEffect(() => {
    if (customer?.id) {
      axios
        .get(`http://localhost:3001/customers/${customer.id}`)
        .then((res) => setCart(res.data.cart || [])) // empty array if no cart yet
        .catch((err) => console.error("Error fetching cart:", err));
    }
  }, [customer]);

  // Remove product from cart
  const handleDelete = (productId) => {
    const updatedCart = cart.filter((p) => p.id !== productId);
    setCart(updatedCart);

    // Update db.json for current customer
    axios
      .patch(`http://localhost:3001/customers/${customer.id}`, { cart: updatedCart })
      .catch((err) => console.error("Error updating cart:", err));
  };

  // Buy product (navigate to order page)
  const handleBuy = (product) => {
    navigate(`/order/${product.id}`, { state: product });
  };

  if (!customer) {
    return <h3 style={{ textAlign: "center" }}>Please login first!</h3>;
  }

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-header">
          <h2>My Cart</h2>
          <div className="cart-icons">
            <FaHome
              className="home-icon"
              onClick={() => navigate("/")}
              title="Go Home"
            />
          </div>
        </div>
        <h3 style={{ textAlign: "center" }}>Your cart is empty</h3>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>My Cart</h2>
        <div className="cart-icons">
          <FaHome
            className="home-icon"
            onClick={() => navigate("/")}
            title="Go Home"
          />
        </div>
      </div>

      <div className="cart-products">
        {cart.map((product) => (
          <div key={product.id} className="cart-card">
            <img
              src={`/images/dairies/${product.image}`}
              alt={product.productName}
              className="cart-img"
            />
            <div className="cart-info">
              <h3>{product.productName}</h3>
              <p>₹{product.price}</p>
              <div className="cart-buttons">
                <button
                  onClick={() => handleDelete(product.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
                <button onClick={() => handleBuy(product)} className="buy-btn">
                  Buy Product
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartPage;
