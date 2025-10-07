import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./LandingPage.css";

function LandingPage({ cart, setCart, customer, setIsCustomerLoggedIn }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3001/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleViewDetails = (product) => {
    navigate(`/order/${product.id}`, { state: product });
  };

  const handleAddToCart = (product) => {
    if (!customer?.id) {
      alert("Please login first!");
      return;
    }

    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      alert("Product already in cart!");
      return;
    }

    const updatedCart = [...cart, product];
    setCart(updatedCart);

    // Update db.json for logged-in customer
    axios
      .patch(`http://localhost:3001/customers/${customer.id}`, { cart: updatedCart })
      .then(() => alert(`${product.productName} added to cart!`))
      .catch((err) => console.error("Error updating cart:", err));
  };

  const filteredProducts = products.filter((p) => {
    const name = p.productName ? p.productName.toLowerCase() : "";
    const matchesSearch = name.includes(search.toLowerCase());
    const matchesFilter = filter === "all" || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="landing-page">
      <Header
        cart={cart}
        customer={customer}
        setIsCustomerLoggedIn={setIsCustomerLoggedIn}
      />

      <div className="search-filter">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="all">All</option>
          <option value="milk">Milk</option>
          <option value="curd">Curd</option>
          <option value="yogurt">Yogurt</option>
          <option value="cheese">Cheese</option>
          <option value="butter">Butter</option>
          <option value="ghee">Ghee</option>
          <option value="paneer">Paneer</option>
          <option value="cream">Cream</option>
          <option value="buttermilk">Buttermilk</option>
        </select>
      </div>

      <div className="products">
        {filteredProducts.map((product) => (
          <div key={product.id} className="card">
            <img src={`/images/dairies/${product.image}`} alt={product.productName} />
            <h3>{product.productName}</h3>
            <p>₹{product.price}</p>
            <div className="card-buttons">
              <button className="view-btn" onClick={() => handleViewDetails(product)}>
                View Details
              </button>
              <button className="cart-btn" onClick={() => handleAddToCart(product)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default LandingPage;
