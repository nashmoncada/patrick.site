import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../App.css";
import Navbar from "../../components/ui/navbar";
import PrimaryButton from "../../components/ui/PrimaryButton";
import Card from "../../components/ui/card";

const LandingPage = () => {
  const navigate = useNavigate();
  const [scrollIntensity, setScrollIntensity] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleExplore = () => navigate("/listing");
  const handleOrder = () => navigate("/order");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const intensity = Math.min(scrollY / 600, 1);
      setScrollIntensity(intensity);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: "⚙️",
      title: "Elite Performance",
      description:
        "Experience precision engineering and top-tier performance crafted for excellence.",
    },
    {
      icon: "🛡️",
      title: "Gold-Standard Safety",
      description:
        "Drive confidently with our vehicles meeting the highest international safety certifications.",
    },
    {
      icon: "⚡",
      title: "Hybrid Innovation",
      description:
        "Explore cutting-edge electric and hybrid technology built for a sustainable future.",
    },
  ];

  return (
    <>
      <Navbar handleOrder={handleOrder} />

      {/* ⚡ HERO SECTION (Lightning Storm Effect) */}
      <section
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 py-20 lg:px-20 xl:px-32 text-white text-center md:text-left overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(0,0,0,0.85), rgba(15,15,15,0.9)),
            url('https://images.unsplash.com/photo-1605559424843-9a907c1665f3?auto=format&fit=crop&w=1600&q=80')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* ⚡ Lightning Storm Layers */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-tr from-white/70 via-transparent to-transparent transition-all duration-500 ${
              isHovered ? "animate-lightningFlash-fast" : "animate-lightningFlash"
            }`}
            style={{
              opacity: 0.2 + scrollIntensity * 0.5,
              mixBlendMode: "screen",
            }}
          ></div>

          {/* Moving Electric Streaks */}
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[2px] h-[100%] bg-gradient-to-b from-yellow-500 via-yellow-200 to-transparent opacity-40 animate-lightningStrike"
              style={{
                left: `${20 + i * 30}%`,
                animationDelay: `${i * 2}s`,
              }}
            ></div>
          ))}

          {/* Golden electric glow */}
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.15)_0%,transparent_70%)] animate-electricPulse"
            style={{
              opacity: 0.25 + scrollIntensity * 0.3,
            }}
          ></div>

          {/* Floating spark particles */}
          {[...Array(25)].map((_, i) => (
            <span
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full opacity-70 animate-spark"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 4}s`,
              }}
            ></span>
          ))}
        </div>

        {/* HERO CONTENT */}
        <div className="w-full md:w-3/4 lg:w-2/3 z-10 space-y-6 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 drop-shadow-[0_0_15px_#FFD700]">
            GoldyLucks ⚡
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto md:mx-0 leading-relaxed">
            Experience the future of café management — powered by elegance,
            precision, and lightning-fast performance.
          </p>
          <div className="mt-6">
            <PrimaryButton label="Explore System →" onClick={handleExplore} type="primary" />
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black/90 backdrop-blur-[2px]"></div>
      </section>

      {/* ⚙️ FEATURES SECTION */}
      <section className="relative w-full py-24 bg-gradient-to-b from-black via-[#0A0A0A] to-[#1a1200] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.07),transparent_70%)] animate-goldPulse"></div>

        <div className="w-full px-6 md:px-12 lg:px-20 xl:px-32 py-4 relative z-10">
          <div className="text-center mb-16 animate-fadeIn">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-md">
              Why Choose GoldyLucks
            </h3>
            <p className="text-gray-400 text-base md:text-lg">
              Efficiency, security, and innovation — a golden standard in every feature.
            </p>
          </div>

          <div className="grid w-full md:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="transform hover:-translate-y-3 transition-transform duration-300">
                <Card
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  onClick={handleExplore}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ⚡ CTA SECTION */}
      <section className="relative w-full min-h-screen bg-gradient-to-b from-[#0A0A0A] to-black text-white flex flex-col justify-center items-center text-center px-6 md:px-12 overflow-hidden">
        <div className="max-w-3xl z-10 animate-fadeInUp">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-xl">
            Ready to Power the Future?
          </h3>
          <p className="mb-10 text-base md:text-lg text-yellow-200">
            Join the revolution in GoldyLucks management — powered by speed and precision.
          </p>
          <PrimaryButton label="Get Started" onClick={handleOrder} type="secondary" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,215,0,0.08)_0%,transparent_50%,rgba(255,215,0,0.08)_100%)] bg-[length:400%_400%] animate-shimmer"></div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-black text-gray-400 text-center py-8 border-t border-yellow-600/40 backdrop-blur-md">
        <p className="text-sm tracking-wide">
          © 2025 GoldyLucks — Lightning Fast. Gold Standard.
        </p>
      </footer>
    </>
  );
};

export default LandingPage;
