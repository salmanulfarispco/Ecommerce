import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaCreditCard, FaMoneyBillWave, FaMapMarkerAlt, FaPhone, FaUser } from "react-icons/fa";

export default function CheckoutPage({ addToOrders, removeFromCart }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const product = state?.product || null;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [size, setSize] = useState(product?.size || "M");

  if (!product) {
    return (
      <div className="mt-24 px-6 max-w-3xl mx-auto">
        <p className="text-center text-gray-600">No product selected. Please select a product from the store.</p>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!name || !phone || !address || !pincode) {
      alert("Please fill all required fields");
      return;
    }

    const order = {
      id: Date.now(),
      productId: product.id,
      productName: product.name,
      price: product.price,
      image: product.image,
      size,
      name,
      phone,
      address,
      landmark,
      pincode,
      payment,
      status: "Ordered",
      estimatedDelivery: "2–4 business days",
      orderDate: new Date().toLocaleString(),
    };

    addToOrders(order);
    alert("✅ Order placed successfully!");
    navigate("/myorders");
  };

  const deliveryCharge = 0; // Free delivery
  const totalPrice = Number(product.price) + deliveryCharge;

  return (
    <div className="mt-24 px-6 md:px-16 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-yellow-600 mb-10">Checkout</h2>

      <div className="flex flex-col md:flex-row gap-10 max-w-6xl mx-auto">
        {/* 🏠 Left Section: Address + Payment */}
        <div className="flex-1 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">Delivery Details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="font-semibold flex items-center gap-2">
                <FaUser /> Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded w-full"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="font-semibold flex items-center gap-2">
                <FaPhone /> Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="border p-2 rounded w-full"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <label className="font-semibold flex items-center gap-2">
            <FaMapMarkerAlt /> Full Address
          </label>
          <textarea
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border p-2 rounded mb-4"
            placeholder="House No, Street, City"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="font-semibold">Landmark (Optional)</label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="border p-2 rounded w-full"
                placeholder="Near Park, Mall etc."
              />
            </div>
            <div>
              <label className="font-semibold">Pin Code</label>
              <input
                type="text"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="border p-2 rounded w-full"
                placeholder="Enter PIN code"
              />
            </div>
          </div>

          {/* Size */}
          <label className="block mb-2 font-semibold">Select Size</label>
          <select
            className="w-full border p-2 rounded mb-6"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
            <option>XXL</option>
          </select>

          {/* Payment */}
          <h3 className="text-xl font-semibold mb-3 border-t pt-4">Payment Method</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                value="Cash on Delivery"
                checked={payment === "Cash on Delivery"}
                onChange={(e) => setPayment(e.target.value)}
              />
              <FaMoneyBillWave className="text-green-600" />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-3">
              <input
                type="radio"
                value="UPI"
                checked={payment === "UPI"}
                onChange={(e) => setPayment(e.target.value)}
              />
              <FaCreditCard className="text-blue-600" />
              UPI / Net Banking
            </label>
            <label className="flex items-center gap-3">
              <input
                type="radio"
                value="Credit/Debit Card"
                checked={payment === "Credit/Debit Card"}
                onChange={(e) => setPayment(e.target.value)}
              />
              <FaCreditCard className="text-purple-600" />
              Credit / Debit Card
            </label>
          </div>
        </div>

        {/* 🧾 Right Section: Order Summary */}
        <div className="md:w-1/3 bg-white rounded-lg shadow-md p-6 h-fit">
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">Order Summary</h3>

          <div className="flex items-center gap-4 mb-4">
            <img
              src={product.image || "https://via.placeholder.com/100"}
              alt={product.name}
              className="w-24 h-24 object-cover rounded"
            />
            <div>
              <h4 className="font-semibold">{product.name}</h4>
              <p className="text-gray-600">Size: {size}</p>
              <p className="text-green-700 font-bold">${product.price}</p>
            </div>
          </div>

          <div className="border-t pt-3 text-gray-700 space-y-2 mb-4">
            <p className="flex justify-between">
              <span>Item Price</span>
              <span>${product.price}</span>
            </p>
            <p className="flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600">Free</span>
            </p>
            <p className="flex justify-between font-semibold border-t pt-2">
              <span>Total</span>
              <span>${totalPrice}</span>
            </p>
          </div>

          <button
            onClick={handleConfirm}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md"
          >
            Place Your Order
          </button>

          <p className="text-xs text-gray-500 mt-3">
            By placing your order, you agree to BestDeal's Conditions of Use & Privacy Notice.
          </p>
        </div>
      </div>
    </div>
  );
}
