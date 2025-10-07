import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLoginView.css";

function AdminLoginView() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (code === "1234") { // your admin code
      sessionStorage.setItem("isAdmin", "true"); // save admin login state
      navigate("/order-requests");
    } else {
      setError("Invalid security code!");
    }
  };

  return (
    <div className="adminform">
      <h2>Administrator Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="password"
          placeholder="Enter Security Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
          style={{ width: "100%", padding: "5px", margin: "10px 0" }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ padding: "5px 10px" }}>
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLoginView;
