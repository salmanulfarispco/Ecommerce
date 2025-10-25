import React from "react";
import { useNavigate } from "react-router-dom";

// Import all images
import women1 from "../assets/women1.jpg";
import women2 from "../assets/women2.jpg";
import women3 from "../assets/women3.jpg";
import women4 from "../assets/women4.jpg";
import women5 from "../assets/women5.jpg";
import women6 from "../assets/women6.jpg";
import women7 from "../assets/women10.jpg";
import women8 from "../assets/women8.jpg";
import women11 from "../assets/women11.jpg";
import women12 from "../assets/women12.jpg";
import w13 from "../assets/w13.jpg";
import w14 from "../assets/w14.jpg";
import w15 from "../assets/w15.jpg";
import w16 from "../assets/w16.jpg";
import w17 from "../assets/w17.jpg";
import w18 from "../assets/w18.jpg";
import w19 from "../assets/w19.jpg";
import w20 from "../assets/w20.jpg";
import w21 from "../assets/w21.jpg";
import w22 from "../assets/w22.jpg";
import w23 from "../assets/w23.jpg";
import w24 from "../assets/w24.jpg";
import w25 from "../assets/w25.jpg";
import w26 from "../assets/w26.jpg";
import w27 from "../assets/w27.jpg";
import w28 from "../assets/w28.jpg";
import w29 from "../assets/w29.jpg";
import w30 from "../assets/w30.jpg";
import w31 from "../assets/w31.jpg";
import w32 from "../assets/w32.jpg";

export default function Women({ addToCart }) {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Elegant Floral Maxi Dress", description: "Long floral maxi dress with soft fabric, perfect for summer outings.", price: 49.99, oldPrice: 64.99, rating: 4.6, delivery: "Free Delivery", image: women1 },
    { id: 2, name: "Office Formal Dress", description: "Stylish formal dress for professional and elegant look.", price: 42.5, oldPrice: 55.0, rating: 4.3, delivery: "Free Delivery", image: women2 },
    { id: 3, name: "Anarkali Party Gown", description: "Traditional Anarkali gown with embroidery, perfect for parties.", price: 79.99, oldPrice: 99.99, rating: 4.8, delivery: "Free Delivery", image: women3 },
    { id: 4, name: "Casual Cotton Kurti", description: "Lightweight cotton kurti suitable for daily wear.", price: 25.0, oldPrice: 34.0, rating: 4.2, delivery: "Free Delivery", image: women4 },
    { id: 5, name: "Western Party Dress", description: "Mini dress perfect for evening parties and celebrations.", price: 59.99, oldPrice: 74.99, rating: 4.7, delivery: "Free Delivery", image: women5 },
    { id: 6, name: "Ethnic Silk Saree", description: "Premium silk saree with matching blouse piece.", price: 89.99, oldPrice: 110.0, rating: 4.9, delivery: "Free Delivery", image: women6 },
    { id: 7, name: "Casual Summer Top", description: "Soft cotton top with floral pattern for casual wear.", price: 19.99, oldPrice: 25.0, rating: 4.1, delivery: "Free Delivery", image: women7 },
    { id: 8, name: "Evening Gown with Lace", description: "Gorgeous evening gown with lace details and flowy bottom.", price: 69.99, oldPrice: 85.0, rating: 4.7, delivery: "Free Delivery", image: women8 },
    { id: 9, name: "Chiffon Maxi Dress", description: "Elegant chiffon maxi dress with stylish belt.", price: 72.5, oldPrice: 90.0, rating: 4.5, delivery: "Free Delivery", image: women11 },
    { id: 10, name: "Evening Party Gown", description: "Flowy evening gown with glittering lace.", price: 85.0, oldPrice: 105.0, rating: 4.8, delivery: "Free Delivery", image: women12 },
    { id: 11, name: "Cotton Summer Dress", description: "Lightweight dress, breathable cotton fabric.", price: 35.0, oldPrice: 45.0, rating: 4.2, delivery: "Free Delivery", image: w13 },
    { id: 12, name: "Elegant Party Dress", description: "Stylish party dress with shimmering details.", price: 62.99, oldPrice: 80.0, rating: 4.6, delivery: "Free Delivery", image: w14 },
    { id: 13, name: "Printed Summer Kurti", description: "Floral printed kurti for casual and semi-formal occasions.", price: 29.99, oldPrice: 38.0, rating: 4.3, delivery: "Free Delivery", image: w15 },
    { id: 14, name: "Evening Gown with Sequins", description: "Stunning sequined gown for weddings and parties.", price: 95.0, oldPrice: 120.0, rating: 4.9, delivery: "Free Delivery", image: w16 },
    { id: 15, name: "Ethnic Kurta Set", description: "Traditional kurta with pants and matching dupatta.", price: 55.0, oldPrice: 70.0, rating: 4.5, delivery: "Free Delivery", image: w17 },
    { id: 16, name: "Formal Pencil Dress", description: "Slim fit formal pencil dress for office and events.", price: 48.0, oldPrice: 60.0, rating: 4.4, delivery: "Free Delivery", image: w18 },
    { id: 17, name: "Casual Summer Gown", description: "Breathable and comfortable gown for everyday wear.", price: 38.0, oldPrice: 50.0, rating: 4.2, delivery: "Free Delivery", image: w19 },
    { id: 18, name: "Silk Party Saree", description: "Premium silk saree with modern prints.", price: 92.0, oldPrice: 115.0, rating: 4.7, delivery: "Free Delivery", image: w20 },
    { id: 19, name: "Summer Maxi Dress", description: "Flowy maxi dress for casual outings and vacations.", price: 45.0, oldPrice: 60.0, rating: 4.3, delivery: "Free Delivery", image: w21 },
    { id: 20, name: "Evening Cocktail Dress", description: "Elegant cocktail dress for parties and celebrations.", price: 75.0, oldPrice: 95.0, rating: 4.6, delivery: "Free Delivery", image: w22 },
    { id: 21, name: "Printed Kurti with Palazzo", description: "Traditional kurti paired with comfortable palazzo.", price: 52.0, oldPrice: 65.0, rating: 4.5, delivery: "Free Delivery", image: w23 },
    { id: 22, name: "Silk Evening Gown", description: "Luxurious silk evening gown with elegant embroidery.", price: 98.0, oldPrice: 120.0, rating: 4.8, delivery: "Free Delivery", image: w24 },
    { id: 23, name: "Floral Party Dress", description: "Floral print mini dress for birthday parties.", price: 55.0, oldPrice: 70.0, rating: 4.4, delivery: "Free Delivery", image: w25 },
    { id: 24, name: "Evening Saree with Lace", description: "Elegant saree with lace details, perfect for weddings.", price: 88.0, oldPrice: 110.0, rating: 4.7, delivery: "Free Delivery", image: w26 },
    { id: 25, name: "Casual Cotton Dress", description: "Comfortable cotton dress for daily wear.", price: 32.0, oldPrice: 40.0, rating: 4.2, delivery: "Free Delivery", image: w27 },
    { id: 26, name: "Evening Party Gown", description: "Gorgeous gown for evening parties with glittering fabric.", price: 78.0, oldPrice: 95.0, rating: 4.7, delivery: "Free Delivery", image: w28 },
    { id: 27, name: "Designer Kurti Set", description: "Modern designer kurti with matching pants.", price: 60.0, oldPrice: 75.0, rating: 4.5, delivery: "Free Delivery", image: w29 },
    { id: 28, name: "Silk Party Dress", description: "Shiny silk dress with party-ready design.", price: 82.0, oldPrice: 100.0, rating: 4.7, delivery: "Free Delivery", image: w30 },
    { id: 29, name: "Casual Summer Top", description: "Floral cotton top for summer casual wear.", price: 24.0, oldPrice: 30.0, rating: 4.3, delivery: "Free Delivery", image: w31 },
    { id: 30, name: "Evening Lace Gown", description: "Elegant evening gown with lace embroidery.", price: 90.0, oldPrice: 110.0, rating: 4.8, delivery: "Free Delivery", image: w32 },
  ];

  const handleView = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="pt-24 px-6 bg-gray-50 min-h-screen">
      {/* Hero Banner */}
      <div className="relative mb-10">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHdvbWVuJTIwZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D"
          alt="Women's Fashion"
          className="w-full h-64 object-cover rounded-xl shadow-lg"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black bg-opacity-40 rounded-xl">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Discover Women's Elegance</h2>
          <p className="text-white mt-2 text-lg">Trendy outfits for every occasion</p>
          <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full text-lg font-semibold">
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
                <span className="text-pink-600 font-bold text-lg">${item.price}</span>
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
