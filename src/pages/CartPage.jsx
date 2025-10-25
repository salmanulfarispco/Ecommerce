// src/pages/CartPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage({ cartItems = [], removeFromCart }) {
  const navigate = useNavigate();

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="mt-24 px-6 max-w-3xl mx-auto">
        <p className="text-center text-gray-600">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="mt-24 px-6 py-10 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Cart</h2>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.cartId} className="flex items-center justify-between bg-white p-4 rounded shadow">
            <div className="flex items-center gap-4">
              <img src={item.image || "https://via.placeholder.com/80"} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
              <div>
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-600 text-sm">Size: {item.size}</p>
                <p className="text-gray-600">${item.price}</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button onClick={() => navigate("/checkout", { state: { product: item } })} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full">Checkout</button>
              <button onClick={() => removeFromCart(item.cartId)} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
