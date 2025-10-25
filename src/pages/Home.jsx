// src/Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Import your local images
import homeicon from "../assets/man.jpg";
import WomenImg from "../assets/cardwomen.jpg";
// Kids image in public folder, no import needed
const KidsImg = "/images/Kids.jpg";
import MenImg from "../assets/Mens.jpg";
import Fancy from "../assets/Fancy.jpg";

import Slide1 from "../assets/Banner1.jpg";
import Slide3 from "../assets/Banner3.jpg";
import Slide4 from "../assets/Banner4.jpg";

import image1 from "../assets/product1.jpg";
import image2 from "../assets/product2.jpg";
import image3 from "../assets/pr3.jpg";
import image4 from "../assets/pr4.jpg";
import image5 from "../assets/pr5.jpg";
import image6 from "../assets/pr6.jpg";
import image7 from "../assets/pr7.jpg";
import image8 from "../assets/pr8.jpg";
import image9 from "../assets/pr9.jpg";
import image10 from "../assets/pr10.jpg";
import image11 from "../assets/pr11.jpg";
import image12 from "../assets/pr12.jpg";
import image13 from "../assets/pr13.jpg";
import image14 from "../assets/pr14.jpg";
import image15 from "../assets/pr15.jpg";

export default function Home() {
  const navigate = useNavigate();

  const slides = [
    { id: 1, image: Slide1, title: "Summer Sale 50% OFF", description: "Grab your favorite styles at amazing discounts!" },
    { id: 2, image: Slide4, title: "New Arrivals for Women", description: "Explore the latest trends in women’s fashion." },
    { id: 3, image: Slide3, title: "Men Collection", description: "Upgrade your wardrobe with our exclusive collection." },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const recommended = [
    { id: 1, name: "Trendy T-Shirt", image: image1, price: 29.99, description: "Comfortable everyday tee." },
    { id: 2, name: "Elegant Dress", image: image2, price: 49.99, description: "Flowy, breathable fabric." },
    { id: 3, name: "Classic Hoodie", image: image3, price: 69.99, description: "Warm & soft." },
    { id: 4, name: "Denim Jacket", image: image4, price: 39.99, description: "Timeless denim." },
    { id: 5, name: "Stylish Kurti", image: image5, price: 59.99, description: "Perfect for festivities." },
    { id: 6, name: "Formal Shirt", image: image6, price: 79.99, description: "Sharp & neat fit." },
    { id: 7, name: "Party Dress", image: image7, price: 34.99, description: "Shine on the dance floor." },
    { id: 8, name: "Winter Coat", image: image8, price: 89.99, description: "Cozy & warm." },
    { id: 9, name: "Basic Tee", image: image9, price: 24.99, description: "Simple and light." },
    { id: 10, name: "Casual Shirt", image: image10, price: 44.99, description: "Daily wear." },
    { id: 11, name: "Soft Hoodie", image: image11, price: 19.99, description: "Lightweight hoodie." },
    { id: 12, name: "Sleeveless Top", image: image12, price: 14.99, description: "Cool summer top." },
    { id: 13, name: "Premium Dress", image: image13, price: 54.99, description: "For special occasions." },
    { id: 14, name: "Luxury Blazer", image: image14, price: 99.99, description: "Formal & luxe." },
    { id: 15, name: "Casual Jeans", image: image15, price: 29.99, description: "Everyday denim." },
  ];

  return (
    <div className="pt-24 bg-gray-50 overflow-x-hidden">
      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-24 py-20 bg-white">
        <div className="text-left max-w-lg space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-snug">
            <span className="block">LET’S EXPLORE</span>
            <span className="block bg-yellow-300-inline-px-2">UNIQUE</span>
            <span className="block">CLOTHES.</span>
          </h1>
          <p className="text-gray-600 text-lg">Live for influential and innovative fashion!</p>
          <button className="mt-4 bg-black text-white px-8 py-3 rounded-full text-lg">Shop Now</button>
        </div>
        <div className="mt-12 md:mt-0 flex justify-center w-full md:w-1/2">
          <img src={homeicon} alt="Banner" className="w-[700px] md:w-[900px] lg:w-[1100px] object-contain rounded-2xl" />
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Kids", image: KidsImg },
            { name: "Women", image: WomenImg },
            { name: "Men", image: MenImg },
            { name: "Fancy", image: Fancy },
          ].map((c, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition cursor-pointer" onClick={() => navigate(`/${c.name.toLowerCase()}`)}>
              <img src={c.image} alt={c.name} className="w-full h-64 object-cover" />
              <div className="p-4 text-center font-semibold">{c.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Recommended for You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {recommended.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition">
              <img src={item.image} alt={item.name} className="w-full h-64 object-cover" />
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-800">{item.name}</h3>
                <p className="font-semibold text-pink-600 mb-3">${item.price}</p>
                <button
                  onClick={() => navigate(`/product/${item.id}`, { state: { product: item } })}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full transition"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Slider */}
      <section className="relative w-full h-96 mb-16">
        {slides.map((slide, idx) => (
          <div key={slide.id} className={`absolute inset-0 transition-opacity duration-700 ${idx === current ? "opacity-100" : "opacity-0"}`}>
            <img src={slide.image} alt={slide.title} className="w-full h-96 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center text-white">
              <div className="text-center">
                <h2 className="text-4xl font-bold">{slide.title}</h2>
                <p className="mt-2">{slide.description}</p>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => setCurrent((p) => (p - 1 + slides.length) % slides.length)} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full">
          <FaChevronLeft />
        </button>
        <button onClick={() => setCurrent((p) => (p + 1) % slides.length)} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full">
          <FaChevronRight />
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-10">
        {/* Main Links */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div>
            <h3 className="font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Press Releases</a></li>
              <li><a href="#" className="hover:underline">Blog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Connect with Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Facebook</a></li>
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">Instagram</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Make Money with Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Sell on Best Deal</a></li>
              <li><a href="#" className="hover:underline">Affiliate Program</a></li>
              <li><a href="#" className="hover:underline">Advertise Your Products</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Let Us Help You</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Your Account</a></li>
              <li><a href="#" className="hover:underline">Shipping Rates & Policies</a></li>
              <li><a href="#" className="hover:underline">Returns & Replacements</a></li>
              <li><a href="#" className="hover:underline">Help</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">More Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Gift Cards</a></li>
              <li><a href="#" className="hover:underline">Amazon Pay</a></li>
              <li><a href="#" className="hover:underline">Best Deals</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="text-center text-sm bg-gray-800 py-4">
          &copy; 2025 salman@All rights reserved.
        </div>
      </footer>
    </div>
);
}
