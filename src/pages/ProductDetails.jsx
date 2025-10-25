import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaStar, FaTruck, FaCreditCard, FaMoneyBillWave } from "react-icons/fa";

export default function ProductDetails({ addToCart }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product || null;

  const [size, setSize] = useState("M");

  if (!product) {
    return (
      <div className="mt-24 px-6 max-w-3xl mx-auto text-center">
        <p className="text-gray-600">Product not found. Go back to Home.</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, size });
    alert("✅ Added to cart successfully!");
  };

  const handleShopNow = () => {
    navigate("/checkout", { state: { product: { ...product, size } } });
  };

  return (
    <div className="mt-24 px-6 md:px-16 py-10 bg-gray-50 min-h-screen">
      <div className="flex flex-col md:flex-row gap-10 bg-white p-6 rounded-lg shadow-md">
        {/* 🖼️ Left: Product Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={product.image || "https://via.placeholder.com/400"}
            alt={product.name}
            className="rounded-lg shadow-md object-cover max-h-[500px]"
          />
        </div>

        {/* 📄 Middle: Product Info */}
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-2">{product.name}</h2>
          <div className="flex items-center text-yellow-500 mb-3">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className={i < 4 ? "text-yellow-400" : "text-gray-300"} />
            ))}
            <span className="text-gray-600 ml-2 text-sm">(2,431 ratings)</span>
          </div>

          <p className="text-gray-700 mb-4">{product.description}</p>
          <p className="text-2xl font-bold text-green-700 mb-2">${product.price}</p>
          <p className="text-sm text-gray-500 mb-6">Inclusive of all taxes</p>

          {/* Size Selector */}
          <div className="mb-6">
            <label className="font-semibold block mb-1">Select Size:</label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="border p-2 rounded-md w-32 focus:ring-2 focus:ring-blue-400"
            >
              {["S", "M", "L", "XL", "XXL"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center text-green-600 mb-4">
            <FaTruck className="mr-2" />
            <span>Free delivery available — get it in 1-2 days</span>
          </div>

          <p className="text-gray-500 text-sm mb-4">In stock — order soon!</p>

          {/* Payment Options */}
          <div className="space-y-1 mb-6">
            <p className="font-semibold">Payment Options:</p>
            <div className="flex items-center gap-3 text-gray-700">
              <FaCreditCard /> <span>Net Banking / UPI</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <FaMoneyBillWave /> <span>Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* 💰 Right: Purchase Box */}
        <div className="md:w-1/3 bg-gray-100 p-5 rounded-lg shadow-inner">
          <p className="text-xl font-bold text-green-700 mb-2">${product.price}</p>
          <p className="text-sm text-gray-500 mb-4">FREE delivery tomorrow</p>
          <button
            onClick={handleAddToCart}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md mb-3"
          >
            Add to Cart
          </button>
          <button
            onClick={handleShopNow}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-md"
          >
            Buy Now
          </button>
          <p className="text-xs text-gray-600 mt-4">
            Sold by <span className="text-blue-600">BestDeal</span> and fulfilled by Amazon.
          </p>
        </div>
      </div>
    </div>
  );
}
