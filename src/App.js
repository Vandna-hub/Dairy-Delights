import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LandingPage from "./components/LandingPage";
import OrderView from "./components/OrderView";
import AdminLoginView from "./components/AdminLoginView";
import OrderRequestsView from "./components/OrderRequests";
import CustomerLogin from "./components/CustomerLogin";
import CartPage from "./components/CartPage";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Faq from "./components/Faq";

function App() {
  const [isCustomerLoggedIn, setIsCustomerLoggedIn] = useState(false);
  const [cart, setCart] = useState([]);
  const [loggedInCustomer, setLoggedInCustomer] = useState(null);

  // Load customer from localStorage on page load
  useEffect(() => {
    const customer = JSON.parse(localStorage.getItem("customer"));
    if (customer) {
      setIsCustomerLoggedIn(true);
      setLoggedInCustomer(customer);
      setCart(customer.cart || []); // load cart from customer
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            isCustomerLoggedIn ? (
              <Navigate to="/landing" />
            ) : (
              <CustomerLogin
                setIsCustomerLoggedIn={setIsCustomerLoggedIn}
                setLoggedInCustomer={setLoggedInCustomer}
              />
            )
          }
        />

        <Route
          path="/landing"
          element={
            isCustomerLoggedIn ? (
              <LandingPage
                cart={cart}
                setCart={setCart}
                customer={loggedInCustomer}
                setIsCustomerLoggedIn={setIsCustomerLoggedIn}
                setLoggedInCustomer={setLoggedInCustomer}
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        <Route path="/order/:id" element={<OrderView />} />
        <Route path="/admin-login" element={<AdminLoginView />} />
        <Route path="/order-requests" element={<OrderRequestsView />} />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              setCart={setCart}
              customer={loggedInCustomer}
            />
          }
        />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/faq" element={<Faq />} />
      </Routes>
    </Router>
  );
}

export default App;
