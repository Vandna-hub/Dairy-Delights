import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./OrderView.css";
function OrderView() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(location.state || null);
  const [loading, setLoading] = useState(!product);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    quantity: 1,
  });

  // fetch product if accessed directly via URL
  useEffect(() => {
    if (!product) {
      axios
        .get(`http://localhost:3001/products/${id}`)
        .then((res) => {
          setProduct(res.data);
          setLoading(false);
        })
        .catch(() => {
          setError("Product not found");
          setLoading(false);
        });
    }
  }, [id, product]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      ...formData,
      productName: product.productName,
      deliveryDate: new Date().toISOString(),
    };

    axios
      .post("http://localhost:3001/orders", orderData)
    
      .then(() => {
        alert("Order placed successfully!");
        navigate("/");
      })
      .catch((err) => console.error(err));
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;

 return (
  <div className="order-container">
    {/* Left side: Product details */}
    <div className="product-details">
      <img
        src={`/images/dairies/${product.image}`}
        alt={product.productName}
        className="product-img"
      />
      <div>
        <h3>{product.productName}</h3>
        <p className="price">Price: ₹{product.price}</p>
        <p>{product.description}</p>
      </div>
    </div>

    {/* Right side: Form */}
    <div className="order-form">
      <h3>Customer Details</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" name="firstName" placeholder="First Name"
          value={formData.firstName} onChange={handleChange} required />
        <input type="text" name="lastName" placeholder="Last Name"
          value={formData.lastName} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange} required />
        <input type="text" name="contact" placeholder="Contact Number"
          value={formData.contact} onChange={handleChange} required />
        <input type="text" name="address" placeholder="Address"
          value={formData.address} onChange={handleChange} required />
        <input type="text" name="city" placeholder="City"
          value={formData.city} onChange={handleChange} required />
        <input type="text" name="state" placeholder="State"
          value={formData.state} onChange={handleChange} required />
        <input type="text" name="postalCode" placeholder="Postal Code"
          value={formData.postalCode} onChange={handleChange} required />
        <input type="number" name="quantity" placeholder="Quantity"
          value={formData.quantity} onChange={handleChange} min="1" required />
        <button type="submit">Place Order</button>
      </form>
    </div>
  </div>
);

}

export default OrderView;