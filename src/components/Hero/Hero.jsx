import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          background: [
            "linear-gradient(120deg, #0f172a, #ff66b2, #0f172a)",
            "linear-gradient(240deg, #0f172a, #ff66b2, #0f172a)",
            "linear-gradient(360deg, #0f172a, #ff66b2, #0f172a)",
            "linear-gradient(120deg, #0f172a, #ff66b2, #0f172a)",
          ],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

    
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Generate & Publish
          <span className="block text-white/90 mt-3">
            Technical Content Automatically
          </span>
        </h1>
        <p className="text-gray-200 text-lg mb-8">
          Select your interests, let AI create professional content,
          and publish it across social media — all in one place.
        </p>
        <button className="
          bg-white
          text-black
          font-semibold
          px-8
          py-4
          rounded-xl
          shadow-lg
          hover:scale-105
          hover:bg-pink-500
          hover:text-white
          transition
          duration-300
        ">
          Get Started
        </button>

      </div>

    </section>
  );
};

export default Hero;