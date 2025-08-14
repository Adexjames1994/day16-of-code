import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/skincare1.jpg";
import image2 from "../assets/skincare3.jpg";

const Hero = () => {
  return (
    <div className="flex flex-col items-center h-screen relative">
      <div className="flex gap-2 items-center justify-center">
        <motion.img
          src={image1}
          alt=""
          style={{ width: "400px", height: "400px", objectFit: "cover" }}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.img
          src={image2}
          alt=""
          style={{ width: "400px", height: "400px", objectFit: "cover" }}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </div>
      <motion.div
        className="absolute bottom-40 text-center text-white bg-black bg-opacity-50 p-4 rounded-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-[8px] font-serif font-bold">
          REFLECTION IN MODERNITY
        </p>
        <h1 className="text-[24px] font-serif font-bold">
          The Skincare Revolution
        </h1>
      </motion.div>
    </div>
  );
};

export default Hero;
