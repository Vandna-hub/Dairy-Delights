import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CustomerLogin.css";  // ✅ import css

function CustomerLogin({ setIsCustomerLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const API_URL = "http://localhost:3001/customers";

  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .get(`${API_URL}?email=${email}&password=${password}`)
      .then((res) => {
        if (res.data.length > 0) {
          const customer = res.data[0];
          localStorage.setItem("customer", JSON.stringify(customer));
          setIsCustomerLoggedIn(true);
          alert(`Welcome, ${customer.name}!`);
          navigate("/landing");
        } else {
          alert("Invalid credentials. Please try again or register.");
        }
      })
      .catch((err) => console.error(err));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    axios
      .get(`${API_URL}?email=${email}`)
      .then((res) => {
        if (res.data.length > 0) {
          alert("Email already registered. Please login.");
        } else {
          axios
            .post(API_URL, { name, email, password, cart: [] })
            .then(() => {
              alert("Registration successful! Please login.");
              setIsRegister(false);
              setName("");
              setEmail("");
              setPassword("");
            })
            .catch((err) => console.error(err));
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="customer-login-container">
      {!isRegister ? (
        <>
          <h2>Customer Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p onClick={() => setIsRegister(true)}>Register Here</p>
        </>
      ) : (
        <>
          <h2>Customer Registration</h2>
          <form onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Register</button>
          </form>
          <p onClick={() => setIsRegister(false)}>Back to Login</p>
        </>
      )}

      {!isRegister && (
        <div className="admin-login-link" onClick={() => navigate("/admin-login")}>
          Admin Login
        </div>
      )}
    </div>
  );
}

export default CustomerLogin;
