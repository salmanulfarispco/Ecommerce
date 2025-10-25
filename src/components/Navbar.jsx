// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaTshirt, FaShoppingCart, FaBoxOpen } from "react-icons/fa";

export default function Navbar({ cartCount = 0, orderCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cart, setCart] = useState(cartCount);
  const [orders, setOrders] = useState(orderCount);

  useEffect(() => setCart(cartCount), [cartCount]);
  useEffect(() => setOrders(orderCount), [orderCount]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", onScroll);

    const handleStorage = (e) => {
      // if other tab updated localStorage
      const savedCart = localStorage.getItem("cartItems");
      const savedOrders = localStorage.getItem("orders");
      setCart(savedCart ? JSON.parse(savedCart).length : 0);
      setOrders(savedOrders ? JSON.parse(savedOrders).length : 0);
    };

    const onCartUpdated = (e) => setCart(typeof e.detail === "number" ? e.detail : (JSON.parse(localStorage.getItem("cartItems") || "[]").length));
    const onOrdersUpdated = (e) => setOrders(typeof e.detail === "number" ? e.detail : (JSON.parse(localStorage.getItem("orders") || "[]").length));

    window.addEventListener("storage", handleStorage);
    window.addEventListener("cartUpdated", onCartUpdated);
    window.addEventListener("ordersUpdated", onOrdersUpdated);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("cartUpdated", onCartUpdated);
      window.removeEventListener("ordersUpdated", onOrdersUpdated);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 px-6 py-4 transition-shadow duration-300 bg-gray-900 text-white ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 cursor-pointer">
          <FaTshirt className="text-3xl text-pink-500" />
          <Link to="/" className="text-2xl font-bold tracking-wide">
            ElegantFashion
          </Link>
        </div>

        <ul className="hidden md:flex space-x-8 text-lg">
          <li><Link to="/" className="hover:text-pink-400">Home</Link></li>
          <li><Link to="/kids" className="hover:text-pink-400">Kids</Link></li>
          <li><Link to="/women" className="hover:text-pink-400">Women</Link></li>
          <li><Link to="/men" className="hover:text-pink-400">Men</Link></li>
        </ul>

        <div className="flex items-center space-x-4">
          <Link to="/myorders" className="relative">
            <FaBoxOpen className="text-2xl hover:text-pink-400 transition-colors" />
            {orders > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {orders}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <FaShoppingCart className="text-2xl hover:text-pink-400 transition-colors" />
            {cart > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart}
              </span>
            )}
          </Link>

          <button className="hidden md:block bg-pink-500 hover:bg-pink-600 px-5 py-2 rounded-full font-semibold transition-colors">
            Login
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <ul className="md:hidden mt-4 space-y-2 text-lg bg-gray-800 p-4 rounded-md">
          <li><Link to="/" className="block hover:text-pink-400" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/kids" className="block hover:text-pink-400" onClick={() => setIsOpen(false)}>Kids</Link></li>
          <li><Link to="/women" className="block hover:text-pink-400" onClick={() => setIsOpen(false)}>Women</Link></li>
          <li><Link to="/men" className="block hover:text-pink-400" onClick={() => setIsOpen(false)}>Men</Link></li>
        </ul>
      )}
    </nav>
  );
}
