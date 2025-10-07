import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Box,
} from "@mui/material";
import "./OrderRequests.css"; // <-- CSS file import

function OrderRequests() {
  const [orders, setOrders] = useState([]);
  const [isAdmin] = useState(sessionStorage.getItem("isAdmin") === "true");

  useEffect(() => {
    if (isAdmin) {
      axios
        .get("http://localhost:3001/orders") // JSON Server port
        .then((res) => setOrders(res.data))
        .catch((err) => console.error(err));
    }
  }, [isAdmin]);

  if (!isAdmin) {
    return <Navigate to="/admin-login" />;
  }

  // Confirm order (status update)
  const handleConfirm = (order) => {
    const updatedOrder = { ...order, status: "confirmed" };
    axios
      .put(`http://localhost:3001/orders/${order.id}`, updatedOrder)
      .then(() => {
        setOrders((prev) =>
          prev.map((o) => (o.id === order.id ? updatedOrder : o))
        );
        alert(`Order ${order.id} confirmed ✅`);
      })
      .catch((err) => console.error(err));
  };

  // ❌ Delete order
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      axios
        .delete(`http://localhost:3001/orders/${id}`)
        .then(() => {
          setOrders(orders.filter((o) => o.id !== id));
          alert("Order deleted ❌");
        })
        .catch((err) => console.error(err));
    }
  };

  return (
    <Box className="order-page">
      <Typography variant="h4" gutterBottom className="order-header">
        All Orders
      </Typography>

      <Grid container spacing={3}>
        {orders.map((o) => (
          <Grid item xs={12} md={6} lg={4} key={o.id}>
            <Card
              className={`order-card ${
                o.status === "confirmed" ? "confirmed" : ""
              }`}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {o.firstName} {o.lastName}
                </Typography>
                <Typography>Email: {o.email}</Typography>
                <Typography>Contact: {o.contact}</Typography>
                <Typography>Product: {o.productName}</Typography>
                <Typography>Quantity: {o.quantity}</Typography>
                <Typography>
                  Address: {o.address}, {o.city}
                </Typography>
                <Typography>
                  State: {o.state} - {o.postalCode}
                </Typography>
                <Typography className="delivery-date">
                  Delivery: {new Date(o.deliveryDate).toLocaleString()}
                </Typography>{" "}
               
                {/* Buttons */}
                <Box className="button-group">
                  <Button
                    variant="contained"
                    onClick={() => handleConfirm(o)}
                    disabled={o.status === "confirmed"}
                  >
                    {o.status === "confirmed" ? "Confirmed" : "Confirm"}
                  </Button>
                  <Button variant="outlined" onClick={() => handleDelete(o.id)}>
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default OrderRequests;
