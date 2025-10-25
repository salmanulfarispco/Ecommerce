// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Kids from "./pages/Kids";
import Women from "./pages/Women";
import Men from "./pages/Men";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import MyOrders from "./pages/MyOrders";
import CheckoutPage from "./CheckoutPage";

export default function App() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cartItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  // Sync cart -> localStorage & notify Navbar (and other tabs)
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cartItems.length }));
  }, [cartItems]);

  // Sync orders -> localStorage & notify Navbar (and other tabs)
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
    window.dispatchEvent(new CustomEvent("ordersUpdated", { detail: orders.length }));
  }, [orders]);

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const addToOrders = (order) => {
    // ensure unique id and orderDate
    const newOrder = {
      ...order,
      id: Date.now(),
      orderDate: new Date().toLocaleString(),
      status: order.status || "Ordered",
      estimatedDelivery: order.estimatedDelivery || "2–4 business days",
    };
    setOrders((prev) => [...prev, newOrder]);
    // optional: remove matching item from cart (if you want)
    // setCartItems(prev => prev.filter(i => i.id !== order.id));
  };

  const removeOrder = (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <Router>
      <Navbar cartCount={cartItems.length} orderCount={orders.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/women" element={<Women />} />
        <Route path="/men" element={<Men />} />

        <Route
          path="/product/:id"
          element={
            <ProductDetails addToCart={addToCart} />
          }
        />

        <Route
          path="/cart"
          element={<CartPage cartItems={cartItems} removeFromCart={removeFromCart} />}
        />

        <Route
          path="/checkout"
          element={<CheckoutPage addToOrders={addToOrders} removeFromCart={removeFromCart} />}
        />

        <Route
          path="/myorders"
          element={<MyOrders orders={orders} removeOrder={removeOrder} />}
        />
      </Routes>
    </Router>
  );
}
