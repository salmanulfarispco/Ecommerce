// src/pages/MyOrders.jsx
import React, { useEffect, useState } from "react";

export default function MyOrders({ orders: ordersProp, removeOrder }) {
  // prefer prop (from App) so state is single-source-of-truth
  const [orders, setOrders] = useState(ordersProp || []);

  useEffect(() => {
    if (Array.isArray(ordersProp)) {
      setOrders(ordersProp);
    } else {
      const saved = localStorage.getItem("orders");
      setOrders(saved ? JSON.parse(saved) : []);
    }
  }, [ordersProp]);

  const handleCancel = (id) => {
    if (typeof removeOrder === "function") {
      removeOrder(id);
    } else {
      const updated = orders.filter((o) => o.id !== id);
      setOrders(updated);
      localStorage.setItem("orders", JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent("ordersUpdated", { detail: updated.length }));
    }
  };

  const getStatusSteps = (status) => {
    const steps = ["Ordered", "Shipped", "Out for Delivery", "Delivered"];
    const currentIndex = Math.max(0, steps.indexOf(status));
    return steps.map((label, i) => ({ label, active: i <= currentIndex }));
  };

  return (
    <div className="mt-24 px-6 py-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center text-pink-600">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">You have no orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map((order) => {
            const steps = getStatusSteps(order.status || "Ordered");
            const filled = Math.max(0, steps.filter(s => s.active).length - 1);
            return (
              <div key={order.id} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b pb-4 mb-4">
                  <div className="flex items-center gap-4">
                    <img src={order.image || "https://via.placeholder.com/100"} alt={order.productName} className="w-24 h-24 object-cover rounded-md border" />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{order.productName}</h3>
                      <p className="text-gray-600 text-sm">Size: <span className="font-medium">{order.size || "M"}</span></p>
                      <p className="text-gray-600 text-sm">Payment: <span className="font-medium">{order.payment || "Cash on Delivery"}</span></p>
                      <p className="text-gray-600 text-sm">Ordered on: <span className="font-medium">{order.orderDate}</span></p>
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 text-right">
                    <p className="text-xl font-semibold text-green-600">${order.price || "00.00"}</p>
                    <p className="text-sm text-gray-500">Inclusive of all taxes</p>
                    <button onClick={() => handleCancel(order.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium mt-3">
                      Cancel Order
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-gray-700 font-semibold mb-3">Delivery Status</h4>

                  <div className="relative flex items-center mb-2">
                    {steps.map((s, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold ${s.active ? "bg-green-500" : "bg-gray-300"}`}>
                          {i + 1}
                        </div>
                        <p className={`mt-2 text-sm ${s.active ? "text-green-600 font-medium" : "text-gray-500"}`}>{s.label}</p>
                      </div>
                    ))}

                    {/* base line */}
                    <div className="absolute top-4 left-0 w-full h-1 bg-gray-200 -z-10"></div>
                    <div
                      className="absolute top-4 left-0 h-1 bg-green-500 -z-10 transition-all duration-500"
                      style={{ width: `${filled * 33.333}%` }}
                    />
                  </div>

                  <p className="text-gray-500 text-sm">Estimated Delivery: <span className="font-medium">{order.estimatedDelivery}</span></p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
