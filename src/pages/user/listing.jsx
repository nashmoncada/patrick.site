 // src/pages/user/listing.jsx (Black–Gold Prestige Theme)
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../../components/ui/PrimaryButton";

const carFeatures = [
  {
    model: "Honda Civic",
    image:
      "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A reliable and fuel-efficient sedan, perfect for daily commuting.",
    price: "$25,000",
  },
  {
    model: "Tesla Model 3",
    image:
      "https://images.pexels.com/photos/909907/pexels-photo-909907.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "The standard for electric performance and modern technology.",
    price: "$45,000",
  },
  {
    model: "Ford Mustang GT",
    image:
      "https://images.pexels.com/photos/337909/pexels-photo-337909.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A classic American muscle car with thrilling power and a bold design.",
    price: "$58,000",
  },
  {
    model: "Jeep Wrangler",
    image:
      "https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Ultimate off-road capability combined with a distinctive, rugged style.",
    price: "$42,000",
  },
  {
    model: "BMW i8",
    image:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A futuristic hybrid sports car that combines performance with sustainability.",
    price: "$85,000",
  },
  {
    model: "Audi R8",
    image:
      "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "A sleek supercar with exceptional handling, speed, and luxury comfort.",
    price: "$142,000",
  },
];

// --- Car Card Component ---
const CarListingCard = ({ car, onOrderClick }) => (
  <div className="group relative bg-gradient-to-br from-black via-[#1a1200] to-[#2c2c2c] rounded-2xl border border-yellow-800/30 shadow-[0_0_20px_rgba(255,215,0,0.1)] overflow-hidden transform hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(255,215,0,0.25)] transition-all duration-500">
    {/* Car Image */}
    <div className="overflow-hidden relative">
      <img
        src={car.image}
        alt={car.model}
        className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70"></div>
    </div>

    {/* Card Content */}
    <div className="p-6 text-white relative z-10">
      <h3 className="text-2xl font-extrabold mb-2 tracking-wide bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-md">
        {car.model}
      </h3>
      <p className="text-gray-300 leading-relaxed mb-5">{car.description}</p>

      <div className="flex justify-between items-center pt-4 border-t border-yellow-800/40">
        <span className="text-2xl font-semibold bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
          {car.price}
        </span>
        <PrimaryButton
          label="Order Now"
          onClick={() => onOrderClick(car.model)}
          type="primary"
        />
      </div>
    </div>

    {/* Hover Glow */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-600/5 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
  </div>
);

// --- Main Listing Page ---
const ListingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 3;
  const navigate = useNavigate();

  const handleOrder = (model) => {
    navigate(`/order?model=${encodeURIComponent(model)}`);
  };

  const filteredCars = carFeatures.filter((car) =>
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1200] py-16 px-6 lg:px-20 xl:px-32 text-white overflow-hidden">
      {/* Title */}
      <div className="text-center mb-16 animate-fadeIn">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-700 bg-clip-text text-transparent tracking-wide shimmer">
          Available Cars
        </h1>
        <p className="text-gray-400 text-lg">
          Discover our finest selection of luxury and performance vehicles
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-xl mx-auto mb-12 animate-fadeInUp">
        <div className="relative">
          <input
            type="text"
            placeholder="🔍 Search by Model (e.g., Tesla, BMW)"
            className="w-full p-4 pl-6 bg-[#111]/90 border border-yellow-800/50 rounded-xl focus:ring-4 focus:ring-yellow-500/40 focus:border-yellow-500 text-lg text-white placeholder-gray-400 transition-all shadow-inner"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 top-4 text-gray-400 hover:text-yellow-400 transition"
            >
              ✖
            </button>
          )}
        </div>
      </div>

      {/* Car Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 animate-fadeInUp">
        {currentCars.length > 0 ? (
          currentCars.map((car, index) => (
            <CarListingCard key={index} car={car} onOrderClick={handleOrder} />
          ))
        ) : (
          <p className="col-span-full text-center text-xl text-gray-400">
            No cars found matching “{searchTerm}”.
          </p>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-14 space-x-3">
          {[...Array(totalPages).keys()].map((number) => (
            <button
              key={number + 1}
              onClick={() => paginate(number + 1)}
              className={`px-5 py-2 rounded-full text-lg font-semibold transition-all duration-300 ${
                currentPage === number + 1
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-[0_0_10px_rgba(255,215,0,0.6)]"
                  : "border border-yellow-700 text-yellow-400 hover:bg-yellow-700/20"
              }`}
            >
              {number + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListingPage;
