import React from "react";
import { useNavigate } from "react-router-dom";

// Import all men images here
import men1 from "../assets/m11.jpg";
import men2 from "../assets/m2.jpg";
import men3 from "../assets/m3.jpg";
import men4 from "../assets/m4.jpg";
import men5 from "../assets/m5.jpg";
import men6 from "../assets/m6.jpg";
import men7 from "../assets/m7.jpg";
import men8 from "../assets/m8.jpg";
import men9 from "../assets/m9.jpg";
import men10 from "../assets/m10.jpg";
import men12 from "../assets/m12.jpg";
import men13 from "../assets/m13.jpg";
import men14 from "../assets/m14.jpg";
import men15 from "../assets/m15.jpg";
import men16 from "../assets/m16.jpg";
import men17 from "../assets/m17.jpg";
import men18 from "../assets/m18.jpg";
import men19 from "../assets/m19.jpg";
import men20 from "../assets/m20.jpg";
// Add more images as you like

export default function Men({ addToCart }) {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Casual Cotton Shirt", description: "Comfortable cotton shirt for everyday wear.", price: 35.0, oldPrice: 45.0, rating: 4.3, delivery: "Free Delivery", image: men1 },
    { id: 2, name: "Slim Fit Jeans", description: "Modern slim-fit jeans for casual outings.", price: 49.0, oldPrice: 60.0, rating: 4.5, delivery: "Free Delivery", image: men2 },
    { id: 3, name: "Formal Office Shirt", description: "Perfect formal shirt for office and business events.", price: 42.0, oldPrice: 55.0, rating: 4.4, delivery: "Free Delivery", image: men3 },
    { id: 4, name: "Printed T-Shirt", description: "Trendy printed t-shirt for casual wear.", price: 25.0, oldPrice: 32.0, rating: 4.2, delivery: "Free Delivery", image: men4 },
    { id: 5, name: "Denim Jacket", description: "Classic denim jacket for stylish layering.", price: 65.0, oldPrice: 80.0, rating: 4.6, delivery: "Free Delivery", image: men5 },
    { id: 6, name: "Leather Shoes", description: "Premium leather shoes for formal and casual looks.", price: 85.0, oldPrice: 100.0, rating: 4.7, delivery: "Free Delivery", image: men6 },
    { id: 7, name: "Hooded Sweatshirt", description: "Cozy hoodie for casual and sporty style.", price: 40.0, oldPrice: 52.0, rating: 4.4, delivery: "Free Delivery", image: men7 },
    { id: 8, name: "Chinos Pants", description: "Comfortable chinos for office and casual outings.", price: 48.0, oldPrice: 60.0, rating: 4.5, delivery: "Free Delivery", image: men8 },
    { id: 9, name: "Summer Shorts", description: "Lightweight shorts ideal for hot summer days.", price: 30.0, oldPrice: 38.0, rating: 4.2, delivery: "Free Delivery", image: men9 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men10 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men12 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men13 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men13 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men14 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men15 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men16 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men17 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men18 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men19 },
    { id: 10, name: "Blazer Jacket", description: "Elegant blazer jacket for formal and semi-formal occasions.", price: 95.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: men20 },

  ];

  const handleView = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="pt-24 px-6 bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <div className="relative mb-10">
        <img
          src="https://media.istockphoto.com/id/1293366109/photo/this-one-match-perfect-with-me.jpg?s=612x612&w=0&k=20&c=wJ6yYbRrDfdmoViuQkX39s2z_0lCiNQYgEtLU--0EbY="
          alt="Men's Fashion"
          className="w-full h-64 object-cover rounded-xl shadow-lg"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black bg-opacity-40 rounded-xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Discover Men's Style</h2>
          <p className="text-white mt-2 text-lg">Trendy outfits for every occasion</p>
          <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-lg font-semibold">
            Shop Now
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 max-w-7xl mx-auto">
        {products.map((item) => (
          <div key={item.id} className="group relative bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                {item.delivery}
              </span>
            </div>
            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-2">{item.description}</p>
              <div className="flex justify-between items-center mb-2">
                <span className="text-blue-600 font-bold text-lg">${item.price}</span>
                <span className="text-gray-400 line-through text-sm">${item.oldPrice}</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                <span className="text-yellow-400">{'★'.repeat(Math.floor(item.rating))}</span>
                <span className="text-gray-500 text-sm">{item.rating}/5</span>
              </div>
              <div className="flex gap-2 mt-auto">
                <button onClick={() => addToCart(item)} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-full text-sm transition">
                  Add to Cart
                </button>
                <button onClick={() => handleView(item)} className="flex-1 bg-pink-500 hover:bg-pink-600 text-white px-3 py-2 rounded-full text-sm transition">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
