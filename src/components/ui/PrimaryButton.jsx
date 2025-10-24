// components/ui/PrimaryButton.jsx

import React from "react";

const PrimaryButton = ({ text, onClick, type = "primary" }) => {
  // Base styling for all button types
  const baseClasses =
    "relative font-semibold text-lg px-6 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 focus:outline-none overflow-hidden";

  let buttonClasses = "";

  // Style variations
  switch (type) {
    case "secondary":
      // Elegant matte black with gold border
      buttonClasses =
        "bg-black text-yellow-400 border border-yellow-600 hover:bg-gradient-to-r hover:from-yellow-600 hover:to-yellow-500 hover:text-black shadow-[0_0_10px_rgba(234,179,8,0.3)] hover:shadow-[0_0_20px_rgba(234,179,8,0.6)]";
      break;

    case "outline":
      // Transparent with glowing gold border
      buttonClasses =
        "bg-transparent text-yellow-400 border border-yellow-500 hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_15px_rgba(234,179,8,0.7)] transition-all duration-500";
      break;

    case "primary":
    default:
      // Premium black-to-gold gradient with glowing animation
      buttonClasses =
        "bg-gradient-to-r from-black via-gray-900 to-yellow-700 text-yellow-300 hover:from-yellow-600 hover:to-yellow-500 hover:text-black shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)]";
      break;
  }

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${buttonClasses}`}
    >
      {/* Glow effect layer */}
      <span className="absolute inset-0 bg-gradient-to-r from-yellow-600 to-yellow-500 opacity-0 hover:opacity-20 rounded-xl blur-md transition-all duration-500"></span>

      {/* Button text */}
      <span className="relative z-10 tracking-wide">{text}</span>

      {/* Animated gold shine */}
      <span className="absolute inset-0 overflow-hidden rounded-xl">
        <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-yellow-200/40 to-transparent skew-x-[20deg] animate-[shine_2s_infinite]"></span>
      </span>
    </button>
  );
};

export default PrimaryButton;
