import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUserCircle, FaHome, FaInfoCircle, FaPhone, FaQuestionCircle } from "react-icons/fa"; 
import "./Header.css";

function Header({ cart = [], customer, setIsCustomerLoggedIn }) {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    if (!setIsCustomerLoggedIn) return; // safeguard
    const confirm = window.confirm("Are you sure you want to logout?");
    if (confirm) {
      localStorage.removeItem("customer");
      setIsCustomerLoggedIn(false);
      navigate("/"); // Redirect to login page
    }
  };

  return (
    <header className="header">
      <h1 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        Dairy Delights
      </h1>

      <div className="header-icons">
        {/* Home */}
        <div className="nav-icon" onClick={() => navigate("/landing")}>
          <FaHome size={22} />
        </div>

        {/* About */}
        <div className="nav-icon" onClick={() => navigate("/about")}>
          <FaInfoCircle size={22} />
        </div>

        {/* Contact */}
        <div className="nav-icon" onClick={() => navigate("/contact")}>
          <FaPhone size={22} />
        </div>
         {/* Faq */}
        <div className="nav-icon" onClick={() => navigate("/faq")}>
          <FaQuestionCircle size={22} />
        </div>

        {/* Cart */}
        <div className="cart-icon" onClick={() => navigate("/cart")}>
          <FaShoppingCart size={22} />
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </div>

        {/* Profile dropdown */}
        {customer && (
          <div className="profile-wrapper" style={{ position: "relative" }}>
            <div
              className="profile-icon"
              onClick={() => setShowMenu(!showMenu)}
              style={{ cursor: "pointer" }}
            >
              <FaUserCircle size={25} />
            </div>

            {showMenu && (
              <div className="profile-menu">
                <p>
                  <strong>Name:</strong> {customer.name}
                </p>
                <p>
                  <strong>ID:</strong> {customer.id}
                </p>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
