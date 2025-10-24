// components/ui/Card.jsx

import React from "react";

const Card = ({ icon, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="relative bg-gradient-to-br from-black via-gray-900 to-yellow-900 border border-yellow-700/40 p-8 rounded-2xl shadow-[0_0_20px_rgba(234,179,8,0.15)] hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2 transition-all duration-500 cursor-pointer group overflow-hidden"
    >
      {/* Gold shine overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 blur-lg transition-all duration-700 animate-[shine_3s_infinite]"></div>

      {/* Animated glowing border */}
      <div className="absolute inset-0 rounded-2xl border border-yellow-600/30 group-hover:border-yellow-400/80 transition-all duration-500"></div>

      {/* Icon */}
      <div className="relative text-5xl mb-5 text-yellow-400 group-hover:text-yellow-300 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
        {icon}
      </div>

      {/* Title */}
      <h4 className="relative text-xl font-bold mb-3 text-yellow-200 group-hover:text-yellow-400 tracking-wide transition-colors duration-300">
        {title}
      </h4>

      {/* Description */}
      <p className="relative text-gray-300 group-hover:text-gray-100 transition-all duration-300 leading-relaxed">
        {description}
      </p>

      {/* Bottom gold glow line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 rounded-full group-hover:w-3/4 transition-all duration-500"></div>
    </div>
  );
};

export default Card;
