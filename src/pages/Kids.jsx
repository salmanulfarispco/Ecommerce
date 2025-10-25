import React from "react";
import { useNavigate } from "react-router-dom";

export default function Kids({ addToCart }) {
  const navigate = useNavigate();

  // Array of 25 products with images from public/images
  const products = [
    {
      id: 1,
      name: "Floral Party Dress for Girls",
      description: "Beautiful floral frock with satin belt, perfect for birthdays and parties.",
      price: 29.99,
      image: "/images/kids1.jpg",
    },
    {
      id: 2,
      name: "Cotton Summer Dress",
      description: "Lightweight cotton dress with soft fabric for all-day comfort.",
      price: 24.49,
      image: "/images/kids2.jpg",
    },
    {
      id: 3,
      name: "Unicorn Princess Dress",
      description: "Adorable unicorn-themed frock with net layers and sparkling details.",
      price: 32.5,
      image: "/images/kids3.jpg",
    },
    {
      id: 4,
      name: "Denim Overall Dress",
      description: "Classic denim dress with adjustable straps, ideal for casual outings.",
      price: 27.99,
      image: "/images/kids4.jpg",
    },
    {
      id: 5,
      name: "Ruffled Summer Dress",
      description: "Light ruffled dress with soft cotton, perfect for sunny days.",
      price: 22.99,
      image: "/images/kids5.jpg",
    },
    {
      id: 6,
      name: "Princess Tulle Dress",
      description: "Elegant tulle dress with glittery bodice, ideal for parties.",
      price: 35.5,
      image: "/images/kids6.jpg",
    },
    {
      id: 7,
      name: "Casual Knit Dress",
      description: "Comfortable knit dress for everyday wear with fun patterns.",
      price: 20.0,
      image: "/images/kids7.jpg",
    },
    {
      id: 8,
      name: "Striped Summer Dress",
      description: "Bright striped cotton dress for playful summer outings.",
      price: 23.49,
      image: "/images/kids8.jpg",
    },
    {
      id: 9,
      name: "Embroidered Frock",
      description: "Beautifully embroidered dress with soft lining for comfort.",
      price: 30.0,
      image: "/images/kids9.jpg",
    },
    {
      id: 10,
      name: "Polka Dot Party Dress",
      description: "Classic polka dot design with ribbon belt for a charming look.",
      price: 28.75,
      image: "/images/kids10.jpg",
    },
    {
      id: 11,
      name: "Denim Shirt Dress",
      description: "Stylish denim shirt dress with front buttons, ideal for casual wear.",
      price: 26.5,
      image: "/images/kids11.jpg",
    },
    {
      id: 12,
      name: "Bow Detail Dress",
      description: "Charming dress with bow accents and soft cotton fabric.",
      price: 24.99,
      image: "/images/kids12.jpg",
    },
    {
      id: 13,
      name: "Layered Princess Dress",
      description: "Tulle layered dress with sparkling embellishments, perfect for events.",
      price: 36.0,
      image: "/images/kids13.jpg",
    },
    {
      id: 14,
      name: "Graphic Summer Dress",
      description: "Fun graphic printed dress with breathable cotton fabric.",
      price: 21.5,
      image: "/images/kids14.jpg",
    },
    {
      id: 15,
      name: "Floral Sundress",
      description: "Charming sundress with vibrant floral print for warm days.",
      price: 25.0,
      image: "/images/kids15.jpg",
    },
    {
      id: 16,
      name: "Festive Party Dress",
      description: "Sparkly party dress with layers of soft tulle for girls.",
      price: 38.0,
      image: "/images/kids16.jpg",
    },
    {
      id: 17,
      name: "Pleated Dress",
      description: "Elegant pleated dress with a fitted bodice and flowing skirt.",
      price: 29.99,
      image: "/images/kids17.jpg",
    },
    {
      id: 18,
      name: "Casual Jersey Dress",
      description: "Comfortable jersey fabric dress for everyday casual wear.",
      price: 19.99,
      image: "/images/kids18.jpg",
    },
    {
      id: 19,
      name: "Flared Party Dress",
      description: "Beautiful flared dress with ribbon accents and lace detailing.",
      price: 33.5,
      image: "/images/kids19.jpg",
    },
    {
      id: 20,
      name: "Summer Tank Dress",
      description: "Lightweight tank dress, ideal for hot sunny days.",
      price: 20.99,
      image: "/images/kids20.jpg",
    },
    {
      id: 21,
      name: "Chiffon Party Dress",
      description: "Flowy chiffon dress with bow details, perfect for celebrations.",
      price: 34.0,
      image: "/images/kids21.jpg",
    },
    {
      id: 22,
      name: "Denim Skater Dress",
      description: "Trendy skater-style denim dress for casual outings.",
      price: 27.99,
      image: "/images/kids22.jpg",
    },
    {
      id: 23,
      name: "Ruffled Cotton Dress",
      description: "Cute ruffled dress made of soft cotton for comfortable wear.",
      price: 23.5,
      image: "/images/kids23.jpg",
    },
    {
      id: 24,
      name: "Balloon Sleeve Dress",
      description: "Fashionable balloon sleeve dress for stylish young girls.",
      price: 31.99,
      image: "/images/kids24.jpg",
    },
    {
      id: 25,
      name: "Tulle Layer Dress",
      description: "Gorgeous layered tulle dress with sparkling accents.",
      price: 37.5,
      image: "/images/kids25.jpg",
    },
  ];

  const handleView = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="pt-24 px-6 bg-gray-50 min-h-screen">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-pink-600">Kids Collection</h1>
        <p className="mt-4 text-lg text-gray-700">
          Explore our latest kids clothing collection.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
          >
            <div className="flex-1 flex items-center justify-center overflow-hidden rounded-xl mb-3">
              <img
                src={item.image}
                alt={item.name}
                className="object-contain w-full h-52 hover:scale-105 transition-transform"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
            <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            <p className="text-pink-600 font-bold text-lg mb-3">${item.price}</p>

            <div className="flex gap-2 mt-auto">
              <button
                onClick={() => addToCart(item)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-full text-sm transition"
              >
                Add to Cart
              </button>
              <button
                onClick={() => handleView(item)}
                className="flex-1 bg-pink-500 hover:bg-pink-600 text-white px-3 py-2 rounded-full text-sm transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
