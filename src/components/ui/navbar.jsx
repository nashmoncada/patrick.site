// components/ui/Navbar.jsx
import React, { useState } from "react";
import PrimaryButton from "./PrimaryButton";

const Navbar = ({ handleOrder }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <nav
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full flex justify-between items-center px-6 py-4 lg:px-20 xl:px-32 
                 bg-gradient-to-r from-black via-gray-950 to-black 
                 shadow-[0_0_25px_rgba(234,179,8,0.1)] sticky top-0 z-50 
                 border-b border-yellow-700/40 backdrop-blur-md overflow-hidden transition-all duration-700"
    >
      {/* ⚡ Lightning Background Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Golden energy pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.08),transparent_70%)] animate-lightGlow"></div>

        {/* Electric lightning bands that flash faster on hover */}
        <div
          className={`absolute w-full h-full 
                      bg-[linear-gradient(120deg,rgba(234,179,8,0.15)_25%,transparent_25%,transparent_50%,rgba(234,179,8,0.15)_50%,rgba(234,179,8,0.15)_75%,transparent_75%,transparent)] 
                      bg-[length:200%_200%] transition-all duration-500 
                      ${isHovered ? "animate-lightningPulse-fast" : "animate-lightningPulse"}`}
        ></div>

        {/* Random lightning streaks that appear when hovering */}
        {isHovered && (
          <>
            <div className="electric-streak streak1"></div>
            <div className="electric-streak streak2"></div>
            <div className="electric-streak streak3"></div>
          </>
        )}
      </div>

      {/* Logo with pulsing lightning aura */}
      <h1
        className={`text-3xl font-extrabold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent 
                    tracking-widest drop-shadow-md transition-transform duration-500 
                    hover:scale-110 relative z-10 ${isHovered ? "animate-logoShock" : "animate-logoPulse"}`}
      >
        GoldyLucks⚡
      </h1>

      {/* Navigation Links */}
      <div className="space-x-8 hidden md:flex items-center relative z-10">
        {["Features", "About", "Contact"].map((item, index) => (
          <a
            key={index}
            href={`#${item.toLowerCase()}`}
            className="relative text-gray-300 font-medium tracking-wide hover:text-yellow-400 
                       transition duration-300 after:content-[''] after:absolute after:w-0 after:h-[2px] 
                       after:bg-yellow-500 after:left-0 after:-bottom-1 hover:after:w-full after:transition-all 
                       after:duration-300 hover:drop-shadow-[0_0_10px_rgba(234,179,8,0.7)] hover:animate-electricText"
          >
            {item}
          </a>
        ))}
      </div>

      {/* ⚡ Glowing Button with Electric Pulse */}
      <div className="relative group z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition duration-500 animate-electricGlow"></div>
        <PrimaryButton text="Get Started" onClick={handleOrder} />
      </div>
    </nav>
  );
};

export default Navbar;
